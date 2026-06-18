/***************************************************************************
 * 프로그램명 : 인사관라>근태관리>월별근태집계 
 * 파  일  명 : jvWHR328_01_LIST.java
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.02.11
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별근태집계를 조회하는 SP 실행
 ***************************************************************************/

package com.HR.WHR300;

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

@WebServlet("/com/HR/WHR300/jvWHR328_01_LIST")
public class jvWHR328_01_LIST extends GenericServlet {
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

			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String PAY_TYPE_CODE = request.getParameter("PAY_TYPE_CODE");
			String JI_GROUP_CODE = request.getParameter("JI_GROUP_CODE");
			String SALARY_MONTH = request.getParameter("SALARY_MONTH");
			String SEARCH_NAME = request.getParameter("SEARCH_NAME");
			String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");

			String sql = "EXEC SP_WHR328_01_LIST '" + FACTORY_CODE + "','" + PAY_TYPE_CODE + "','" + JI_GROUP_CODE + "','" + SALARY_MONTH + "','"  + SEARCH_NAME + "',"
					+ "'"+EMPLOYEE_NO+"'";

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			System.out.println(sql);
			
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
