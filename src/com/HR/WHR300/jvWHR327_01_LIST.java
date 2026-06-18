package com.HR.WHR300;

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

@WebServlet("/com/HR/WHR300/jvWHR327_01_LIST")
public class jvWHR327_01_LIST extends GenericServlet {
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
					
			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String APPLY_YEAR = request.getParameter("APPLY_YEAR");
			String JOIN_DATE = request.getParameter("JOIN_DATE");
			String JIGROUP_CODE = request.getParameter("JIGROUP_CODE");
			String PAY_TYPE_CODE = request.getParameter("PAY_TYPE_CODE");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME");
			String RETIRE_FLAG = request.getParameter("RETIRE_FLAG");

			String WG_CODE = "";
			if (request.getParameter("WG_CODE") != null) {
				WG_CODE = request.getParameter("WG_CODE");
			}
	
			String sql = "EXEC SP_WHR327_01_LIST "
			+ "\r\n" + "'" + FACTORY_CODE + "'"
			+ "\r\n" + ",'" + APPLY_YEAR + "'"
			+ "\r\n" + ",'" + JOIN_DATE + "'"
			+ "\r\n" + ",'" + JIGROUP_CODE + "'"
			+ "\r\n" + ",'" + PAY_TYPE_CODE + "'"
			+ "\r\n" + ",'" + SEARCH_ITEM_NAME + "'"
			+ "\r\n" + ",'" + RETIRE_FLAG + "'"
			+ "\r\n" + ",'" + WG_CODE + "'"
			;

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			System.out.println(sql);
			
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
