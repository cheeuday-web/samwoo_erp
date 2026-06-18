/***************************************************************************
 * 사용 프로그램명 : 기준정보>거래처관리>거래처분류등록 
 * 파  일  명 : jvWCO201_01_IUD.java
 * 작  성  자 : 김영식
 * 작  성  일 : 2018.10.16
 * 수정이력 
 *    1. 2018.10.15
 *       - 수정자   : 김영식
 *       - 수정내역 : 

 * 설      명 : 거래처 소분류를 저장하는 SP 실행
 ***************************************************************************/
package com.CO.WCO200;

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
@WebServlet("/com/CO/WCO200/WCO201_02_IUD")
public class WCO201_02_IUD extends HttpServlet {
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

			if (request.getParameter("data") != null) {

                String items = request.getParameter("data");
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

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", itemList);

        response.setContentType("text/html; charset=UTF-8");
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
     * 거래처분류 대분류 등록
     */
    private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
        String sql = "EXEC SP_WCO201_02_IUD @GBN = ?, @KIND_CODE1 = ?, @KIND_CODE2 = ?, @KIND_NAME2 = ?, @DELETE_FLAG = ?, @OPMAN_CODE = ?, @IRU = ?";

        log.info("Executing SQL: {}", sql);
        PreparedStatement stmt = conn.prepareStatement(sql);

        stmt.setString(1, sanitizeInput((String) jsonObject.get("GBN")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("KIND_CODE1")));
        stmt.setString(3, sanitizeInput((String) jsonObject.get("KIND_CODE2")));
        stmt.setString(4, sanitizeInput((String) jsonObject.get("KIND_NAME2")));
        stmt.setString(5, sanitizeInput(((Boolean.valueOf((boolean) jsonObject.get("DELETE"))) ? "1" : "0")));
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
