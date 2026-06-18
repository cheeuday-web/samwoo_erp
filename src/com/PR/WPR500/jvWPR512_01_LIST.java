package com.PR.WPR500;

import java.sql.*;
import org.json.simple.JSONObject;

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
@WebServlet("/com/PR/WPR500/jvWPR512_01_LIST")
public class jvWPR512_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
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
			
			String PROD_PLAN_DATE_START = "";
			if (request.getParameter("PROD_PLAN_DATE_START") != null) {
				PROD_PLAN_DATE_START = request.getParameter("PROD_PLAN_DATE_START");
			}
			
			String PROD_PLAN_DATE_END = "";
			if (request.getParameter("PROD_PLAN_DATE_END") != null) {
				PROD_PLAN_DATE_END = request.getParameter("PROD_PLAN_DATE_END");
			}
			
			String PROD_DATE_START = "";
			if (request.getParameter("PROD_DATE_START") != null) {
				PROD_DATE_START = request.getParameter("PROD_DATE_START");
			}
			
			String PROD_DATE_END = "";
			if (request.getParameter("PROD_DATE_END") != null) {
				PROD_DATE_END = request.getParameter("PROD_DATE_END");
			}
			
			String FACTORY_CODE = "";
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			}
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			
			String CUSTOMER = "";
			if (request.getParameter("CUSTOMER") != null) {
				CUSTOMER = request.getParameter("CUSTOMER");
			}
			
			String ITEM_CODE = "";
			if (request.getParameter("ITEM_CODE") != null) {
				ITEM_CODE = request.getParameter("ITEM_CODE");
			}
			
			String ITEM_NAME = "";
			if (request.getParameter("ITEM_NAME") != null) {
				ITEM_NAME = request.getParameter("ITEM_NAME");
			}
			
			String ITEM_SPEC = "";
			if (request.getParameter("ITEM_SPEC") != null) {
				ITEM_SPEC = request.getParameter("ITEM_SPEC");
			}
			
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO");
			}
			
			
			String PROD_CODE = "";
			if (request.getParameter("PROD_CODE") != null) {
				PROD_CODE = request.getParameter("PROD_CODE");
			}
			
			String PROD_NAME = "";
			if (request.getParameter("PROD_NAME") != null) {
				PROD_NAME = request.getParameter("PROD_NAME");
			}
			
			String PROD_SPEC = "";
			if (request.getParameter("PROD_SPEC") != null) {
				PROD_SPEC = request.getParameter("PROD_SPEC");
			}
			
			String OPMAN_CODE = "";
			if (request.getParameter("OPMAN_CODE") != null) {
				OPMAN_CODE = request.getParameter("OPMAN_CODE");
			}
			
			String WORK_GBN = "";
			if (request.getParameter("WORK_GBN") != null) {
				WORK_GBN = request.getParameter("WORK_GBN");
			}
			
			String CNTASSY = "";
			if (request.getParameter("CNTASSY") != null) {
				CNTASSY = request.getParameter("CNTASSY");
			}
			
			String sql = "EXEC SP_WPR512_01_LIST "
					+ "\r\n" + "	@FACTORY_CODE			=	'" + FACTORY_CODE + "'"
					+ "\r\n" + ",@PROD_PLAN_DATE_START	=	'" + PROD_PLAN_DATE_START + "'"
					+ "\r\n" + ",@PROD_PLAN_DATE_END		=	'" + PROD_PLAN_DATE_END + "'"
					+ "\r\n" + ",@PROD_DATE_START		=	'" + PROD_DATE_START + "'"
					+ "\r\n" + ",@PROD_DATE_END			=	'" + PROD_DATE_END + "'"
					+ "\r\n" + ",@PLANT_CODE				=	'" + PLANT_CODE + "'"
					+ "\r\n" + ",@CUSTOMER				=	'" + CUSTOMER + "'"
					+ "\r\n" + ",@ITEM_CODE				=	'" + ITEM_CODE + "'"
					+ "\r\n" + ",@ITEM_NAME				=	'" + ITEM_NAME + "'"
					+ "\r\n" + ",@ITEM_SPEC				=	'" + ITEM_SPEC + "'"	
					+ "\r\n" + ",@ORDER_NO				=	'" + ORDER_NO + "'"
					+ "\r\n" + ",@PROD_CODE				=	'" + PROD_CODE + "'"
					+ "\r\n" + ",@PROD_NAME				=	'" + PROD_NAME + "'"
					+ "\r\n" + ",@PROD_SPEC				=	'" + PROD_SPEC + "'"	
					+ "\r\n" + ",@OPMAN_CODE			=	'" + OPMAN_CODE + "'"
					+ "\r\n" + ",@WORK_GBN				=	'" + WORK_GBN + "'"
					+ "\r\n" + ",@CNTASSY				=	'" + CNTASSY + "'"
					;

			log.info(sql);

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
