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

@WebServlet("/com/HR/WHR300/jvWHR314_01_LIST")
public class jvWHR314_01_LIST extends GenericServlet {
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
			String DUYMD = request.getParameter("DUYMD");
			String JIGROUP = request.getParameter("JIGROUP");
			String PAYTYPE = request.getParameter("PAYTYPE");
			String WG_CODE = request.getParameter("WG_CODE");
			String DEPTNM = request.getParameter("DEPTNM");
			String EMPLOYEENM = request.getParameter("EMPLOYEENM");
			String DEF_WG_ATTEND_GBN = request.getParameter("DEF_WG_ATTEND_GBN");
	
			String sql = "EXEC SP_WHR314_01_LIST "
						+ "\r\n" + "'" + FACTORY_CODE + "'"
						+ "\r\n" + ",'" + DUYMD + "'"
						+ "\r\n" + ",'" + JIGROUP + "'"
						+ "\r\n" + ",'" + PAYTYPE + "'"
						+ "\r\n" + ",'" + WG_CODE + "'"
						+ "\r\n" + ",'" + DEPTNM + "'"
						+ "\r\n" + ",'" + EMPLOYEENM + "'"
						+ "\r\n" + ",'" + DEF_WG_ATTEND_GBN + "'"; 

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
