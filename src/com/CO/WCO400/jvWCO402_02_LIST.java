package com.CO.WCO400;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/CO/WCO400/jvWCO402_02_LIST")
public class jvWCO402_02_LIST extends GenericServlet {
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

			String ORG_CD = request.getParameter("ORG_CD").toString().replace("'", "''");
			String TO_DATE = request.getParameter("TO_DATE").toString().replace("'", "''");
			String FROM_DATE = request.getParameter("FROM_DATE").toString().replace("'", "''");
			String VD_NM = request.getParameter("VD_NM").toString().replace("'", "''");

			String sql = "EXEC SP_WCO402_02_LIST "
					+ "\r\n" + "@ORG_CD = '" 			+ ORG_CD + "'"
					+ "\r\n" + ",@TO_DATE = '" 			+ TO_DATE + "'"
					+ "\r\n" + ",@FROM_DATE = '" 		+ FROM_DATE + "'"
					+ "\r\n" + ",@VD_NM = '" 			+ VD_NM + "'"
					;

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
				
				JSONArray itemList2 = new JSONArray();
				String[] splitStr = rs.getString("PIE_QTY").split(",");
				for(int i=0; i<splitStr.length; i++){
					itemList2.add(Integer.parseInt(splitStr[i]));
				}
				tempJson.put("PIE_VALUES", itemList2);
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
