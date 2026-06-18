/***************************************************************************
 * 프로그램명 : 구매자재>기초정보>거래처별 구매단가 등록  
 * 파  일  명 : jvWCO317_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 거래처별 구매단가 등록에서 품목리스트를 조회하는 sp실행
 ***************************************************************************/
package com.CO.WCO310;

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

@WebServlet("/com/CO/WCO310/jvWCO318_01_LIST")
public class jvWCO318_01_LIST extends GenericServlet {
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
			
			String customerCode = request.getParameter("CUSTOMER_CODE");
			String customerName = request.getParameter("CUSTOMER_NAME");
			String BusinessNo = request.getParameter("BUSINESS_NO");
			String DeleteFlag = request.getParameter("DELETE_FLAG");
//			String Page = request.getParameter("page");
//			String Limit = request.getParameter("limit");
			
			String sql = "EXEC SP_WCO318_01_LIST "
					+ "'" + customerCode + "'"
					+ ",'" + customerName + "'"
					+ ",'" + BusinessNo + "'"
					+ ",'" + DeleteFlag + "'";
//					+ ",'" + Page + "'"
//					+ ",'" + Limit + "'";
			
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
