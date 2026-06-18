package com.GroupWare.W0014;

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

@WebServlet("/com/GroupWare/W0014/jvFrmEA133_01_LIST")
public class jvFrmEA133_01_LIST extends GenericServlet {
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
			
			String EA_EXE_ID = request.getParameter("EA_EXE_ID").trim();		
			String TODATE1 = request.getParameter("TODATE1").trim();
			String FROMDATE1 = request.getParameter("FROMDATE1").trim();
			String TODATE2 = request.getParameter("TODATE2").trim();
			String FROMDATE2 = request.getParameter("FROMDATE2").trim();
			String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO").trim();
			String EMP_NAME = request.getParameter("EMP_NAME").trim();
			String TITLE_NAME = request.getParameter("TITLE_NAME").trim();
			String STATUS_GBN = request.getParameter("STATUS_GBN").trim();
			String GBN_CODE = request.getParameter("GBN_CODE").trim();
			String OPTION = request.getParameter("OPTION").trim();
	
			String sql = "EXEC SP_WEB_FrmEA133_01_LIST '"
					+ EA_EXE_ID + "','"
					+ FROMDATE1  + "','"
					+ TODATE1  + "','"
					+ FROMDATE2  + "','"
					+ TODATE2  + "','"
					+ EMPLOYEE_NO  + "','"
					+ EMP_NAME  + "','"
					+ TITLE_NAME  + "','"
					+ GBN_CODE  + "','"
					+ STATUS_GBN  + "','"
					+ OPTION  + "'";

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
