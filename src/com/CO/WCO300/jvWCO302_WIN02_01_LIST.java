package com.CO.WCO300;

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

@WebServlet("/com/CO/WCO300/jvWCO302_WIN02_01_LIST")
public class jvWCO302_WIN02_01_LIST extends GenericServlet {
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

			String ITEM_GBN = "";
			if (request.getParameter("ITEM_GBN") != null) {
				ITEM_GBN = request.getParameter("ITEM_GBN");
			} 
			
			String MAT_FLAG = "";
			if (request.getParameter("MAT_FLAG") != null) {
				MAT_FLAG = request.getParameter("MAT_FLAG");
			}
			
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").replace("'", "''");
			}
			
			String MATERIAL_CODE = "";
			if (request.getParameter("MATERIAL_CODE") != null) {
				MATERIAL_CODE = request.getParameter("MATERIAL_CODE").replace("'", "''");
			}
			
			String sql = "EXEC SP_WCO302_WIN02_01_LIST '" 
					+ ITEM_GBN + "','" + MAT_FLAG + "','" + SEARCH_ITEM_NAME + "','" + MATERIAL_CODE + "'";
			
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
