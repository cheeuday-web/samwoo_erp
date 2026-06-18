/***************************************************************************
 * 프로그램명 : 구매자재 > 재고관리 > LOT별 초기 재고등록 Lot No 도움화면
 * 파  일  명 : jvWMA635_WIN02_LIST
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.05
 * 수정이력 
 *    1. 2020.03.05
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : LOT별 초기 재고등록  Lot No 도움화면
 ***************************************************************************/
package com.MA.WMA600;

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

@WebServlet("/com/MA/WMA600/jvWMA635_WIN02_LIST")
public class jvWMA635_WIN02_LIST extends GenericServlet {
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
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			}
			
			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null) {
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE");
			}
			
			String MATERIAL_CODE = "";
			if (request.getParameter("MATERIAL_CODE") != null) {
				MATERIAL_CODE = request.getParameter("MATERIAL_CODE");
			}
			
			String LOCATION_CODE = "";
			if (request.getParameter("LOCATION_CODE") != null) {
				LOCATION_CODE = request.getParameter("LOCATION_CODE");
			}
			
			String SEARCH = "";
			if (request.getParameter("SEARCH") != null) {
				SEARCH = request.getParameter("SEARCH");
			}
	
			String sql = "EXEC SP_WMA635_WIN02_LIST "
					+ "'" + 	FACTORY_CODE 	+ "'"
					+ ",'" + 	WAREHOUSE_CODE 	+ "'"
					+ ",'" + 	MATERIAL_CODE	+ "'"
					+ ",'" + 	LOCATION_CODE	+ "'"
					+ ",'" + 	SEARCH			+ "'";
					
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
