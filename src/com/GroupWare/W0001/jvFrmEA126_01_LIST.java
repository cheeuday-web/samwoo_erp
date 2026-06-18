package com.GroupWare.W0001;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/GroupWare/W0001/jvFrmEA126_01_LIST")
public class jvFrmEA126_01_LIST extends HttpServlet {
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
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String USER_ID = request.getParameter("USER_ID").trim().replace("'", "''");		
			String REGMANNAME = request.getParameter("REGMANNAME").trim().replace("'", "''");
			String EA_TITLE = request.getParameter("EA_TITLE").trim().replace("'", "''");
			String EA_EXE_ID = request.getParameter("EA_EXE_ID").trim().replace("'", "''");
			String DATE1 = request.getParameter("DATE1").trim().replace("'", "''");
			String DATE2 = request.getParameter("DATE2").trim().replace("'", "''");
			String DATE3 = request.getParameter("DATE3").trim().replace("'", "''");
			String DATE4 = request.getParameter("DATE4").trim().replace("'", "''");
	
			String sql = "EXEC SP_WEB_FrmEA126_01_LIST '" + USER_ID + "'"
					+ ",'" + REGMANNAME  + "'"
					+ ",'" + EA_TITLE  + "'"
					+ ",'" + EA_EXE_ID  + "'"
					+ ",'" + DATE1  + "'"
					+ ",'" + DATE2  + "'"
					+ ",'" + DATE3  + "'"
					+ ",'" + DATE4  + "'";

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
