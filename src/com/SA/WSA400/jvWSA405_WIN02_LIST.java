package com.SA.WSA400;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA400/jvWSA405_WIN02_LIST")
public class jvWSA405_WIN02_LIST extends GenericServlet {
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
                        tempJson.put(rm.getColumnName(i), rs.getString(i));
                    }
                    itemList.add(tempJson);
                }
            } catch (Exception e) {
//            	throw new ServletException(e);
                log.error("Error processing user data: {}", request, e);
                throw e; // 중단하거나 로깅 후 계속 진행
            }
        } catch (Exception e) {
//        	throw new ServletException(e);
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
     * PreparedStatement를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {
    	
        String sql = "EXEC SP_WSA405_WIN02_LIST "
		+ "	 @CUSTOMER_NAME = ?"
		+ ", @DEPARTMENT_NAME = ?"
		+ ", @BASE_NAME = ?"
		+ ", @SHIPPING_DATE_FROM = ?"
		+ ", @SHIPPING_DATE_T0 = ?"
		+ ", @LEAVE_DATE_FROM = ?"
		+ ", @LEAVE_DATE_T0 = ?"
		+ ", @SHIPPING_NO = ?"
		+ ", @PLANT_CODE = ?"
		+ ", @ORDER_GBN = ?"
		+ ", @PRINT_FLAG = ?"
		;

        log.info("Executing SQL: {}", sql);

        String sqlPrint =
                "EXEC SP_WSA405_WIN02_LIST \n" +
                        " @CUSTOMER_NAME       = '" + sanitizeInput(request.getParameter("CUSTOMER_NAME")) + "'\n" +
                        ",@DEPARTMENT_NAME     = '" + sanitizeInput(request.getParameter("DEPARTMENT_NAME")) + "'\n" +
                        ",@BASE_NAME           = '" + sanitizeInput(request.getParameter("BASE_NAME")) + "'\n" +
                        ",@SHIPPING_DATE_FROM  = '" + sanitizeInput(request.getParameter("SHIPPING_DATE_FROM")) + "'\n" +
                        ",@SHIPPING_DATE_T0    = '" + sanitizeInput(request.getParameter("SHIPPING_DATE_T0")) + "'\n" +
                        ",@LEAVE_DATE_FROM     = '" + sanitizeInput(request.getParameter("LEAVE_DATE_FROM")) + "'\n" +
                        ",@LEAVE_DATE_T0       = '" + sanitizeInput(request.getParameter("LEAVE_DATE_T0")) + "'\n" +
                        ",@SHIPPING_NO         = '" + sanitizeInput(request.getParameter("SHIPPING_NO")) + "'\n" +
                        ",@PLANT_CODE          = '" + sanitizeInput(request.getParameter("PLANT_CODE")) + "'\n" +
                        ",@ORDER_GBN           = '" + sanitizeInput(request.getParameter("ORDER_GBN")) + "'\n" +
                        ",@PRINT_FLAG          = '" + sanitizeInput(request.getParameter("PRINT_FLAG")) + "'";
        log.info("Executing SQL: {}", sqlPrint);


        PreparedStatement stmt = conn.prepareStatement(sql);
        stmt.setString(1, sanitizeInput((String) request.getParameter("CUSTOMER_NAME")));
        stmt.setString(2, sanitizeInput((String) request.getParameter("DEPARTMENT_NAME")));
        stmt.setString(3, sanitizeInput((String) request.getParameter("BASE_NAME")));
        stmt.setString(4, sanitizeInput((String) request.getParameter("SHIPPING_DATE_FROM")));
        stmt.setString(5, sanitizeInput((String) request.getParameter("SHIPPING_DATE_T0")));
        

        stmt.setString(6, sanitizeInput((String) request.getParameter("LEAVE_DATE_FROM")));
        stmt.setString(7, sanitizeInput((String) request.getParameter("LEAVE_DATE_T0")));
        stmt.setString(8, sanitizeInput((String) request.getParameter("SHIPPING_NO")));
        stmt.setString(9, sanitizeInput((String) request.getParameter("PLANT_CODE")));
        stmt.setString(10, sanitizeInput((String) request.getParameter("ORDER_GBN")));
        stmt.setString(11, sanitizeInput((String) request.getParameter("PRINT_FLAG")));
        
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
