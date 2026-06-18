package com.CO.WCO300;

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

@WebServlet("/com/CO/WCO300/jvWCO302_01_LIST")
public class jvWCO302_01_LIST extends GenericServlet {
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

			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");
			String ITEM_KIND1 = request.getParameter("ITEM_KIND1").trim().replace("'", "''");
			String ITEM_KIND2 = request.getParameter("ITEM_KIND2").trim().replace("'", "''");
			String ITEM_KIND3 = request.getParameter("ITEM_KIND3").trim().replace("'", "''");
			String USE_FLAG = request.getParameter("USE_FLAG").trim().replace("'", "''");
			
			String PROD_DEPT = "";
			if (request.getParameter("PROD_DEPT") != null) {
				PROD_DEPT = request.getParameter("PROD_DEPT").trim().replace("'", "''");
			}
			
			String SEARCH_GUBUN = "";
			if (request.getParameter("SEARCH_GUBUN") != null) {
				SEARCH_GUBUN = request.getParameter("SEARCH_GUBUN").trim().replace("'", "''");
			}
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			}
			
			String SEARCH_NAME = "";
			if (request.getParameter("SEARCH_NAME") != null) {
				SEARCH_NAME = request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			}
	
			String sql = "EXEC SP_WCO302_01_LIST "
					+ "'" + MATERIAL_FLAG + "'"
					+ ",'" + ITEM_KIND1 + "'"
					+ ",'" + ITEM_KIND2 + "'"
					+ ",'" + ITEM_KIND3 + "'"
					+ ",'" + MATERIAL_CODE + "'"
					+ ",'" + MATERIAL_NAME + "'"
					+ ",'" + MATERIAL_SPEC + "'"
					+ ",'" + PROD_DEPT + "'"
					+ ",'" + USE_FLAG + "'"
					+ ",'" + SEARCH_GUBUN + "'"
					+ ",'" + PLANT_CODE + "'"
					+ ",'" + SEARCH_NAME + "'"; 
			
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
