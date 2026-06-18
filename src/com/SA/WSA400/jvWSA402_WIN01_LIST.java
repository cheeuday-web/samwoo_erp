package com.SA.WSA400;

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

@WebServlet("/com/SA/WSA400/jvWSA402_WIN01_LIST")
public class jvWSA402_WIN01_LIST extends GenericServlet {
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
			
			String CUSTOMER_CODE = "";
			if (request.getParameter("CUSTOMER_CODE") != null) {
				CUSTOMER_CODE = request.getParameter("CUSTOMER_CODE");
			} 
			
			String CUSTOMER_NAME = "";
			if (request.getParameter("CUSTOMER_NAME") != null) {
				CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME");
			} 
			
			String GBCUST_NAME_ENGN = "";
			if (request.getParameter("GBCUST_NAME_ENGN") != null) {
				GBCUST_NAME_ENGN = request.getParameter("GBCUST_NAME_ENGN");
			} 
			
			String CUST_FLAG1 = "";
			if (request.getParameter("CUST_FLAG1") != null) {
				CUST_FLAG1 = request.getParameter("CUST_FLAG1");
			} 
			
			String CUST_FLAG2 = "";
			if (request.getParameter("CUST_FLAG2") != null) {
				CUST_FLAG2 = request.getParameter("CUST_FLAG2");
			} 
			
			String BUSINESS_NO = "";
			if (request.getParameter("BUSINESS_NO") != null) {
				BUSINESS_NO = request.getParameter("BUSINESS_NO");
			} 
			
			String CUST_KIND = "";
			if (request.getParameter("CUST_KIND") != null) {
				CUST_KIND = request.getParameter("CUST_KIND");
			}
			
			String DATE = "";
			if (request.getParameter("DATE") != null) {
				DATE = request.getParameter("DATE");
			}
			
			String sql = "EXEC SP_WSA402_WIN01_LIST '" 
					+ CUSTOMER_CODE + "','" 
					+ CUSTOMER_NAME + "','" 
					+ GBCUST_NAME_ENGN + "','" 
					+ CUST_FLAG1 + "','" 
					+ CUST_FLAG2 + "','" 
					+ BUSINESS_NO + "','"
					+ CUST_KIND + "','"
					+ DATE + "'";
			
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
