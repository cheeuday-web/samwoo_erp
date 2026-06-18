/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 등록  
 * 파  일  명 : jvWCO315_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.08
 * 수정이력 
 *    1. 2018.11.08
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 구매단가 등록에서 품목리스트를 조회하는 sp실행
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

@WebServlet("/com/CO/WCO310/jvWCO315_01_LIST")
public class jvWCO315_01_LIST extends GenericServlet {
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

			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");
			String CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().replace("'", "''");
			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String REG_FLAG = request.getParameter("REG_FLAG").trim().replace("'", "''");
			
			String sql = "EXEC SP_WCO315_01_LIST "
					+ "\r\n" + "'" + MATERIAL_CODE + "'"
					+ "\r\n" + ",'" + MATERIAL_NAME + "'"
					+ "\r\n" + ",'" + MATERIAL_SPEC + "'"
					+ "\r\n" + ",'" + CUSTOMER_NAME + "'"
					+ "\r\n" + ",'" + MATERIAL_FLAG + "'"
					+ "\r\n" + ",'" + REG_FLAG + "'";
			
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
