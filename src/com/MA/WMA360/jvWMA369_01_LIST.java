package com.MA.WMA360;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA360/jvWMA369_01_LIST")
public class jvWMA369_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		String strSuccess = "true";
		String strMsg = "";
		String systemMsg = "";

		JSONArray itemList = new JSONArray();
		JSONObject returnObject = new JSONObject();
        String mainNoOld = "";
        String mainNoNew = "";
        
		// DB 연결 및 자원 관리용 변수
		try (Connection conn = getConnection(request)) {
			try (PreparedStatement stmt = createPreparedStatement(conn, request); ResultSet rs = stmt.executeQuery()) {
				ResultSetMetaData rm = rs.getMetaData();
				while (rs.next()) {
					JSONObject tempJson = new JSONObject();
					for (int i = 1; i <= rm.getColumnCount(); i++) {
						tempJson.put(rm.getColumnName(i), sanitizeInput(rs.getString(i)));
					}
					mainNoNew = rs.getString("INPUT_VC_NO");
                    
                    if(mainNoOld.equals(mainNoNew)) {
                    	tempJson.put("SETTLE_TOTAL_AMT", 0);
                    	tempJson.put("DIFF_FLAG", 0);
                    }else {
                    	tempJson.put("DIFF_FLAG", 1);
                    }
//                    System.out.println(mainNoOld + "^"+  mainNoNew);
                    mainNoOld = mainNoNew;
                    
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
			if (systemMsg.contains(":") == true) {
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
		return DriverManager.getConnection(sc.getInitParameter("url"), sc.getInitParameter("username"),
				sc.getInitParameter("password"));
	}

	/**
	 * PreparedStatement를 생성합니다.
	 */
	private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {

		String sql = "EXEC SP_WMA369_01_LIST "
				+ "\r\n" + "@FACTORY_CODE      = ?"
				+ "\r\n" + ", @ACCOUNT_DATE_FR = ?"
				+ "\r\n" + ", @ACCOUNT_DATE_TO = ?"
				+ "\r\n" + ", @INPUT_DATE_FR = ?"
				+ "\r\n" + ", @INPUT_DATE_TO = ?"			
				+ "\r\n" + ", @CUSTOMER_CODE   = ?"
				+ "\r\n" + ", @MATERIAL_CODE   = ?"
				+ "\r\n" + ", @MATERIAL_NAME   = ?"
				+ "\r\n" + ", @MATERIAL_SPEC   = ?"
				+ "\r\n" + ", @INPUT_VC_NO     = ?"
				+ "\r\n" + ", @INPUT_NO        = ?"
				+ "\r\n" + ", @ORDER_NO        = ?"
				+ "\r\n" + ", @PLANT_CODE      = ?"
				+ "\r\n" + ", @MATERIAL_FLAG   = ?"
				+ "\r\n" + ", @WAREHOUSE_CODE  = ?"
				+ "\r\n" + ", @REGMAN_NAME     = ?"
				+ "\r\n" + ", @INPUT_GBN     = ?"
				+ "\r\n" + ", @SEARCH_NAME	 = ?"
		;
				
		log.info( sql);
		
		log.info( (String) request.getParameter("FACTORY_CODE"));
		log.info( (String) request.getParameter("ACCOUNT_DATE_FR"));
		log.info( (String) request.getParameter("ACCOUNT_DATE_TO"));
		log.info( (String) request.getParameter("INPUT_DATE_FR"));
		log.info( (String) request.getParameter("INPUT_DATE_TO"));
		log.info( (String) request.getParameter("CUSTOMER_CODE"));
		log.info( (String) request.getParameter("MATERIAL_CODE"));
		log.info( (String) request.getParameter("MATERIAL_NAME"));
		log.info( (String) request.getParameter("MATERIAL_SPEC"));
		log.info( (String) request.getParameter("INPUT_VC_NO"));
		log.info( (String) request.getParameter("INPUT_NO"));
		log.info( (String) request.getParameter("ORDER_NO"));
		log.info( (String) request.getParameter("PLANT_CODE"));
		log.info( (String) request.getParameter("MATERIAL_FLAG"));
		log.info( (String) request.getParameter("WAREHOUSE_CODE"));
		log.info( (String) request.getParameter("REGMAN_NAME"));
		log.info( (String) request.getParameter("INPUT_GBN"));
		log.info( (String) request.getParameter("SEARCH_NAME"));
		
		PreparedStatement stmt = conn.prepareStatement(sql);
		stmt.setString(1, sanitizeInput((String) request.getParameter("FACTORY_CODE")));
		stmt.setString(2, sanitizeInput((String) request.getParameter("ACCOUNT_DATE_FR")));
		stmt.setString(3, sanitizeInput((String) request.getParameter("ACCOUNT_DATE_TO")));
		stmt.setString(4, sanitizeInput((String) request.getParameter("INPUT_DATE_FR")));
		stmt.setString(5, sanitizeInput((String) request.getParameter("INPUT_DATE_TO")));		
		stmt.setString(6, sanitizeInput((String) request.getParameter("CUSTOMER_CODE")));
		stmt.setString(7, sanitizeInput((String) request.getParameter("MATERIAL_CODE")));
		stmt.setString(8, sanitizeInput((String) request.getParameter("MATERIAL_NAME")));
		stmt.setString(9, sanitizeInput((String) request.getParameter("MATERIAL_SPEC")));
		stmt.setString(10, sanitizeInput((String) request.getParameter("INPUT_VC_NO")));
		stmt.setString(11, sanitizeInput((String) request.getParameter("INPUT_NO")));
		stmt.setString(12, sanitizeInput((String) request.getParameter("ORDER_NO")));
		stmt.setString(13, sanitizeInput((String) request.getParameter("PLANT_CODE")));
		stmt.setString(14, sanitizeInput((String) request.getParameter("MATERIAL_FLAG")));
		stmt.setString(15, sanitizeInput((String) request.getParameter("WAREHOUSE_CODE")));
		stmt.setString(16, sanitizeInput((String) request.getParameter("REGMAN_NAME")));
		stmt.setString(17, sanitizeInput((String) request.getParameter("INPUT_GBN")));
		stmt.setString(18, sanitizeInput((String) request.getParameter("SEARCH_NAME")));
		
		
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
