/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 수주 집계
 * 파  일  명 : jvWSA323_01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.30
 * 수정이력 
 *    1. 2019.04.30
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 월/분기별 수주 집계 - 거래처별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
package com.SA.WSA320;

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

@WebServlet("/com/SA/WSA320/jvWSA323_01_LIST")
public class jvWSA323_01_LIST extends GenericServlet {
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
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			
			String SEARCH_NAME = "";
			if (request.getParameter("SEARCH_NAME") != null) {
				SEARCH_NAME = request.getParameter("SEARCH_NAME");
			}
			
			String SEARCH_YEAR = "";
			if (request.getParameter("SEARCH_YEAR") != null) {
				SEARCH_YEAR = request.getParameter("SEARCH_YEAR");
			}
		
			String UNIT = "";
			if (request.getParameter("UNIT") != null) {
				UNIT = request.getParameter("UNIT");
			}
			
		
			String ORDER_GBN = "";
			if (request.getParameter("ORDER_GBN") != null) {
				ORDER_GBN = request.getParameter("ORDER_GBN");
			}
			String DATE = "";
			if (request.getParameter("DATE") != null) {
				DATE = request.getParameter("DATE");
			}
				
			String sql = "EXEC SP_WSA323_01_LIST "
						 + "'"  + 	 FACTORY_CODE	+	"'"
						 + ",'"  + 	 PLANT_CODE		+	"'"
						 + ",'" + 	 SEARCH_YEAR	+	"'"
						 + ",'" + 	 UNIT			+	"'"
						 + ",'" + 	 ORDER_GBN		+	"'"
						 + ",'" + 	 DATE			+	"'"
						 + ",'" + 	 SEARCH_NAME			+	"'"
			 			+  ",'" + 	 request.getParameter("OPMAN_CODE")	+	"'";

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
