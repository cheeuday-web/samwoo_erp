/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>매입집계현황
 * 파  일  명 : jvWMA362_01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.16
 * 수정이력 
 *    1. 2019.05.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 매입집계현황 - 거래처별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
package com.MA.WMA360;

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

@WebServlet("/com/MA/WMA360/jvWMA362_01_LIST")
public class jvWMA362_01_LIST extends GenericServlet {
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
				

			String sql = "EXEC SP_WMA362_01_LIST "
					+ "\r\n" + " '" + request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("ACCOUNT_DATE_FR").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("ACCOUNT_DATE_TO").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("ORDER_NO").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("INPUT_NO").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("INPUT_VC_NO").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("PLANT_CODE").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("CUSTOMER_CODE").trim().replace("'", "''")	+	"'"
					+ "\r\n" + " ,'" + request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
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
