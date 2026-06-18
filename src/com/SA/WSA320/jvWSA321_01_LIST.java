/***************************************************************************
 * 프로그램명 : 영업관리>수주관리>수주진척현황 
 * 파  일  명 : jvWSA321_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.04
 * 수정이력 
 *    1. 2019.04.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주진척현황을 조회하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA320;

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

@WebServlet("/com/SA/WSA320/jvWSA321_01_LIST")
public class jvWSA321_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;
			
			JSONObject jsonObject = new JSONObject();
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

			
			String FACTORY = request.getParameter("FACTORY");
			String ORDER_DATE_FROM = request.getParameter("ORDER_DATE_FROM");
			String ORDER_DATE_TO = request.getParameter("ORDER_DATE_TO");
			String DELIVERY_DATE_FROM = request.getParameter("DELIVERY_DATE_FROM");
			String DELIVERY_DATE_TO = request.getParameter("DELIVERY_DATE_TO");
			String CUSTOEMR_NAME = request.getParameter("CUSTOEMR_NAME");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME");
			String ORDER_CHECK = request.getParameter("ORDER_CHECK");
			String DELIVERY_CHECK = request.getParameter("DELIVERY_CHECK");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE");
			
			String sql = "EXEC SP_WSA321_01_LIST "
					+ "'" + FACTORY + "'"
					+ ",'" + ORDER_DATE_FROM + "'"
					+ ",'" + ORDER_DATE_TO + "'"
					+ ",'" + DELIVERY_DATE_FROM + "'"
					+ ",'" + DELIVERY_DATE_TO + "'"
					+ ",'" + CUSTOEMR_NAME + "'"
					+ ",'" + SEARCH_ITEM_NAME + "'"
					+ ",'" + ORDER_CHECK + "'"
					+ ",'" + DELIVERY_CHECK + "'"
					+ ",'" + OPMAN_CODE + "'";

			System.out.println(sql);

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					//totalCount = rs.getString("totalCount");
				}
				itemList.add(tempJson);
			}
			
			
			jsonObject.put("success", true);
			jsonObject.put("data", itemList);
			
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(jsonObject);
		out.flush();

	}
}
