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

@WebServlet("/com/PR/WPR300/jvWPR302_WIN01_01_LIST")
public class jvWPR302_WIN01_01_LIST extends GenericServlet {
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

			String EQUIP_SYS_CD = request.getParameter("EQUIP_SYS_CD").trim().replace("'", "''");
			String EQUIP_NM = request.getParameter("EQUIP_NM").trim().replace("'", "''");
			String PROD_DEPT = request.getParameter("PROD_DEPT").trim().replace("'", "''");
			String WORKCENTER_CODE = request.getParameter("WORKCENTER_CODE").trim().replace("'", "''");
			
			String GUBUN_FLAG = "001";
			if (request.getParameter("GUBUN_FLAG") != null) {
				GUBUN_FLAG = request.getParameter("GUBUN_FLAG").trim().replace("'", "''");
			}
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WPOP202_WIN01_01_LIST "
					+ "'" + EQUIP_SYS_CD + "'"
					+ ",'" + EQUIP_NM + "'"		
					+ ",'" + PROD_DEPT + "'"	
					+ ",'" + WORKCENTER_CODE + "'"		
					+ ",'" + GUBUN_FLAG + "'"		
					+ ",'" + OPMAN_CODE + "'";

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
