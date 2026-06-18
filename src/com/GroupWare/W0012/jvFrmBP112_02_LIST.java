package com.GroupWare.W0012;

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

@WebServlet("/com/GroupWare/W0012/jvFrmBP112_02_LIST")
public class jvFrmBP112_02_LIST extends GenericServlet {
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
			
			String SELECT_DATE = request.getParameter("SELECT_DATE").trim();
			String SDATE = request.getParameter("SDATE").trim();
			String EDATE = request.getParameter("EDATE").trim();
			String ORDER_NO = request.getParameter("ORDER_NO").trim().toString().replace("'", "''");
			String CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().toString().replace("'", "''");
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().toString().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().toString().replace("'", "''");
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().toString().replace("'", "''");
			String ORDER_EMP_NAME = request.getParameter("ORDER_EMP_NAME").trim().toString().replace("'", "''");
			String PROCESS_FLAG = request.getParameter("PROCESS_FLAG").trim();
			
			sql = "EXEC SP_WEB_FrmBP112_02_LIST "
					+ "'"  + SELECT_DATE + "'"
					+ ",'" + SDATE + "'"
					+ ",'" + EDATE + "'"
					+ ",'" + ORDER_NO + "'"
					+ ",'" + CUSTOMER_NAME + "'"
					+ ",'" + MATERIAL_CODE + "'"
					+ ",'" + MATERIAL_NAME + "'"
					+ ",'" + MATERIAL_SPEC + "'"
					+ ",'" + ORDER_EMP_NAME + "'"
					+ ",'" + PROCESS_FLAG + "'";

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
