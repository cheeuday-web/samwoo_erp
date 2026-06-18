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

@WebServlet("/com/CO/WCO200/WCO201_01_LIST")
public class WCO201_01_LIST extends GenericServlet {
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
			String SYS_ID = request.getParameter("SYS_ID").trim().replace("'", "''");
			String COMP_CD = request.getParameter("COMP_CD").trim().replace("'", "''");
			String LANG_CD = request.getParameter("LANG_CD").trim().replace("'", "''");
			String VD_CD = request.getParameter("VD_CD").trim().replace("'", "''");
			String MY_PARTNER = request.getParameter("MY_PARTNER").trim().replace("'", "''");
			
	
			String sql = "EXEC SP_WCO201_01_LIST "
					+ "'" + SYS_ID + "'"
					+ ",'" + COMP_CD + "'"
					+ ",'" + LANG_CD + "'"
					+ ",'" + VD_CD + "'"
					+ ",'" + MY_PARTNER  + "'";
*/
			String GBN = request.getParameter("GBN").trim().replace("'", "''");
			
			String sql = "EXEC SP_WCO201_01_LIST "
					+ "'" + GBN + "'"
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
