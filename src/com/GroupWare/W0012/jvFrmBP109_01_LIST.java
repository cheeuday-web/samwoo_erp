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

@WebServlet("/com/GroupWare/W0012/jvFrmBP109_01_LIST")
public class jvFrmBP109_01_LIST extends GenericServlet {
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
			
			String calendar = request.getParameter("calendar").trim();

			String startDateStr  = request.getParameter("startDate");
			String endDateStr  = request.getParameter("endDate");
			
			SimpleDateFormat dt = new SimpleDateFormat("yyyy-MM-dd");
			SimpleDateFormat transFormat = new SimpleDateFormat("yyyyMMdd");

			String sql = "";
			if(!calendar.equals("") && !calendar.equals("null")){
				Date startDate = dt.parse(startDateStr);
				Date endDate = dt.parse(endDateStr);
				
				String sDate = transFormat.format(startDate);
				String dDate = transFormat.format(endDate);
				
				String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO").trim();
				String DEPT_CODE = request.getParameter("DEPT_CODE").trim();
				String VIEW_EMPLOYEE_NO = request.getParameter("VIEW_EMPLOYEE_NO").trim();
				
				String VD_CD = "";
				if (request.getParameter("VD_CD") != null) {
					VD_CD = request.getParameter("VD_CD").trim();
				}

//				if (calendar.equals("3")) {
//					sql = "EXEC SP_WEB_FrmBP109_01_LIST5 '" + sDate + "','" + dDate + "','" + EMPLOYEE_NO + "','" + VIEW_EMPLOYEE_NO + "'";
//				} else if (calendar.equals("2")) {
//					sql = "EXEC SP_WEB_FrmBP109_01_LIST4 '" + sDate + "','" + dDate + "','" + EMPLOYEE_NO + "','" + VIEW_EMPLOYEE_NO + "'";
//				} else if (calendar.equals("1")) {
//					sql = "EXEC SP_WEB_FrmBP109_01_LIST3 '" + sDate + "','" + dDate + "','" + EMPLOYEE_NO + "','" + DEPT_CODE + "'";
//				} else if (calendar.equals("0")) {
//					sql = "EXEC SP_WEB_FrmBP109_01_LIST2 '" + sDate + "','" + dDate + "','" + EMPLOYEE_NO + "','" + VIEW_EMPLOYEE_NO + "'";
//				}
				
				sql = "EXEC SP_WEB_FrmBP109_01_LIST2 '" 
						+ sDate + "','" 
						+ dDate + "','" 
						+ EMPLOYEE_NO + "','" 
						+ VIEW_EMPLOYEE_NO + "','" 
						+ calendar + "','" 
						+ VD_CD + "'";
			} else {
				sql = "EXEC SP_WEB_FrmBP109_01_LIST ";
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
