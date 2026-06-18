package com.PR.WPR110;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.sql.DataSource;

@WebServlet("/com/PR/WPR110/jvWPR118_02_LIST")
public class jvWPR118_02_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WPR118_02_LIST "
					+ "@FACTORY_CODE = '" 			+ 	 request.getParameter("FACTORY_CODE").trim().replace("'", "''")			+	"'"
					+ ",@SEARCH_YM	 = '" 			+ 	 request.getParameter("SEARCH_YM").trim().replace("'", "''")			+	"'"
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
