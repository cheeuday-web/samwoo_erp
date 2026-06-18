package com.Scheduler;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.DebugPreparedStatement;
import com.etc.ResponseCode;
import com.util.formatTime;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/Scheduler/jvERP_SCH_BOM")
public class jvERP_SCH_BOM extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
        long startTime = System.currentTimeMillis();
        
		Connection readConnection = null;      // === 초기 조회용 Connection (배치 tx 제외) ===
		Connection processConnection = null;   // === 배치 처리용 Connection (트랜잭션) ===
		Connection logConn = null;             // === 이력 저장용 Connection ===

		String strMsg = "";
		String systemMsg = "";
		String strSuccess = "true";

		JSONArray itemList = new JSONArray();
	    JSONObject returnObject = new JSONObject(); // 리턴

		request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
		
		ServletContext sc = this.getServletContext();
		
		try {

            // Step 1: 초기 조회 (배치 트랜잭션 분리)
            readConnection = getConnection(request, sc);
            log.info("[BOM][1] 초기 조회용 Connection 획득");
            
            String sql = "EXEC SP_WEB_FUNCTION_BOM_MATERIAL_LIST"
			+ "\r\n"  + "@FROM_DATE='" 			+ (String)request.getParameter("I_FDATE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@TO_DATE='" 			+ (String)request.getParameter("I_TDATE").toString().trim().replace("'", "''") 		+ "'" 
			;
            
            log.info("[BOM][조회] " + sql);
            
            try (Statement stmtRead = readConnection.createStatement();
                ResultSet rs = stmtRead.executeQuery(sql)) {

            	ResultSetMetaData rm = rs.getMetaData();
               
            	while(rs.next())
               	{
                   JSONObject tempJson = new JSONObject();
                   for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
                   {
                       tempJson.put(rm.getColumnName(nCount), sanitizeInput(rs.getString(rm.getColumnName(nCount))));
                   }
                   itemList.add(tempJson);
           		}
            }
            
            log.info("[BOM][1] 초기 조회 완료: " + itemList.size() + "건");
            
            // readConnection 정리 (초기 조회 후 즉시 close)
            if (readConnection != null) {
            	readConnection.close();
            	readConnection = null;
            	log.info("[BOM][1] 초기 조회용 Connection 정리");
            }
            
            // Step 2: 배치 처리용 Connection 생성
            processConnection = getConnection(request, sc);
            logConn = getConnection(request, sc);
            processConnection.setAutoCommit(false);
            log.info("[BOM][2] 배치 처리용 Connection 획득");
            
            // Step 3: 배치 루프 (50건 단위 극도로 축소)
            // ★ 핵심: 매우 작은 배치 크기로 락 점유 시간 최소화
		    int commitBatch = 50;   // 극도로 축소 (250 → 50)
		    int readBatch = 50;     // 조회도 50건씩
		    int processedCount = 0;

            for (int i = 0; i < itemList.size(); i++) {
                JSONObject item = (JSONObject) itemList.get(i);

                sql = "EXEC SP_WSA423_02_LIST1"
				+ "\r\n"  + "@ITEM_CODE='" 	+ (String)item.get("ITEM_CODE").toString().trim().replace("'", "''") + "'" 
				;
				
				// 배치마다 새 Connection 생성 (메모리/커넥션 정리)
				if (readConnection == null || (i % readBatch == 0 && i > 0)) {
					// 이전 readConnection 정리
					if (readConnection != null) {
						try {
							readConnection.close();
							log.info("[BOM][배치] 읽기 Connection 갱신: " + i + "건 처리");
						} catch (Exception e) {
							log.warn("[BOM][배치] 읽기 Connection close 실패: " + e.getMessage());
						}
					}
					// 새 readConnection 생성
					readConnection = getConnection(request, sc);
				}
				
                try (Statement stmtRead = readConnection.createStatement()) {
                	// 극도의 쿼리 타임아웃 설정 (30초) - hang 방지
                	stmtRead.setQueryTimeout(30);
                	
                	try (ResultSet rs = stmtRead.executeQuery(sql)) {

                	ResultSetMetaData rm = rs.getMetaData();

                	JSONArray itemList2 = new JSONArray(); // 서블릿 변수명에 맞춤
                	int indexOf = 0;
                	int indexOfFix = 0;
                	int targetAssyLevel = -1; 
                	int colSeq = 0;
                	double sumPrice = 0.000;

                	while(rs.next()) {
                	    JSONObject tempJson = new JSONObject();

                	    // 1. 값 추출 및 전처리
                	    String rawFlag = rs.getString("SUB_ASSY_FLAG");
                	    boolean isSubAssy = (rawFlag != null && (rawFlag.equalsIgnoreCase("v") || rawFlag.equals("1")));
                	    
                	    String rawLevel = rs.getString("BOM_LEVEL");
                	    boolean isLevelEmpty = (rawLevel == null || rawLevel.trim().isEmpty());
                	    int currBomLevel = isLevelEmpty ? -1 : Integer.parseInt(rawLevel.trim());

                	    // 2. 기본 데이터 JSON 담기 (ResultSet 모든 컬럼 추출)
                	    for(int nCount=1 ; nCount <= rm.getColumnCount() ; nCount++) {
                	        tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
                	    }

                	    // 3. 하위 품목 단가 0 처리 (Sub Assy 내부 품목인 경우)
                	    if (targetAssyLevel != -1) {
                	        // 레벨이 공백이거나, 현재 레벨이 Sub Assy 레벨보다 큰 경우 자식으로 판단
                	        if (isLevelEmpty || currBomLevel > targetAssyLevel) {
                	            tempJson.put("INPUT_UPRICE", "0");
                	            tempJson.put("AF_INPUT_UPRICE", "0");
                	            tempJson.put("PRICE", 0);
                	            tempJson.put("AMOUNT", 0);
                	            tempJson.put("CUSTOMER_NAME", "");
                	        } 
                	        // 레벨이 존재하면서 Sub Assy와 같거나 작아지면 하위 그룹 종료
                	        else if (!isLevelEmpty && currBomLevel <= targetAssyLevel) {
                	            targetAssyLevel = -1;
                	        }
                	    }

                	    // 4. 새로운 Sub Assy 시작점 기록
                	    if (isSubAssy) {
                	        targetAssyLevel = (currBomLevel == -1) ? 1 : currBomLevel;
                	    }

                	    // 리스트에 추가
                	    itemList2.add(tempJson);

                	    // 5. 합산 및 Header 업데이트 로직 (기존 유지)
                	    int rsColSeq = rs.getInt("COL_SEQ");
                	    if (rsColSeq > 0) {
                	        if (colSeq != rsColSeq) {
                	            colSeq = rsColSeq;
                	            indexOfFix = indexOf;
                	            sumPrice = 0.000;
                	        } else {
                	            // 위에서 0으로 세팅된 값이 있을 경우 0으로 합산됨
                	            double inputPrice = Double.parseDouble(tempJson.get("AF_INPUT_UPRICE").toString());
                	            sumPrice += inputPrice;

                	            JSONObject targetHeader = (JSONObject) itemList2.get(indexOfFix);
                	            if (targetHeader.get("PRICE_FLAG") != null && "1".equals(targetHeader.get("PRICE_FLAG").toString())) {
                	                double headerInputPrice = Double.parseDouble(targetHeader.get("AF_INPUT_UPRICE").toString());
                	                double needQuantity = Double.parseDouble(targetHeader.get("NEED_QUANTITY").toString());
                	                
                	                double totalPrice = headerInputPrice + sumPrice;
                	                targetHeader.put("PRICE", totalPrice);
                	                targetHeader.put("AMOUNT", totalPrice * needQuantity);
                	            }
                	        }
                	    }
                	    indexOf++;
                	}
	   				
	   				double sumAmount = 0.000;
	   	            for (int j = 0; j < itemList2.size(); j++) {
	   	                JSONObject item2 = (JSONObject) itemList2.get(j);

   					    String amount = item2.get("AMOUNT").toString();
	   	                sumAmount += Double.parseDouble(amount);
	   	            }
	   	            
   	            	// TCO403 업데이트(재료비(후가공포함))
	   	            try (PreparedStatement stmt = createPreparedStatementTCO403(processConnection, item, sumAmount)) {
	   					stmt.executeUpdate();
	   				}
	   	         
		   	        processedCount++;
		   	        
		   	        // 50건마다 커밋 (극도로 자주)
		   	        if (processedCount % commitBatch == 0) {
		   	        	try {
		   	        		processConnection.commit();
		   	        		log.info("[BOM][배치] 중간 커밋 완료: " + processedCount + "건 (타임: " + (System.currentTimeMillis() - startTime)/1000.0f + "초)");
		   	        		// DB 부하 분산: 배치 간 50ms 대기
		   	        		Thread.sleep(50);
		   	        	} catch (SQLException ex) {
		   	              log.error("[BOM][배치] 중간 커밋 실패: " + ex.getMessage(), ex);
		   	              throw ex;
		   	        	} catch (InterruptedException iex) {
		   	        		log.warn("[BOM][배치] 배치 간 대기 중단");
		   	        	}
		   	        }

                	} // ResultSet try-with-resources
                } catch (com.microsoft.sqlserver.jdbc.SQLServerException ex) {
                    // 재귀 초과 에러만 무시
                    if (ex.getMessage() != null && ex.getMessage().contains("최대 재귀 횟수(100)가 초과되었습니다")) {
                        log.warn("[BOM][루프] SP_WSA423_02_LIST1 재귀 초과 무시: " + ex.getMessage());
                        try {
                        	logError(processConnection, "jvERP_SCH_BOM", "U", "IT", (String)item.get("ITEM_CODE").toString().trim().replace("'", "''"), ex.getMessage());
                        } catch (SQLException logEx) {
                            log.error("[BOM][루프] 오류 로그 저장 실패: " + logEx.getMessage(), logEx);
                        }
                        
                        continue;
                    } else if (ex.getMessage() != null && ex.getMessage().contains("timeout")) {
                        log.error("[BOM][루프] 쿼리 타임아웃: " + ex.getMessage());
                        throw ex;
                    } else {
                        throw ex;
                    }
                } // SQLServerException catch
            } // for loop
            
            // 마지막 버퀴 수정 커밋
            if (processedCount % commitBatch != 0) {
            	try {
            		processConnection.commit();
            		log.info("[BOM][최후] 최종 커밋 완료: " + processedCount + "건");
            	} catch (SQLException ex) {
                    log.error("[BOM][최후] 최종 커밋 실패: " + ex.getMessage(), ex);
                    throw ex;
            	}
            }
	            
           	// TCO403P 삭제
            try (PreparedStatement stmt = createPreparedStatementTCO403P_Delete(processConnection, request)) {
				stmt.executeUpdate();
			}
            
	       	// TCO403P 인서트
	        try (PreparedStatement stmt = createPreparedStatementTCO403P_Insert(processConnection, request)) {
				stmt.executeUpdate();
			}

	        processConnection.commit();
	        log.info("[BOM][최종] 배치 처리 완료: " + processedCount + "건 (소요시간: " + (System.currentTimeMillis() - startTime)/1000.0f + "초)");

		} catch (Exception e) {

			log.error("[BOM][ERROR] 배치 처리 중 오류 발생: ", e);

			// 예외 처리 및 롤백
			strSuccess = "false";
			systemMsg = e.toString();

			if (processConnection != null) {
				try {
					processConnection.rollback();
					log.info("[BOM][ERROR] 배치 트랜잭션 롤백 완료");
				} catch (Exception rollbackEx) {
					log.error("[BOM][ERROR] 롤백 실패: ", rollbackEx);
					systemMsg += " | Rollback failed: " + rollbackEx.toString();
				}
			}

			if (systemMsg.contains(":")) {
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}

			strMsg = extractErrorMessage(e, systemMsg);

		} finally {
			// Step 3: 모든 Connection 정리
			try {
				if (readConnection != null) {
					readConnection.close();
					log.info("[BOM][정리] 읽기 Connection 종료");
				}
			} catch (Exception closeEx) {
				log.warn("[BOM][정리] 읽기 Connection 닫기 실패: " + closeEx.getMessage());
			}
			
			try {
				if (processConnection != null) {
					processConnection.close();
					log.info("[BOM][정리] 배치 Connection 종료");
				}
			} catch (Exception closeEx) {
				log.warn("[BOM][정리] 배치 Connection 닫기 실패: " + closeEx.getMessage());
			}
		}
		
		try {
		    try (PreparedStatement stmt = createPreparedStatementSCH(logConn, request, startTime, strSuccess, strMsg)) {
		        stmt.executeUpdate();
		    }
		} catch (Exception e) {
		    // 이력 저장 실패시 별도 로깅
			log.error("[BOM][로깅] 스케줄 이력 저장 실패: ", e);
		} finally {
		    if (logConn != null) try { logConn.close(); log.info("[BOM][정리] 로깅 Connection 종료"); } catch (Exception ex) {}
		}

		// 응답 생성
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
		try (PrintWriter out = response.getWriter()) {
			out.print(returnObject);
			out.flush();
		}
    }

    private Connection getConnection(ServletRequest request, ServletContext sc) throws Exception {

		Context initContext = new InitialContext();
		DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

		return ds.getConnection();
	}

	private PreparedStatement createPreparedStatementTCO403(Connection conn, JSONObject jsonObject, Double sumAmount) throws Exception {
		String sql = "EXEC SP_WSA423_02_IUD " 
		+ "@FACTORY_CODE = ?, " 
		+ "@ITEM_CODE = ?, "
		+ "@DIRECT_MATERIAL_COST = ?, " 
		+ "@OPMAN_CODE = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);

        debugStmt.setString(1, 		"000001");
        debugStmt.setString(2, 		sanitizeInput(jsonObject.get("ITEM_CODE")));
        debugStmt.setBigDecemal(3, 	convertToBigDecimal(sumAmount));
        debugStmt.setString(4, 		"SYSTEM");

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}

	private PreparedStatement createPreparedStatementTCO403P_Delete(Connection conn, ServletRequest request) throws Exception {
		String sql = "EXEC SP_WEB_FUNCTION_403P_DELETE " 
		+ "@BASE_YM = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);
        
        String i_fdate = sanitizeInput(request.getParameter("I_FDATE"));
        if (i_fdate != null && i_fdate.length() > 6) {
            i_fdate = i_fdate.substring(0, 6); // 앞 6자리만 사용
        }
        debugStmt.setString(1, 		i_fdate);

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}

	private PreparedStatement createPreparedStatementTCO403P_Insert(Connection conn, ServletRequest request) throws Exception {
		String sql = "EXEC SP_WEB_FUNCTION_403P_INSERT " 
		+ "@BASE_YM = ?, " 
		+ "@OPMAN_CODE = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);

        String i_fdate = sanitizeInput(request.getParameter("I_FDATE"));
        if (i_fdate != null && i_fdate.length() > 6) {
            i_fdate = i_fdate.substring(0, 6); // 앞 6자리만 사용
        }
        debugStmt.setString(1, 		i_fdate);
        debugStmt.setString(2, 		"SYSTEM");

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}
	
	private PreparedStatement createPreparedStatementSCH(Connection conn, ServletRequest request, long startTime, String strSuccess, String strMsg) throws Exception {
		String sql = "EXEC SP_WCO401_02_IUD " 
		+ "@SYS_ID = ?, " 
		+ "@JOB_NM = ?, "
		+ "@SCHE_BGN_T = ?, " 
		+ "@SCHE_END_T = ?, " 
		+ "@STATUS = ?, " 
		+ "@RESULT_MSG = ?, " 
		+ "@RES_TIME = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);

        debugStmt.setString(1, 		sanitizeInput(request.getParameter("SYS_ID")));
        debugStmt.setString(2, 		this.getClass().getSimpleName());
        debugStmt.setString(3, 		new formatTime().formatTime(startTime));
        debugStmt.setString(4, 		new formatTime().formatTime(System.currentTimeMillis()));
        debugStmt.setString(5, 		strSuccess);
        debugStmt.setString(6, 		strMsg);
        
        float elapsedSeconds = (System.currentTimeMillis() - startTime) / 1000.0f;
        debugStmt.setString(7, 		Float.toString(elapsedSeconds));

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}
	
	/**
     * SQL 오류를 SP_SAP_ERROR_LOG 프로시저로 기록합니다.
     *
     * @param conn         DB 커넥션
     * @param interfaceNm  인터페이스 명 (예: "jvZWBP_FM_PO_TO_WBP2")
     * @param typeGb       생성/변경 구분 (예: "C")
     * @param headerDetail 헤더/상세 구분 (예: "H" 또는 "D")
     * @param ebeln        발주번호 또는 발주번호/항번
     * @param errorMsg     에러 메시지
     * @throws SQLException SQL 오류 발생시
     */
    private void logError(Connection conn, String interfaceNm, String typeGb, String headerDetail, String ebeln, String errorMsg) throws SQLException {
        String sql = "EXEC SP_SAP_ERROR_LOG " +
        "'" + interfaceNm.replace("'", "''") 	+ "'," +
        "'" + typeGb.replace("'", "''") 		+ "'," +
        "'" + headerDetail.replace("'", "''") 	+ "'," +
        "'" + ebeln.replace("'", "''") 			+ "'," +
        "'" + errorMsg.replace("'", "''") 		+ "'"
        ;
        
        log.info(sql);

        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.executeUpdate();
        }
    }
	
	private String sanitizeInput(Object input) {
		return (input == null) ? "" : input.toString().trim().replace("'", "''");
	}

	private String convertBooleanString(Object input) {
		if (input == null) {
			throw new IllegalArgumentException("flag cannot be null");
		}

		String inputStr = input.toString().trim().toLowerCase();
		switch (inputStr) {
		case "true":
			return "1";
		case "false":
			return "0";
		default:
			throw new IllegalArgumentException("Invalid flag value: " + inputStr);
		}
	}

	private BigDecimal convertToBigDecimal(Object input) {
		if (input == null) {
			throw new IllegalArgumentException("amt cannot be null");
		}

		try {
			return new BigDecimal(input.toString().trim());
		} catch (NumberFormatException e) {
			throw new IllegalArgumentException("Invalid amt value: " + input, e);
		}
	}

	private String extractErrorMessage(Exception e, String systemMsg) {
		String exceptionClassName = e.getClass().getSimpleName();

		switch (exceptionClassName) {
		case "NullPointerException":
			return ResponseCode.SYSTEM_ERROR.getMessage() + systemMsg;
		case "SQLServerException":
			return ResponseCode.SQL_SERVER_ERROR.getMessage() + systemMsg;
		default:
			return ResponseCode.UNKNOWN_ERROR.getMessage() + systemMsg;
		}
	}
}
