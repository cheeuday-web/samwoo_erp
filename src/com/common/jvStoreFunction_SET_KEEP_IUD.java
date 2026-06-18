package com.common;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.util.Iterator;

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
@WebServlet("/com/common/jvStoreFunction_SET_KEEP_IUD")
public class jvStoreFunction_SET_KEEP_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
    	
        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";
        
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
		
        try (Connection conn = getConnection(request)) {
            conn.setAutoCommit(false);

			if (request.getParameter("itemsMove") != null) {

                String items = request.getParameter("itemsMove");
                JSONArray array = parseJsonArray(items);
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

	                try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) 
	                {
	                    stmt.executeUpdate(); // Executes the update statement
	                } catch (Exception e) {
	                    log.error("Error processing user data: {}", jsonObject, e);
	                    throw e; // 중단하거나 로깅 후 계속 진행
	                }
				}
			}
			
			if (request.getParameter("data") != null) {

                String items = request.getParameter("data");
                JSONArray array = parseJsonArray(items);
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

	                try (PreparedStatement stmt = createPreparedStatement2(conn, jsonObject)) 
	                {
	                    stmt.executeUpdate(); // Executes the update statement
	                } catch (Exception e) {
	                    log.error("Error processing user data: {}", jsonObject, e);
	                    throw e; // 중단하거나 로깅 후 계속 진행
	                }
				}
			}

            conn.commit();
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
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WEB_STORE_FUNCTION_SET_KEEP_MOVE")
    	          .append(" @EA_EXE_ID = ?")
    	          .append(", @EABUS_NO = ?")
    	          .append(", @USERID = ?")
    	          .append(", @KEEP_CODE = ?")
    	          .append(", @IRU = ?")
    	          ;

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);
    	
        stmt.setString(1, sanitizeInput((String) jsonObject.get("EA_EXE_ID")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("EABUS_NO")));
        stmt.setString(3, sanitizeInput((String) jsonObject.get("USERID")));
        stmt.setString(4, sanitizeInput((String) jsonObject.get("KEEP_CODE")));
        stmt.setString(5, sanitizeInput((String) jsonObject.get("IRU")));
        
        return stmt;
    }

    /**
     * PreparedStatement를 생성합니다.
     */
    private PreparedStatement createPreparedStatement2(Connection conn, JSONObject jsonObject) throws Exception {
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WEB_STORE_FUNCTION_SET_KEEP_IUD")
    	          .append(" @EMPLOYEE_NO = ?")
    	          .append(", @KEEP_CODE = ?")
    	          .append(", @KEEP_NAME = ?")
    	          .append(", @LINK_USER = ?")
    	          .append(", @DELETE_FLAG = ?")
    	          .append(", @OPMAN_CODE = ?")
    	          .append(", @PROCESS_FLAG = ?")
    	          ;

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);
    	
        stmt.setString(1, sanitizeInput((String) jsonObject.get("OPMAN_CODE")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("KEEP_CODE")));
        stmt.setString(3, sanitizeInput((String) jsonObject.get("KEEP_NAME")));
        stmt.setString(4, sanitizeInput((String) jsonObject.get("LINK_USER_NAME_CODE")));
        stmt.setString(5, sanitizeInput((String) jsonObject.get("DELETE_FLAG")));
        stmt.setString(6, sanitizeInput((String) jsonObject.get("OPMAN_CODE")));
        stmt.setString(7, sanitizeInput((String) jsonObject.get("IUD")));
        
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