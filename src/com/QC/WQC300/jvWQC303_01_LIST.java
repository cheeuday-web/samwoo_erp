/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사현황
 * 파  일  명 : jvWQC322_01_LIST.java
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수입검사현황 grid_01 LIST
 ***************************************************************************/
package com.QC.WQC300;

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

@WebServlet("/com/QC/WQC300/jvWQC303_01_LIST")
public class jvWQC303_01_LIST extends GenericServlet {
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
			
			String sql = "EXEC SP_WQC303_01_LIST "
					+ "@FACTORY_CODE = '" 			+    request.getParameter("FACTORY_CODE").trim().replace("'", "''")				+	"'"
					+ ",@INSPECT_DATE_FROM = '" 	+ 	 request.getParameter("INSPECT_DATE_FROM").trim().replace("'", "''")		+	"'"
					+ ",@INSPECT_DATE_TO = '" 		+ 	 request.getParameter("INSPECT_DATE_TO").trim().replace("'", "''")			+	"'"
					+ ",@FAKEINPUT_DATE_FROM = '" 	+ 	 request.getParameter("FAKEINPUT_DATE_FROM").trim().replace("'", "''")		+	"'"
					+ ",@FAKEINPUT_DATE_TO = '" 	+ 	 request.getParameter("FAKEINPUT_DATE_TO").trim().replace("'", "''")		+	"'"
					+ ",@SEARCH_ITEM = '" 			+ 	 request.getParameter("SEARCH_ITEM").trim().replace("'", "''")				+	"'"
					+ ",@PURCHASEORDERNO = '" 		+ 	 request.getParameter("PURCHASEORDERNO").trim().replace("'", "''")			+	"'"
					+ ",@ORDER_NO = '" 				+ 	 request.getParameter("ORDER_NO").trim().replace("'", "''")					+	"'"
					+ ",@FAKEORDERNO = '" 			+ 	 request.getParameter("FAKEORDERNO").trim().replace("'", "''")				+	"'"
					+ ",@PLANT_CODE = '" 			+ 	 request.getParameter("PLANT_CODE").trim().replace("'", "''")				+	"'"
					+ ",@WAREHOUSE_OUT = '"			+ 	 request.getParameter("WAREHOUSE_OUT").trim().replace("'", "''")			+	"'"
					+ ",@ERROR_EXE = '" 			+ 	 request.getParameter("ERROR_EXE").trim().replace("'", "''")				+	"'"
					+ ",@SEARCH_CUST_CODE = '" 		+ 	 request.getParameter("SEARCH_CUST_CODE").trim().replace("'", "''")			+	"'"
					+ ",@SEARCH_ITEM_CODE = '" 		+ 	 request.getParameter("SEARCH_ITEM_CODE").trim().replace("'", "''")			+	"'"
					+ ",@TORDERNO = '" 				+ 	 request.getParameter("TORDERNO").trim().replace("'", "''")					+	"'";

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
