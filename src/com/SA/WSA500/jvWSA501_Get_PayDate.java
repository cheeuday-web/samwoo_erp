/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : jvWSA501_Electronic_TAX.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.07.04
 * 수정이력 
 *    1. 2019.07.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 전자세금계산서를 발행하는 SP를 실행하는 서블릿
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

@WebServlet("/com/SA/WSA500/jvWSA501_Get_PayDate")
public class jvWSA501_Get_PayDate extends GenericServlet {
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
			String CUSTOMER_CODE = request.getParameter("CUSTOMER_CODE");
			String ISSUE_DATE = request.getParameter("ISSUE_DATE").replace("-","");

			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_PAYDATE01 "
					+ " @FACTORY_CODE 	=	'" + FACTORY_CODE + "'"
					+ ",@CUSTOMER_CODE 	=	'" + CUSTOMER_CODE + "'"
					+ ",@ISSUE_DATE		=	'" + ISSUE_DATE + "'"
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
