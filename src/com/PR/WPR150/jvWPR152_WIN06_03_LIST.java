/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 설치장소 도움화면
 * 파  일  명 : jvWPR152_WIN06_03_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 설치장소 도움화면을 보여주는 SP 실행
 ***************************************************************************/
package com.PR.WPR150;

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

@WebServlet("/com/PR/WPR150/jvWPR152_WIN06_03_LIST")
public class jvWPR152_WIN06_03_LIST extends GenericServlet {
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
			
			String SETUP_PLACE_KIND1 = "";
			if (request.getParameter("SETUP_PLACE_KIND1") != null) {
				SETUP_PLACE_KIND1 = request.getParameter("SETUP_PLACE_KIND1");
			}
			
			String SETUP_PLACE_KIND2 = "";
			if (request.getParameter("SETUP_PLACE_KIND2") != null) {
				SETUP_PLACE_KIND2 = request.getParameter("SETUP_PLACE_KIND2");
			}
			
			String sql = "EXEC SP_WPR152_WIN06_03_LIST "
						+ "'" + 	SETUP_PLACE_KIND1	+ "'"
						+ ",'" +	SETUP_PLACE_KIND2	+ "'";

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
