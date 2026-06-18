package com.PR.WPR500;

import java.sql.*;
import org.json.simple.JSONObject;

import com.SA.WSA420.jvWSA423_01_LIST;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@Log4j2
@WebServlet("/com/PR/WPR500/jvWPR506_01_LIST")
public class jvWPR506_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			String strMsg = "";
			String systemMsg = "";
			String strSuccess = "true";
			
			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
			
			String PROD_DATE_FLAG = "0";
			if (request.getParameter("PROD_DATE_FLAG") != null) {
				PROD_DATE_FLAG = ((Boolean.valueOf(request.getParameter("PROD_DATE_FLAG"))) ? "1" : "0");
			}
			
			String PROD_DATE_FROM = "";
			if (request.getParameter("PROD_DATE_FROM") != null) {
				PROD_DATE_FROM = request.getParameter("PROD_DATE_FROM");
			}
			
			String PROD_DATE_TO = "";
			if (request.getParameter("PROD_DATE_TO") != null) {
				PROD_DATE_TO = request.getParameter("PROD_DATE_TO");
			}
			
			String INPUT_DATE_FLAG = "0";
			if (request.getParameter("INPUT_DATE_FLAG") != null) {
				INPUT_DATE_FLAG = ((Boolean.valueOf(request.getParameter("INPUT_DATE_FLAG"))) ? "1" : "0");
			}
			
			String INPUT_DATE_FROM = "";
			if (request.getParameter("INPUT_DATE_FROM") != null) {
				INPUT_DATE_FROM = request.getParameter("INPUT_DATE_FROM");
			}
			
			String INPUT_DATE_TO = "";
			if (request.getParameter("INPUT_DATE_TO") != null) {
				INPUT_DATE_TO = request.getParameter("INPUT_DATE_TO");
			}
			
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO");
			}
			
			String CUSTOMER_NAME = "";
			if (request.getParameter("CUSTOMER_NAME") != null) {
				CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME");
			}
			
			String ITEM_NAME = "";
			if (request.getParameter("ITEM_NAME") != null) {
				ITEM_NAME = request.getParameter("ITEM_NAME");
			}
			
			String ORDER_GBN = "";
			if (request.getParameter("ORDER_GBN") != null) {
				ORDER_GBN = request.getParameter("ORDER_GBN");
			}
			
			String STATE_GBN = "3";
			if (request.getParameter("STATE_GBN") != null) {
				STATE_GBN = request.getParameter("STATE_GBN");
			}
			
			String SEARCH_NAME = "";
			if (request.getParameter("SEARCH_NAME") != null) {
				SEARCH_NAME = request.getParameter("SEARCH_NAME");
			}
			
			String sql = "EXEC SP_WPR506_01_LIST "
					+ "\r\n" + "'" + request.getParameter("FACTORY_CODE").trim().replace("'", "''") + "'"
					+ "\r\n" + ",'" + PROD_DATE_FROM 	+ "'"
					+ "\r\n" + ",'" + PROD_DATE_TO			+ "'"
					+ "\r\n" + ",'" + INPUT_DATE_FROM	+ "'"
					+ "\r\n" + ",'" + INPUT_DATE_TO			+ "'"
					+ "\r\n" + ",'" + ORDER_NO 				+ "'"
					+ "\r\n" + ",'" + CUSTOMER_NAME + "'"
					+ "\r\n" + ",'" + ITEM_NAME	 		+ "'"
					+ "\r\n" + ",'" + ORDER_GBN			+ "'"
					+ "\r\n" + ",'" + STATE_GBN		 	+ "'"
					+ "\r\n" + ",'" + (String)request.getParameter("PLANT_CODE").trim().replace("'", "''")		 	+ "'"
					+ "\r\n" + ",'" + SEARCH_NAME		 	+ "'"
					;

			System.out.println(sql);

			stmt.setQueryTimeout(30); // 30초 제한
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

			log.error("Error occurred: ", e);

			// 예외 처리 및 롤백
			strSuccess = "false";
			systemMsg = e.toString();

			if (systemMsg.contains(":")) {
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}

			strMsg = extractErrorMessage(e, systemMsg);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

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
