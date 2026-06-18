package com.MA.WMA530;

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
@WebServlet("/com/MA/WMA530/jvWMA534_01_LIST")
public class jvWMA534_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;
	
    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
    	
        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";
        
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
        String main_no_old = "";
        String main_no_new = "";
        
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
                    main_no_new = rs.getString("OUTPUT_REQ_NO")+ "/" +rs.getString("MAT_SEQ");
                    
                    if(main_no_old.equals(main_no_new)) {
                    	tempJson.put("ORDER_QTY", 0);
                    }
                    System.out.println(main_no_old + "^"+  main_no_new);
                    main_no_old = main_no_new;
                    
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
		String sql = "EXEC SP_WMA534_01_LIST "
				+ "\r\n" + "  @OUT_DATE_FROM = ?"
				+ "\r\n" + ",  @OUT_DATE_TO = ?"
				+ "\r\n" + ",  @REQ_DATE_FROM = ?"
				+ "\r\n" + ",  @REQ_DATE_TO = ?"
				+ "\r\n" + ",  @ITEM_CODE = ?"
				+ "\r\n" + ",  @ITEM_NAME = ?"
				+ "\r\n" + ",  @ITEM_SPEC = ?"
				+ "\r\n" + ",  @OUTPUT_REQ_NO = ?"
				+ "\r\n" + ",  @T_ORDER_NO = ?"
				+ "\r\n" + ",  @LOT_NO = ?"
				+ "\r\n" + ",  @DEPT_NAME = ?"
				+ "\r\n" + ",  @REQ_NAME = ?"
				+ "\r\n" + ",  @WAREHOUSE_OUT = ?"
				+ "\r\n" + ",  @WAREHOUSE_IN = ?"
				+ "\r\n" + ",  @OUTPUT_STATUS = ?"
				+ "\r\n" + ",  @SEARCH_ITEM_NAME = ?"
				

			;
		log.info(sql);

//		log.info((String) request.getParameter("OUT_DATE_FROM"));
//		log.info((String) request.getParameter("OUT_DATE_TO"));
//		log.info((String) request.getParameter("REQ_DATE_FROM"));
//		log.info((String) request.getParameter("REQ_DATE_TO"));
//		log.info((String) request.getParameter("ITEM_CODE"));
//		log.info((String) request.getParameter("ITEM_NAME"));
//		log.info((String) request.getParameter("ITEM_SPEC"));
//		log.info((String) request.getParameter("OUTPUT_REQ_NO"));
//		log.info((String) request.getParameter("T_ORDER_NO"));
//		log.info((String) request.getParameter("LOT_NO"));
//		log.info((String) request.getParameter("DEPT_NAME"));
//		log.info((String) request.getParameter("REQ_NAME"));
//		log.info((String) request.getParameter("WAREHOUSE_OUT"));
//		log.info((String) request.getParameter("WAREHOUSE_IN"));
//		log.info((String) request.getParameter("OUTPUT_STATUS"));		

		PreparedStatement stmt = conn.prepareStatement(sql);
		stmt.setString(1, sanitizeInput((String) request.getParameter("OUT_DATE_FROM")));
		stmt.setString(2, sanitizeInput((String) request.getParameter("OUT_DATE_TO")));
		stmt.setString(3, sanitizeInput((String) request.getParameter("REQ_DATE_FROM")));
		stmt.setString(4, sanitizeInput((String) request.getParameter("REQ_DATE_TO")));
		stmt.setString(5, sanitizeInput((String) request.getParameter("ITEM_CODE")));
		stmt.setString(6, sanitizeInput((String) request.getParameter("ITEM_NAME")));
		stmt.setString(7, sanitizeInput((String) request.getParameter("ITEM_SPEC")));
		stmt.setString(8, sanitizeInput((String) request.getParameter("OUTPUT_REQ_NO")));
		stmt.setString(9, sanitizeInput((String) request.getParameter("T_ORDER_NO")));
		stmt.setString(10, sanitizeInput((String) request.getParameter("LOT_NO")));
		stmt.setString(11, sanitizeInput((String) request.getParameter("DEPT_NAME")));
		stmt.setString(12, sanitizeInput((String) request.getParameter("REQ_NAME")));
		stmt.setString(13, sanitizeInput((String) request.getParameter("WAREHOUSE_OUT")));
		stmt.setString(14, sanitizeInput((String) request.getParameter("WAREHOUSE_IN")));
		stmt.setString(15, sanitizeInput((String) request.getParameter("OUTPUT_STATUS")));
		stmt.setString(16, sanitizeInput((String) request.getParameter("SEARCH_ITEM_NAME")));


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