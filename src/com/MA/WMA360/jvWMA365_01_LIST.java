/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>월별 매입집계
 * 파  일  명 : jvWMA365_01_LIST.java
 * 작  성  자 : 
 * 작  성  일 : 2023.11.21
 * 수정이력 
 *    1. 2023.11.21
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별 매입집계 - 거래처별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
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
@WebServlet("/com/MA/WMA360/jvWMA365_01_LIST")
public class jvWMA365_01_LIST extends HttpServlet {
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
			try (PreparedStatement stmt = createPreparedStatement(conn, request); ResultSet rs = stmt.executeQuery()) {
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

		String sql = "EXEC SP_WMA365_01_LIST "
				+ "\r\n" + "@FACTORY_CODE      = ?"
				+ "\r\n" + ", @SEARCH_YEAR = ?"
				+ "\r\n" + ", @UNIT = ?"
				+ "\r\n" + ", @OPMAN_CODE = ?"
				+ "\r\n" + ", @PLANT_CODE = ?"			
				+ "\r\n" + ", @MATERIAL_FLAG   = ?"
				+ "\r\n" + ", @IN_WAREHOUSE   = ?"
				+ "\r\n" + ", @INPUT_GBN     = ?"
		;

		log.info("SQL: {}", sql);

		log.info(
				"PARAMS -> FACTORY_CODE={}, SEARCH_YEAR={}, UNIT={}, OPMAN_CODE={}, PLANT_CODE={}, MATERIAL_FLAG={}, IN_WAREHOUSE={}, INPUT_GBN={}",
				request.getParameter("FACTORY_CODE"),
				request.getParameter("SEARCH_YEAR"),
				request.getParameter("UNIT"),
				request.getParameter("OPMAN_CODE"),
				request.getParameter("PLANT_CODE"),
				request.getParameter("MATERIAL_FLAG"),
				request.getParameter("IN_WAREHOUSE"),
				request.getParameter("INPUT_GBN")
		);
		
//		log.info( request.getParameter("FACTORY_CODE"));
//		log.info( request.getParameter("SEARCH_YEAR"));
//		log.info( request.getParameter("UNIT"));
//		log.info( request.getParameter("OPMAN_CODE"));
//		log.info( request.getParameter("PLANT_CODE"));
//		log.info( request.getParameter("MATERIAL_FLAG"));
//		log.info( request.getParameter("IN_WAREHOUSE"));
		
		PreparedStatement stmt = conn.prepareStatement(sql);
		stmt.setString(1, sanitizeInput((String) request.getParameter("FACTORY_CODE")));
		stmt.setString(2, sanitizeInput((String) request.getParameter("SEARCH_YEAR")));
		stmt.setString(3, sanitizeInput((String) request.getParameter("UNIT")));
		stmt.setString(4, sanitizeInput((String) request.getParameter("OPMAN_CODE")));
		stmt.setString(5, sanitizeInput((String) request.getParameter("PLANT_CODE")));		
		stmt.setString(6, sanitizeInput((String) request.getParameter("MATERIAL_FLAG")));
		stmt.setString(7, sanitizeInput((String) request.getParameter("IN_WAREHOUSE")));
		stmt.setString(8, sanitizeInput((String) request.getParameter("INPUT_GBN")));
		
		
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


/*
package com.MA.WMA360;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/MA/WMA360/jvWMA365_01_LIST")
public class jvWMA365_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password"));	// DBMS �궗�슜�옄 �븫�샇
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
				
			String SEARCH_YEAR = "";
			if (request.getParameter("SEARCH_YEAR") != null) {
				SEARCH_YEAR = request.getParameter("SEARCH_YEAR");
			}
			
			String CUSTOMER = "";
			if (request.getParameter("CUSTOMER") != null) {
				CUSTOMER = request.getParameter("CUSTOMER");
			}
				
			String sql = "EXEC SP_WMA365_01_LIST "
					+ "\r\n" +  "'"  +  request.getParameter("FACTORY_CODE")	+	"'"
					+ "\r\n" + ",'" + 	 SEARCH_YEAR	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("UNIT")	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("OPMAN_CODE")	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("PLANT_CODE")	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("MATERIAL_FLAG")	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("IN_WAREHOUSE")	+	"'"
			 			;

			System.out.println(sql);
			
			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{	
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
								
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
}

*/
