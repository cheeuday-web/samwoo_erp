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

@WebServlet("/com/PR/WPR110/jvWPR116_01_LIST")
public class jvWPR116_01_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WPR116_01_LIST "
					+ "@SEARCH_YEAR = '" 			+ 	 request.getParameter("SEARCH_YEAR").trim().replace("'", "''")			+	"'"
					+ ",@SEARCH_ITEM = '" 			+ 	 request.getParameter("SEARCH_ITEM").trim().replace("'", "''")			+	"'"
					+ ",@SEARCH_MANUFACTORY = '" 	+ 	 request.getParameter("SEARCH_MANUFACTORY").trim().replace("'", "''")	+	"'"
					+ ",@SEARCH_PARTNO = '" 		+ 	 request.getParameter("SEARCH_PARTNO").trim().replace("'", "''")		+	"'"
					+ ",@PLANT_CODE = '" 			+ 	 request.getParameter("PLANT_CODE").trim().replace("'", "''")			+	"'"
					+ ",@MATERIAL_FLAG = '" 		+ 	 request.getParameter("MATERIAL_FLAG").trim().replace("'", "''")		+	"'"
					+ ",@SEARCH_MATCODE = '" 		+ 	 request.getParameter("SEARCH_MATCODE").trim().replace("'", "''")		+	"'"
					+ ",@GUBUN = '" 				+ 	 request.getParameter("GUBUN").trim().replace("'", "''")				+	"'"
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
