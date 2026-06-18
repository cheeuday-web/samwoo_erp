/***************************************************************************
 * 프로그램명 : 영업관리>출고관리>택배배송등록
 * 파  일  명 : jvWSA403_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.19
 * 수정이력 
 *    1. 2019.02.19
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 택배배송등록을 조회하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA400;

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

@WebServlet("/com/SA/WSA400/jvWSA403_01_LIST")
public class jvWSA403_01_LIST extends GenericServlet {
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
			String DeliveryDate = request.getParameter("DeliveryDate");
			String DELIVERY_WAY = request.getParameter("DELIVERY_WAY");
			String REG_GBN = request.getParameter("REG_GBN");
			String ORDER_CUSTOMER = request.getParameter("ORDER_CUSTOMER");
			String DELIVERY_CUSTOMER = request.getParameter("DELIVERY_CUSTOMER");
			String SearchItem = request.getParameter("SearchItem");
			
			String sql = "EXEC SP_WSA403_01_LIST "
					+ "'" + FACTORY + "'"
					+ ",'" + DeliveryDate + "'"
					+ ",'" + DELIVERY_WAY + "'"
					+ ",'" + REG_GBN + "'"
					+ ",'" + DELIVERY_CUSTOMER + "'"
					+ ",'" + ORDER_CUSTOMER + "'"
					+ ",'" + SearchItem + "'";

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
