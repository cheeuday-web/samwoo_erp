package com.GroupWare.W0115;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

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

@WebServlet("/com/GroupWare/W0115/jvFrmST104_01_LIST")
public class jvFrmST104_01_LIST extends GenericServlet {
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

			String sql = "";	
			
			if(request.getParameter("node").equals("000")){
				sql = "EXEC SP_WEB_FrmST104_01_LIST '" + request.getParameter("node") + "'";
			} else {
				String FACTORY_CODE = "";
				if (request.getParameter("FACTORY_CODE") == null || request.getParameter("FACTORY_CODE").equals(null)) {
					FACTORY_CODE = "";
				} else {
					FACTORY_CODE = request.getParameter("FACTORY_CODE").trim();
				}
				
				String PLANT_CODE = "";
				if (request.getParameter("PLANT_CODE") == null || request.getParameter("PLANT_CODE").equals(null)) {
					PLANT_CODE = "";
				} else {
					PLANT_CODE = request.getParameter("PLANT_CODE").trim();
				}
				
				String EMPLOYEE_NO = "";
				if (request.getParameter("EMPLOYEE_NO") == null || request.getParameter("EMPLOYEE_NO").equals(null)) {
					EMPLOYEE_NO = "";
				} else {
					EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO").trim();
				}
				
				sql = "EXEC SP_WEB_FrmST104_01_LIST2 '" + request.getParameter("node") + "','" + FACTORY_CODE + "','" + PLANT_CODE + "','" + EMPLOYEE_NO + "'";
			}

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
