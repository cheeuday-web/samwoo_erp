package com.PR.WPR300;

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

@WebServlet("/com/PR/WPR300/jvWPR302_01_LIST")
public class jvWPR302_01_LIST extends GenericServlet {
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

			String ORDER_DATE_FROM = request.getParameter("ORDER_DATE_FROM").trim().replace("'", "''");
			String ORDER_DATE_TO = request.getParameter("ORDER_DATE_TO").trim().replace("'", "''");
			String DELIVERY_DATE_FROM = request.getParameter("DELIVERY_DATE_FROM").trim().replace("'", "''");
			String DELIVERY_DATE_TO = request.getParameter("DELIVERY_DATE_TO").trim().replace("'", "''");
			String ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			String serchCustName = request.getParameter("serchCustName").trim().replace("'", "''");
			String SearchItem = request.getParameter("SearchItem").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			String ORDER_GUBUN = request.getParameter("ORDER_GUBUN").trim().replace("'", "''");
			String PROD_STATUS = request.getParameter("PROD_STATUS").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
				
			String sql = "EXEC SP_WPR302_01_LIST "
					+ "\r\n" + "@ORDER_DATE_FROM		=	'" + ORDER_DATE_FROM + "'"
					+ "\r\n" + ",@ORDER_DATE_TO			=	'" + ORDER_DATE_TO + "'"
					+ "\r\n" + ",@DELIVERY_DATE_FROM	=	'" + DELIVERY_DATE_FROM + "'"
					+ "\r\n" + ",@DELIVERY_DATE_TO		=	'" + DELIVERY_DATE_TO + "'"
					+ "\r\n" + ",@ORDER_NO				=	'" + ORDER_NO + "'"
					+ "\r\n" + ",@SEARCH_CUST_NAME		=	'" + serchCustName + "'"
					+ "\r\n" + ",@SEARCH_ITEM_NAME		=	'" + SearchItem + "'"
					+ "\r\n" + ",@PLANT_CODE			=	'" + PLANT_CODE + "'"
					+ "\r\n" + ",@ORDER_GUBUN			=	'" + ORDER_GUBUN + "'"
					+ "\r\n" + ",@PROD_STATUS			=	'" + PROD_STATUS + "'"
					+ "\r\n" + ",@OPMAN_CODE			=	'" + OPMAN_CODE + "'";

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
