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

@WebServlet("/com/common/jvStoreFunction_Get_CommonToolbar_Auth")
public class jvStoreFunction_Get_CommonToolbar_Auth extends GenericServlet {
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
			
			String UserID = request.getParameter("USERID");
			
			String MODULE_ID = "";
			if (request.getParameter("MODULE_ID") != null) {
				MODULE_ID = request.getParameter("MODULE_ID");
			}
			
			String MOCODE = "";
			if (request.getParameter("MOCODE") != null) {
				MOCODE = request.getParameter("MOCODE");
			}
			
			String MYCODE = "";
			if (request.getParameter("MYCODE") != null) {
				MYCODE = request.getParameter("MYCODE");
			}
			
			String FORM_ID = "";
			if (request.getParameter("FORM_ID") != null) {
				FORM_ID = request.getParameter("FORM_ID");
			}
			
			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_BUTTON_AUTH '" + UserID + "','" + MODULE_ID + "','" + MOCODE + "','" + MYCODE + "','" + FORM_ID + "'";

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
