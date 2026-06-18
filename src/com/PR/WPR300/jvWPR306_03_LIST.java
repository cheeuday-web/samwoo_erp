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

@WebServlet("/com/PR/WPR300/jvWPR306_03_LIST")
public class jvWPR306_03_LIST extends GenericServlet {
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

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String T_ORDER_NO = request.getParameter("T_ORDER_NO").trim().replace("'", "''");
			String T_ORDER_HISTNO = request.getParameter("T_ORDER_HISTNO").trim().replace("'", "''");
			String T_ORDER_SEQNO = request.getParameter("T_ORDER_SEQNO").trim().replace("'", "''");
			String STR_CUR_DATE = request.getParameter("STR_CUR_DATE").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");

			String sql = "EXEC SP_VIEW_TPR405_4 "
					+ "'" + FACTORY_CODE + "'"		
					+ ",'" + T_ORDER_NO + "'"	
					+ ",'" + T_ORDER_HISTNO + "'"	
					+ ",'" + T_ORDER_SEQNO + "'"	
					+ ",'" + STR_CUR_DATE + "'"; 
			
//			String sql = "EXEC SP_WPR306_03_LIST "
//					+ "'" + FACTORY_CODE + "'"		
//					+ ",'" + ORDER_NO + "'"	
//					+ ",'" + ORDER_HISTNO + "'"	
//					+ ",'" + ORDER_SEQNO + "'"	
//					+ ",'" + OPMAN_CODE + "'"; 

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
