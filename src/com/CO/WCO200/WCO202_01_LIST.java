package com.CO.WCO200;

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

@WebServlet("/com/CO/WCO200/WCO202_01_LIST")
public class WCO202_01_LIST extends GenericServlet {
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

/*			
			String SYS_ID = request.getParameter("SYS_ID");
			String LANG_CD = request.getParameter("LANG_CD");
			String COMP_CD = request.getParameter("COMP_CD");
			String SEARCH_NAME = request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			String AREA_USER_ID = request.getParameter("AREA_USER_ID");
	
			String sql = "EXEC SP_WCO202_01_LIST "
					+ "'" + SYS_ID + "'"
					+ ",'" + LANG_CD  + "'"
					+ ",'" + COMP_CD  + "'"
					+ ",'" + SEARCH_NAME  + "'"
					+ ",'" + AREA_USER_ID  + "'"
			;
*/
			
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			String DELETE_FLAG = request.getParameter("DELETE_FLAG");
	
			String sql = "EXEC SP_WCO202_01_LIST "
					+ "\r\n" + " @SEARCH_ITEM_NAME = '" + SEARCH_ITEM_NAME  + "'"
					+ "\r\n" + ", @DELETE_FLAG = '" + DELETE_FLAG  + "'"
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
