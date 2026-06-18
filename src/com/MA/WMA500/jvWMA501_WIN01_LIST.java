package com.MA.WMA500;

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

@WebServlet("/com/MA/WMA500/jvWMA501_WIN01_LIST")
public class jvWMA501_WIN01_LIST extends GenericServlet {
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
			
			
			String FACTORY_CODE = "";
//			System.out.println("========================================");
//			System.out.println(request.getParameter("FACTORY_CODE").trim().replace("'", "''"));
			
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			} 
			
			String MATERIAL_CODE = "";
			if (request.getParameter("MATERIAL_CODE") != null) {
				MATERIAL_CODE = request.getParameter("MATERIAL_CODE");
			} 
			String MATERIAL_NAME = "";
			if (request.getParameter("MATERIAL_NAME") != null) {
				MATERIAL_NAME = request.getParameter("MATERIAL_NAME");
			} 
			String MATERIAL_SPEC = "";
			if (request.getParameter("MATERIAL_SPEC") != null) {
				MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC");
			} 
			String REQ_DEPT_NAME = "";
			if (request.getParameter("REQ_DEPT_NAME") != null) {
				REQ_DEPT_NAME = request.getParameter("REQ_DEPT_NAME");
			} 
			String REQ_BASE_NAME = "";
			if (request.getParameter("REQ_BASE_NAME") != null) {
				REQ_BASE_NAME = request.getParameter("REQ_BASE_NAME");
			} 
			String REG_DATE_FR = "";
			if (request.getParameter("REG_DATE_FR") != null) {
				REG_DATE_FR = request.getParameter("REG_DATE_FR");
			} 
			
			String REG_DATE_TO = "";
			if (request.getParameter("REG_DATE_TO") != null) {
				REG_DATE_TO = request.getParameter("REG_DATE_TO");
			} 
			String OUTPUT_REQ_NO = "";
			if (request.getParameter("OUTPUT_REQ_NO") != null) {
				OUTPUT_REQ_NO = request.getParameter("OUTPUT_REQ_NO");
			}
			String WAREHOUSE_NMAE = "";
			if (request.getParameter("WAREHOUSE_NMAE") != null) {
				WAREHOUSE_NMAE = request.getParameter("WAREHOUSE_NMAE");
			} 
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			} 
			

			
			String sql = "EXEC SP_WMA501_WIN01_LIST " 
					+ "\r\n"+ " '" + FACTORY_CODE + "'" 
					+ "\r\n"+ ", '" + MATERIAL_CODE + "'" 
					+ "\r\n"+ ", '" + MATERIAL_NAME + "'" 
					+ "\r\n"+ ", '" + MATERIAL_SPEC + "'" 
					+ "\r\n"+ ", '" + REQ_DEPT_NAME + "'" 
					+ "\r\n"+ ", '" + REQ_BASE_NAME + "'"
					+ "\r\n"+ ", '" + REG_DATE_FR + "'"
					+ "\r\n"+ ", '" + REG_DATE_TO + "'"
					+ "\r\n"+ ", '" + OUTPUT_REQ_NO + "'"
					+ "\r\n"+ ", '" + WAREHOUSE_NMAE + "'"
					+ "\r\n"+ ", '" + PLANT_CODE + "'"
					;
			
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
