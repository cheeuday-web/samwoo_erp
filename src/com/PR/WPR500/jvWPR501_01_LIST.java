package com.PR.WPR500;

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

@WebServlet("/com/PR/WPR500/jvWPR501_01_LIST")
public class jvWPR501_01_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password"));	// DBMS �궗�슜�옄 �븫�샇
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
			
			
			String FACTORY_CODE = "000001";
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			}
			
			String ORDER_DATE_FROM = "";
			if (request.getParameter("ORDER_DATE_FROM") != null) {
				ORDER_DATE_FROM = request.getParameter("ORDER_DATE_FROM").trim().replace("'", "''");
			}
			
			String ORDER_DATE_TO = "";
			if (request.getParameter("ORDER_DATE_TO") != null) {
				ORDER_DATE_TO = request.getParameter("ORDER_DATE_TO").trim().replace("'", "''");
			}
			
			String DELIVERY_DATE_FROM = "";
			if (request.getParameter("DELIVERY_DATE_FROM") != null) {
				DELIVERY_DATE_FROM = request.getParameter("DELIVERY_DATE_FROM").trim().replace("'", "''");
			}
			
			String DELIVERY_DATE_TO = "";
			if (request.getParameter("DELIVERY_DATE_TO") != null) {
				DELIVERY_DATE_TO = request.getParameter("DELIVERY_DATE_TO").trim().replace("'", "''");
			}
			
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			}
			
			String SEARCH_CUST_NAME = "";
			if (request.getParameter("SEARCH_CUST_NAME") != null) {
				SEARCH_CUST_NAME = request.getParameter("SEARCH_CUST_NAME").trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			}
			
			String ORDER_GUBUN = "";
			if (request.getParameter("ORDER_GUBUN") != null) {
				ORDER_GUBUN = request.getParameter("ORDER_GUBUN").trim().replace("'", "''");
			}
			
			String STATE_GBN = "";
			if (request.getParameter("STATE_GBN") != null) {
				STATE_GBN = request.getParameter("STATE_GBN").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WPR501_01_LIST "
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + ORDER_DATE_FROM + "'"
					+ ",'" + ORDER_DATE_TO + "'"
					+ ",'" + DELIVERY_DATE_FROM + "'"
					+ ",'" + DELIVERY_DATE_TO + "'"
					+ ",'" + ORDER_NO + "'"
					+ ",'" + SEARCH_CUST_NAME + "'"
					+ ",'" + SEARCH_ITEM_NAME + "'"
					+ ",'" + ORDER_GUBUN + "'"
					+ ",'" + STATE_GBN + "'"
					+ ",'" + request.getParameter("OPMAN_CODE").trim().replace("'", "''") + "'";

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
