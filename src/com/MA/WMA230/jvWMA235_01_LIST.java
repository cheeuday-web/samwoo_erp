/***************************************************************************
 * 프로그램명 : 구매자재>발주관리>월별 발주집계
 * 파  일  명 : jvWMA235_01_LIST.java
 * 작  성  자 : 안재홍
 * 작  성  일 : 2019.12.16
 * 수정이력
 *    1. 2019.12.16
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 월별 발주집계 - 거래처별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
package com.MA.WMA230;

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

@WebServlet("/com/MA/WMA230/jvWMA235_01_LIST")
public class jvWMA235_01_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WMA235_01_LIST "
					+ "\r\n" +  "'"  +  request.getParameter("FACTORY_CODE")	+	"'"
					+ "\r\n" + ",'" + 	 SEARCH_YEAR	+	"'"
					+ "\r\n" + ",'" + 	 request.getParameter("UNIT").toString().trim().replace("'", "''") 	+	"'"
					+ "\r\n" + ",'" + 	 (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 	+	"'"
					+ "\r\n" + ",'" + 	 (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 	+	"'"
					+ "\r\n" + ",'" + 	 (String)request.getParameter("MATERIAL_FLAG").toString().trim().replace("'", "''") 	+	"'"
					+ "\r\n" + ",'" + 	 (String)request.getParameter("OUT_WAREHOUSE").toString().trim().replace("'", "''") 	+	"'"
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
