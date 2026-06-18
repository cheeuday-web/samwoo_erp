/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : jvWSA501_WIN01_GET_KEY_TAT201.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.18
 * 수정이력 
 *    1. 2019.03.18
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행에서 전표처리번호를 가져오는 SP 실행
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

@WebServlet("/com/SA/WSA500/jvWSA501_WIN01_GET_KEY_TAT201")
public class jvWSA501_WIN01_GET_KEY_TAT201 extends GenericServlet {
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
			String SLIP_DATE = request.getParameter("SLIP_DATE");
			
	
			String sql = "EXEC SP_WSA501_WIN01_GET_KEY_TAT201 "
					+ "'" + FACTORY_CODE + "'"
					+ ", '" + SLIP_DATE + "'"					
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
