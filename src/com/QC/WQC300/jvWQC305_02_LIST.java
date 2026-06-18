package com.QC.WQC300;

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

@WebServlet("/com/QC/WQC300/jvWQC305_02_LIST")
public class jvWQC305_02_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WQC305_02_LIST "
					+ "@SEARCH_YEAR = '" 		+ 	 request.getParameter("SEARCH_YEAR").trim().replace("'", "''")		+	"'"
					+ ",@SEARCH_ITEM = '" 		+ 	 request.getParameter("SEARCH_ITEM").trim().replace("'", "''")		+	"'"
					+ ",@PLANT_CODE = '" 		+ 	 request.getParameter("PLANT_CODE").trim().replace("'", "''")		+	"'"
					+ ",@WAREHOUSE = '" 		+ 	 request.getParameter("WAREHOUSE").trim().replace("'", "''")		+	"'"
					+ ",@SEARCH_CUSTOMER = '" 	+ 	 request.getParameter("SEARCH_CUSTOMER").trim().replace("'", "''")	+	"'"
					+ ",@SEARCH_MATCODE = '" 	+ 	 request.getParameter("SEARCH_MATCODE").trim().replace("'", "''")	+	"'"
					+ ",@SEARCH_TORDERNO = '" 	+ 	 request.getParameter("SEARCH_TORDERNO").trim().replace("'", "''")	+	"'"
					+ ",@GUBUN1 = '" 			+ 	 request.getParameter("GUBUN1").trim().replace("'", "''")			+	"'"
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
