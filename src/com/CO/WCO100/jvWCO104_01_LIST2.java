package com.CO.WCO100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO100/jvWCO104_01_LIST2")
public class jvWCO104_01_LIST2 extends HttpServlet {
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

			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null) {
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			}
			String RACK_ID = "";
			if (request.getParameter("RACK_ID") != null) {
				RACK_ID = request.getParameter("RACK_ID").trim().replace("'", "''");
			}
			String MATERIAL_QUALITY = "";
			if (request.getParameter("MATERIAL_QUALITY") != null) {
				MATERIAL_QUALITY = request.getParameter("MATERIAL_QUALITY").trim().replace("'", "''");
			}
			String WL_NAME = "";
			if (request.getParameter("WL_NAME") != null) {
				WL_NAME = request.getParameter("WL_NAME").trim().replace("'", "''");
			}
			
			
			String sql = "EXEC SP_WCO104_01_LIST2 "
					+ "'" + WAREHOUSE_CODE + "'"
					+ ",'" + RACK_ID + "'"
					+ ",'" + MATERIAL_QUALITY + "'"
					+ ",'" + WL_NAME + "'"
					;

			log.info(sql);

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
