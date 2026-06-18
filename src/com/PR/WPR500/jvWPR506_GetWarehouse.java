package com.PR.WPR500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/PR/WPR500/jvWPR506_GetWarehouse")
public class jvWPR506_GetWarehouse extends GenericServlet {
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
            try (
                PreparedStatement stmt = createPreparedStatement(conn, request);
                ResultSet rs = stmt.executeQuery()
            ) {
                ResultSetMetaData rm = rs.getMetaData();
                while (rs.next()) {
                    JSONObject tempJson = new JSONObject();
                    for (int i = 1; i <= rm.getColumnCount(); i++) {
                        tempJson.put(rm.getColumnName(i), sanitizeInput(rs.getString(i)));
                    }
                    itemList.add(tempJson);
                }
            } catch (Exception e) {
                log.error("Error processing user data: {}", request, e);
                throw e; // 중단하거나 로깅 후 계속 진행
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
        Context initContext = new InitialContext();
        DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
        
		return ds.getConnection();
    }

    /**
     * PreparedStatement를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {
        String sql = ""
			+ "\r\n"+ "SELECT" 
			+ "\r\n"+ "		ISNULL(A.WAREHOUSE_CODE,'') AS WAREHOUSE_CODE"
			+ "\r\n"+ "	,   ISNULL(A.WAREHOUSE_NAME,'') AS WAREHOUSE_NAME"
			+ "\r\n"+ "	,   ISNULL(A.TELEPHONE_NO,'') AS TELEPHONE_NO"
			+ "\r\n"+ "	,   ISNULL(A.FACSIMILIE_NO,'') AS FACSIMILIE_NO"
			+ "\r\n"+ "	,   ISNULL(A.CHARGER_CODE,'') AS CHARGER_CODE" 
			+ "\r\n"+ "	,   ISNULL(B.BASE_NAME,'') AS CHARGER_NAME"
			+ "\r\n"+ "	,   ISNULL(A.CHARGER_DEPT_CODE,'') AS CHARGER_DEPT_CODE" 
			+ "\r\n"+ "	,   ISNULL(C.DEPARTMENT_NAME,'') AS CHARGER_DEPT_NAME"
			+ "\r\n"+ "	,   ISNULL(A.ADDRESS,'') AS ADDRESS"
			+ "\r\n"+ "	,   ISNULL(A.ETC,'') AS ETC"
			+ "\r\n"+ "	,   ISNULL(A.TYPE_FLAG, '') AS TYPE_FLAG"
			+ "\r\n"+ "	,   ISNULL(A.NOT_USE_FLAG, '') AS NOT_USE_FLAG"
			+ "\r\n"+ "	,   ISNULL(A.NOW_QTY_FLAG, '') AS NOW_QTY_FLAG"
			+ "\r\n"+ "	,   CASE ISNULL(A.TYPE_FLAG, '0')"
			+ "\r\n"+ "			WHEN '1' THEN '제품창고'"
			+ "\r\n"+ "			WHEN '2' THEN '현장창고'"
			+ "\r\n"+ "			WHEN '3' THEN '자재창고'"
			+ "\r\n"+ "			WHEN '4' THEN '협력업체'"
			+ "\r\n"+ "		END AS TYPE_FLAG_NAME"
			+ "\r\n"+ "	,   ISNULL(A.PLANT_CODE,'') AS PLANT_CODE" 
			+ "\r\n"+ "FROM  TCO102 A"
			+ "\r\n"+ "	LEFT OUTER JOIN TIN114 B"
			+ "\r\n"+ "	ON     A.CHARGER_CODE = B.EMPLOYEE_NO" 
			+ "\r\n"+ "	LEFT OUTER JOIN TIN122 C "
			+ "\r\n"+ "	ON     A.CHARGER_DEPT_CODE = C.DEPARTMENT_CODE"
			+ "\r\n"+ "WHERE   A.WAREHOUSE_CODE <> ''"
			+ "\r\n"+ "AND     A.DELETE_FLAG = '0'"
			+ "\r\n"+ "AND     ISNULL(A.WAREHOUSE_NAME,'') <> ''"
			+ "\r\n"+ "AND     A.PLANT_CODE = ?"
			+ "\r\n"+ "AND     A.TYPE_FLAG = '1'" //제품창고만 대상
			+ "\r\n"+ "ORDER BY A.TYPE_FLAG, A.VIEW_SEQ"   		
			;
        log.info("Executing SQL: {}", sql);
        
        PreparedStatement stmt = conn.prepareStatement(sql);
        stmt.setString(1, sanitizeInput((String) request.getParameter("PLANT_CODE")));
        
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