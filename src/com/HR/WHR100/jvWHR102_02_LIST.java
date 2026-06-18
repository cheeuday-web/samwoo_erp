package com.HR.WHR100;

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

@WebServlet("/com/HR/WHR100/jvWHR102_02_LIST")
public class jvWHR102_02_LIST extends GenericServlet {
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

			String BASE_NAME = request.getParameter("BASE_NAME").trim().replace("'", "''");
			String DEPARTMENT_CODE = request.getParameter("DEPARTMENT_CODE");
			if (DEPARTMENT_CODE.equals("root")) {
				DEPARTMENT_CODE = "";
			}
			String DEPARTMENT_NAME = request.getParameter("DEPARTMENT_NAME").trim().replace("'", "''");
			String LEVEL_CODE = "";
			if (request.getParameter("LEVEL_CODE") != null) {
				LEVEL_CODE = request.getParameter("LEVEL_CODE");
			}
			String EMPLOYEE_NAME = "";
			if (request.getParameter("EMPLOYEE_NAME") != null) {
				EMPLOYEE_NAME = request.getParameter("EMPLOYEE_NAME").trim().replace("'", "''");
			}
			
			String CHECK_01 = request.getParameter("CHECK_01");
			String CHECK_02 = request.getParameter("CHECK_02");
			
			String EMPLOYEE_NO = "";
			if (request.getParameter("EMPLOYEE_NO") != null) {
				EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
			}

			String sql = "EXEC SP_WHR102_02_LIST "
					+ "'" + BASE_NAME + "'"
					+ ",'" + DEPARTMENT_CODE  + "'"
					+ ",'" + DEPARTMENT_NAME  + "'"
					+ ",'" + LEVEL_CODE  + "'"
					+ ",'" + EMPLOYEE_NAME	  + "'"
					+ ",'" + CHECK_01  + "'"
					+ ",'" + CHECK_02  + "'"
					+ ",'" + EMPLOYEE_NO  + "'";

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
