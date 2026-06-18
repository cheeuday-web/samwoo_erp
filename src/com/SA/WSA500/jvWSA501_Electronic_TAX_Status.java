/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : jvWSA501_Electronic_TAX_Status.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.08.01
 * 수정이력 
 *    1. 2019.08.01
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 전자세금계산서 상태를 확인하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA500;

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

@WebServlet("/com/SA/WSA500/jvWSA501_Electronic_TAX_Status")
public class jvWSA501_Electronic_TAX_Status extends GenericServlet {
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

			
			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String TAXBILL_NO = request.getParameter("TAXBILL_NO");
//			String SalesDate_From = request.getParameter("SalesDate_From");
//			String SalesDate_To = request.getParameter("SalesDate_To");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE");
			
			String sql = "EXEC SP_WSA501_Electronic_TAX_Status "
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + TAXBILL_NO + "'"
//					+ ",'" + SalesDate_From + "'"
//					+ ",'" + SalesDate_To + "'"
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
