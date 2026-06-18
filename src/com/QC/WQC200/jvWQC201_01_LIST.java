/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사현황
 * 파  일  명 : jvWQC201_01_LIST.java
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 제품검사현황
 ***************************************************************************/
package com.QC.WQC200;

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

@WebServlet("/com/QC/WQC200/jvWQC201_01_LIST")
public class jvWQC201_01_LIST extends GenericServlet {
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
			
			String STATUS_GBN2 = "";
			if (request.getParameter("STATUS_GBN2") != null) {
				STATUS_GBN2 = request.getParameter("STATUS_GBN2").trim().replace("'", "''");
			}
			
				
			String sql = "EXEC SP_WQC201_01_LIST "
			 + "@FACTORY_CODE = '" 			+    request.getParameter("FACTORY_CODE")										+	"'"
			 + ",@INSPECT_DATE_FROM = '" 	+ 	 request.getParameter("INSPECT_DATE_FROM").trim().replace("'", "''")		+	"'"
			 + ",@INSPECT_DATE_TO = '" 		+ 	 request.getParameter("INSPECT_DATE_TO").trim().replace("'", "''")			+	"'"
			 + ",@DELIVERY_DATE_FROM = '" 	+ 	 request.getParameter("DELIVERY_DATE_FROM").trim().replace("'", "''")		+	"'"
			 + ",@DELIVERY_DATE_TO = '" 	+ 	 request.getParameter("DELIVERY_DATE_TO").trim().replace("'", "''")			+	"'"
			 + ",@SEARCH_ITEM_NAME = '" 	+ 	 request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''")			+	"'"
			 + ",@SEARCH_ITEM_SPEC = '" 	+ 	 request.getParameter("SEARCH_ITEM_SPEC").trim().replace("'", "''")			+	"'"
			 + ",@SEARCH_ORDER_NO = '" 		+ 	 request.getParameter("SEARCH_ORDER_NO").trim().replace("'", "''")			+	"'"
			 + ",@PLANT_CODE = '" 			+ 	 request.getParameter("PLANT_CODE").trim().replace("'", "''")				+	"'"
			 + ",@STATE_GBN = '" 			+ 	 request.getParameter("STATE_GBN").trim().replace("'", "''")				+	"'"
			 + ",@SEARCH_CUSTOMER_CODE = '"	+ 	 request.getParameter("SEARCH_CUSTOMER_CODE").trim().replace("'", "''")		+	"'"
			 + ",@SEARCH_ITEM_CODE = '" 	+ 	 request.getParameter("SEARCH_ITEM_CODE").trim().replace("'", "''")			+	"'"
			 + ",@STATUS_GBN2 = '" 			+ 	 STATUS_GBN2																+	"'"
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
