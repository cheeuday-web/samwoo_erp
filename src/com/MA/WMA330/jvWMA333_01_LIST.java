/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>발주대비 입고현황
 * 파  일  명 : jvWMA333_01_LIST
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2019.12.16
 *       - 수정자   :
 *       - 수정내역 : 

 * 설      명 : 월별 입고집계 조회SP
 ***************************************************************************/
package com.MA.WMA330;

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

@WebServlet("/com/MA/WMA330/jvWMA333_01_LIST")
public class jvWMA333_01_LIST extends GenericServlet {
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
			String INPU_DATE_FR = request.getParameter("INPU_DATE_FR").trim().replace("'", "''");
			String INPUT_DATE_TO = request.getParameter("INPUT_DATE_TO").trim().replace("'", "''");
			//String INPUT_FR = request.getParameter("INPUT_FR").trim().replace("'", "''");
			//String INPUT_TO = request.getParameter("INPUT_TO").trim().replace("'", "''");
			String CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			String OutputNo = request.getParameter("OutputNo").trim().replace("'", "''");
			String InputNo = request.getParameter("InputNo").trim().replace("'", "''");			
			String GUBUN1 = request.getParameter("GUBUN1").trim().replace("'", "''");
			String GUBUN2 = request.getParameter("GUBUN2").trim().replace("'", "''");
			String GUBUN3 = request.getParameter("GUBUN3").trim().replace("'", "''");
			
		
			String sql = "EXEC SP_WMA333_01_LIST "
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + INPU_DATE_FR + "'"
					+ ",'" + INPUT_DATE_TO + "'"
					//+ ",'" + INPUT_FR + "'"
					//+ ",'" + INPUT_TO + "'"
					+ ",'" + CUSTOMER_NAME + "'"
					+ ",'" + SEARCH_ITEM_NAME + "'"
					+ ",'" + OutputNo + "'"
					+ ",'" + InputNo + "'"
					+ ",'" + GUBUN1 + "'"
					+ ",'" + GUBUN2 + "'"
					+ ",'" + GUBUN3 + "'"					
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
