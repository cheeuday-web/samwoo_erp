package com.PR.WPR500;

import java.sql.*;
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

@WebServlet("/com/PR/WPR500/jvWPR503_01_LIST")
public class jvWPR503_01_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
			
			String FACTORY_CODE = "";
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			}
			
			String WORK_CODE = "";
			if (request.getParameter("WORK_CODE") != null) {
				WORK_CODE = request.getParameter("WORK_CODE");
			}
			
			String ORDER_DATE_FLAG = "0";
			if (request.getParameter("ORDER_DATE_FLAG") != null) {
				ORDER_DATE_FLAG = ((Boolean.valueOf(request.getParameter("ORDER_DATE_FLAG"))) ? "1" : "0");
			}
			
			String ORDER_DATE_FROM = "";
			if (request.getParameter("ORDER_DATE_FROM") != null) {
				ORDER_DATE_FROM = request.getParameter("ORDER_DATE_FROM");
			}
			
			String ORDER_DATE_TO = "";
			if (request.getParameter("ORDER_DATE_TO") != null) {
				ORDER_DATE_TO = request.getParameter("ORDER_DATE_TO");
			}
			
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
			
			String ITEM_NAME = "";
			if (request.getParameter("ITEM_NAME") != null) {
				ITEM_NAME = request.getParameter("ITEM_NAME");
			}
			
			String CUSTOMER_NAME = "";
			if (request.getParameter("CUSTOMER_NAME") != null) {
				CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME");
			}
			
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO");
			}
			
			String STATE_GBN = "3";
			if (request.getParameter("STATE_GBN") != null) {
				STATE_GBN = request.getParameter("STATE_GBN");
			}
			
			String sql = "EXEC SP_WPR503_01_LIST "
					+ " @FACTORY_CODE		=	'" + FACTORY_CODE + "'"
					+ ",@WORK_CODE			=	'" + WORK_CODE 			+ "'"
					+ ",@ORDER_DATE_FLAG	=	'" + ORDER_DATE_FLAG 	+ "'"
					+ ",@ORDER_DATE_FROM	=	'" + ORDER_DATE_FROM 	+ "'"
					+ ",@ORDER_DATE_TO		=	'" + ORDER_DATE_TO 		+ "'"
					+ ",@PROD_DATE_FLAG		=	'" + PROD_DATE_FLAG 	+ "'"
					+ ",@PROD_DATE_FROM		=	'" + PROD_DATE_FROM 	+ "'"
					+ ",@PROD_DATE_TO		=	'" + PROD_DATE_TO 		+ "'"
					+ ",@ITEM_NAME			=	'" + ITEM_NAME 			+ "'"
					+ ",@CUSTOMER_NAME		=	'" + CUSTOMER_NAME 		+ "'"
					+ ",@ORDER_NO			=	'" + ORDER_NO			+ "'"
					+ ",@STATE_GBN			=	'" + STATE_GBN		 	+ "'";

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
