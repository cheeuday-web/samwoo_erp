package com.common;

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

@WebServlet("/com/common/jvStoreFunction_GET_LOT_LIST")
public class jvStoreFunction_GET_LOT_LIST extends GenericServlet {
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
			
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").replace("'", "''");
			
			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null) {
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").replace("'", "''");
			}
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE").replace("'", "''");
			}
			String TYPE_FLAG = "";
			if (request.getParameter("TYPE_FLAG") != null) {
				TYPE_FLAG = request.getParameter("TYPE_FLAG").replace("'", "''");
			}
			
			String ZERO_FLAG = "";
			if (request.getParameter("ZERO_FLAG") != null) {
				ZERO_FLAG = request.getParameter("ZERO_FLAG").replace("'", "''");
			}
			
			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_LOT_LIST '" 
			+ SEARCH_ITEM_NAME  
				+ "','" + WAREHOUSE_CODE  
				+ "','" + PLANT_CODE  
				+ "','" + TYPE_FLAG  
				+ "','" + ZERO_FLAG  + "'"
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
