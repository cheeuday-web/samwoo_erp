package com.SA.WSA300;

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

@WebServlet("/com/SA/WSA300/jvWSA303_01_LIST")
public class jvWSA303_01_LIST extends GenericServlet {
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

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			}
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			}
			String ESTIMATE_NO = "";
			if (request.getParameter("ESTIMATE_NO") != null) {
				ESTIMATE_NO = request.getParameter("ESTIMATE_NO").trim().replace("'", "''");
			}
			String ESTIMATE_HISTNO = "";
			if (request.getParameter("ESTIMATE_HISTNO") != null) {
				ESTIMATE_HISTNO = request.getParameter("ESTIMATE_HISTNO").trim().replace("'", "''");
			}
			String START_DATE = "";
			if (request.getParameter("START_DATE") != null) {
				START_DATE = request.getParameter("START_DATE").trim().replace("'", "''");
			}
			String END_DATE = "";
			if (request.getParameter("END_DATE") != null) {
				END_DATE = request.getParameter("END_DATE").trim().replace("'", "''");
			}
			String SERIAL_NO = "";
			if (request.getParameter("SERIAL_NO") != null) {
				SERIAL_NO = request.getParameter("SERIAL_NO").trim().replace("'", "''");
			}
			String SALE_CHARGE_NAME = "";
			if (request.getParameter("SALE_CHARGE_NAME") != null) {
				SALE_CHARGE_NAME = request.getParameter("SALE_CHARGE_NAME").trim().replace("'", "''");
			}
			String CUSTOMER_NAME = "";
			if (request.getParameter("CUSTOMER_NAME") != null) {
				CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().replace("'", "''");
			}
			String CS_NO = "";
			if (request.getParameter("CS_NO") != null) {
				CS_NO = request.getParameter("CS_NO").trim().replace("'", "''");
			}

			String sql = "EXEC SP_WSA303_01_LIST"
					+ " '" + FACTORY_CODE + "'"
					+ ",'" + ESTIMATE_NO + "'"
					+ ",'" + ESTIMATE_HISTNO + "'"
					+ ",'" + PLANT_CODE + "'"
					+ ",'" + SEARCH_ITEM_NAME + "'"
					+ ",'" + START_DATE + "'"
					+ ",'" + END_DATE + "'"
					+ ",'" + SERIAL_NO + "'"
					+ ",'" + SALE_CHARGE_NAME + "'"
					+ ",'" + CUSTOMER_NAME + "'"
					+ ",'" + CS_NO + "'";
			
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
