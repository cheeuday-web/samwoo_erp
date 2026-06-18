/***************************************************************************
 * 프로그램명 : 구매자재 > 수불관리 > 기초수불등록
 * 파  일  명 : jvWMA636_01_LIST
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.16
 * 수정이력 
 *    1. 2020.03.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 기초수불등록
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

@WebServlet("/com/MA/WMA600/jvWMA636_01_LIST")
public class jvWMA636_01_LIST extends GenericServlet {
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

			String SEARCH_YEAR = "";
			if (request.getParameter("SEARCH_YEAR") != null) {
				SEARCH_YEAR = request.getParameter("SEARCH_YEAR");
			}
			
			String FACTORY_CODE = "";
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			}
			
			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null) {
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE");
			}
			
			String MATERIAL_FLAG = "";
			if (request.getParameter("MATERIAL_FLAG") != null) {
				MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG");
			}
			
			String SEARCH_MATERIAL = "";
			if (request.getParameter("SEARCH_MATERIAL") != null) {
				SEARCH_MATERIAL = request.getParameter("SEARCH_MATERIAL");
			}
			
			String VIEW_FLAG = "0";
			if (request.getParameter("VIEW_FLAG") != null) {
//				VIEW_FLAG = ((Boolean.valueOf(request.getParameter("VIEW_FLAG"))) ? "1" : "0");
				VIEW_FLAG = request.getParameter("VIEW_FLAG");
				if (VIEW_FLAG.equals("")) {
					VIEW_FLAG = "0";
				}
			}
	
			String sql = "EXEC SP_WMA636_01_LIST "
					+ "'" + 	SEARCH_YEAR 	+ "'"
					+ ",'" + 	FACTORY_CODE	+ "'"
					+ ",'" + 	WAREHOUSE_CODE 	+ "'"
					+ ",'" + 	MATERIAL_FLAG	+ "'"
					+ ",'" + 	SEARCH_MATERIAL + "'"
					+ ",'" + 	VIEW_FLAG		+ "'";
					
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
