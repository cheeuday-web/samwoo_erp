/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>월별 매입집계
 * 파  일  명 : jvWMA381_03_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.21
 * 수정이력 
 *    1. 2023.11.21
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 월별 매입집계 - 거래처/품목별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
package com.MA.WMA380;

import java.sql.*;
import java.util.Iterator;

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

@WebServlet("/com/MA/WMA380/jvWMA381_03_LIST")
public class jvWMA381_03_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password"));	// DBMS �궗�슜�옄 �븫�샇
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
				
			String SEARCH_YEAR = "";
			if (request.getParameter("SEARCH_YEAR") != null) {
				SEARCH_YEAR = request.getParameter("SEARCH_YEAR");
			}
			
			String CUSTOMER = "";
			if (request.getParameter("CUSTOMER") != null) {
				CUSTOMER = request.getParameter("CUSTOMER");
			}
				
			String sql = "EXEC SP_WMA381_03_LIST "
						 +  "'"  +  request.getParameter("FACTORY_CODE")	+	"'"
						 + ",'" + 	 SEARCH_YEAR	+	"'"
						 + ",'" + 	 request.getParameter("UNIT")	+	"'"
			 			+ ",'" + 	 request.getParameter("OPMAN_CODE")	+	"'"
						+ ",'" + 	 request.getParameter("PLANT_CODE")	+	"'"
						+ ",'" + 	 request.getParameter("MATERIAL_FLAG")	+	"'"
						+ ",'" + 	 request.getParameter("IN_WAREHOUSE")	+	"'"			 			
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
