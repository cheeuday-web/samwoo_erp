/***************************************************************************
 * 프로그램명 : 구매자재>자재출고관리>출고마감관리
 * 파  일  명 : jvWMA537_01_LIST
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2019.12.16
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고마감관리 조회sp
 ***************************************************************************/
package com.MA.WMA530;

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

@WebServlet("/com/MA/WMA530/jvWMA537_01_LIST")
public class jvWMA537_01_LIST extends GenericServlet {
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

			/*
				@FACTORY_CODE		VARCHAR(6),
				@REG_DATE_FR		VARCHAR(8),
				@REG_DATE_TO		VARCHAR(8),
				@OUT_DATE_FR		VARCHAR(8),
				@OUT_DATE_TO		VARCHAR(8),
				@SEARCH_ITEM_NAME	VARCHAR(20),
				@REQ_DEPT_NAME		VARCHAR(50),
				@REQ_NAME			VARCHAR(50),
				@REQ_WAREHOUSE		VARCHAR(50),
				@OUTPUT_REQ_NO		VARCHAR(20),
				@PLANT_CODE			VARCHAR(6),
				@GUBUN				VARCHAR(1)	 
			 */
			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String SEARCHDATE01_FR = request.getParameter("SEARCHDATE01_FR").trim().replace("'", "''");
			String SEARCHDATE01_TO = request.getParameter("SEARCHDATE01_TO").trim().replace("'", "''");
			String SEARCHDATE02_FR = request.getParameter("SEARCHDATE02_FR").trim().replace("'", "''");
			String SEARCHDATE02_TO = request.getParameter("SEARCHDATE02_TO").trim().replace("'", "''");
			String SEARCH_ITEM = request.getParameter("SEARCH_ITEM").trim().replace("'", "''");
			String OUTPUT_REQ_NO = request.getParameter("OUTPUT_REQ_NO").trim().replace("'", "''");
			String REQ_WAREHOUSE = request.getParameter("REQ_WAREHOUSE").trim().replace("'", "''");
			String REQ_DEPT = request.getParameter("REQ_DEPT").trim().replace("'", "''");
			String REQ_NAME = request.getParameter("REQ_NAME").trim().replace("'", "''");
			String GUBUN = request.getParameter("GUBUN").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
		
			String sql = "EXEC SP_WMA537_01_LIST "
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + SEARCHDATE01_FR + "'"
					+ ",'" + SEARCHDATE01_TO + "'"
					+ ",'" + SEARCHDATE02_FR + "'"
					+ ",'" + SEARCHDATE02_TO + "'"
					+ ",'" + SEARCH_ITEM + "'"
					+ ",'" + REQ_DEPT + "'"
					+ ",'" + REQ_NAME + "'"
					+ ",'" + REQ_WAREHOUSE + "'"
					+ ",'" + OUTPUT_REQ_NO + "'"
					+ ",'" + PLANT_CODE + "'"
					+ ",'" + GUBUN + "'"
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
