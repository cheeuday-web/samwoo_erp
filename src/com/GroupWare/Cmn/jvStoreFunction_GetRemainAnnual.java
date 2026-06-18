package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_GetRemainAnnual")
public class jvStoreFunction_GetRemainAnnual extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";
        
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();

        // DB 연결 및 자원 관리용 변수
        try (Connection conn = getConnection(request)) {
        	
        	if (request.getParameter("usrItems") != null) {
                String usrItems = request.getParameter("usrItems");

                // JSON 데이터 파싱
                JSONArray array = parseJsonArray(usrItems);
                for (Object obj : array) {
                    JSONObject jsonObject = (JSONObject) obj;

                    // PreparedStatement 및 ResultSet 자원 관리
                    try (
                        PreparedStatement stmt = createPreparedStatement(conn, jsonObject);
                        ResultSet rs = stmt.executeQuery()
                    ) {
                        ResultSetMetaData rm = rs.getMetaData();

                        while (rs.next()) {
                            JSONObject tempJson = new JSONObject();
                            for (int i = 1; i <= rm.getColumnCount(); i++) {
                                tempJson.put(rm.getColumnName(i), rs.getString(i));
                            }

                            // 연차 비교 로직
                            int remainAnnualCnt = (int) Double.parseDouble(tempJson.get("REMAIN_ANNUAL_CNT").toString());
                            if (remainAnnualCnt == 0) {
                                throw new ServletException(tempJson.get("BASE_NAME") + "님의 연차가 모두 사용되었습니다.");
                            }

                            itemList.add(tempJson);
                        }
                    } catch (Exception e) {
                        log.error("Error processing user data: {}", jsonObject, e);
                        throw e; // 중단하거나 로깅 후 계속 진행
                    }
                }
            }
            
            if (itemList.size() == 0) {
				throw new ServletException("연차 정보를 확인할 수 없습니다.");
            }
        } catch (Exception e) {
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
        }

        // JSON 반환 객체 구성
        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", itemList);

        // 응답 출력
        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }

    /**
     * 데이터베이스 연결을 생성합니다.
     */
    private Connection getConnection(ServletRequest request) throws Exception {
        ServletContext sc = this.getServletContext();
        Class.forName(sc.getInitParameter("driver")).newInstance();
        return DriverManager.getConnection(
            sc.getInitParameter("url"),
            sc.getInitParameter("username"),
            sc.getInitParameter("password")
        );
    }

	/**
	 * JSON 배열 데이터를 파싱합니다.
	 */
	private JSONArray parseJsonArray(String usrItems) throws Exception {
	    JSONArray array = null;
	    if (usrItems.startsWith("{")) {
	        JSONParser parser = new JSONParser();
	        JSONObject jsonObject = (JSONObject) parser.parse(usrItems);
	        array = new JSONArray();
	        array.add(jsonObject);
	    } else if (usrItems.startsWith("[")) {
	        array = (JSONArray) JSONValue.parse(usrItems);
	    }
	    return array;
	}

    /**
     * PreparedStatement를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
        String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_REMAIN_ANNUAL @FACTORY_CODE = ?, @EMPLOYEE_NO = ?";

        log.info("Executing SQL: {}", sql);
        PreparedStatement stmt = conn.prepareStatement(sql);

        stmt.setString(1, sanitizeInput((String) jsonObject.get("FACTORY_CODE")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("EMPLOYEE_NO")));
        
        return stmt;
    }
    
    /**
     * 사용자 입력값을 정리합니다.
     */
    private String sanitizeInput(String input) {
        return (input == null) ? "" : input.trim().replace("'", "''");
    }

    /**
     * 시스템 예외 메시지에서 사용자에게 반환할 메시지를 추출합니다.
     */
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