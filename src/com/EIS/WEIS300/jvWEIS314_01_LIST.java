package com.EIS.WEIS300;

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

@WebServlet("/com/EIS/WEIS300/jvWEIS314_01_LIST")
public class jvWEIS314_01_LIST extends GenericServlet {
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
			String FACTORY_CODE= request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String CUST_CNT = request.getParameter("CUST_CNT").trim().replace("'", "''");
			String G_YEAR = request.getParameter("G_YEAR").trim().replace("'", "''");
			String SESS_GBN = request.getParameter("SESS_GBN").trim().replace("'", "''");
			String SESS1 = request.getParameter("SESS1").trim().replace("'", "''");
			String SESS2 = request.getParameter("SESS2").trim().replace("'", "''");
			String UNIT_GBN = request.getParameter("UNIT_GBN").trim().replace("'", "''");
			
			String sql = "EXEC SP_WEIS314_01_LIST "
					
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + G_YEAR + "'"
					+ ",'" + SESS_GBN + "'"
					+ ",'" + SESS1 + "'"
					+ ",'" + SESS2 + "'"
					+ ",'" + UNIT_GBN + "'"
					+ ",'" + CUST_CNT + "'";
			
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
				String[] splitStr = rs.getString("PROD_QTY").split(",");
				for(int i=0; i<splitStr.length; i++){
					itemList2.add(splitStr[i]);
				}
				tempJson.put("PROD_LIST", itemList2);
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
