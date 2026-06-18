package com.GroupWare.W0017;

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

@WebServlet("/com/GroupWare/W0017/jvFrmBP107_01_LIST")
public class jvFrmBP107_01_LIST extends GenericServlet {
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
			
			String USER_ID = request.getParameter("USER_ID").trim().replace("'", "''");
			String COL_SEQ = request.getParameter("COL_SEQ").trim().replace("'", "''");
			String DOCU_CODE = request.getParameter("DOCU_CODE").trim().replace("'", "''");
			String DOCU_NAME = request.getParameter("DOCU_NAME").trim().replace("'", "''");
			String REG_MAN_NAME = request.getParameter("REG_MAN_NAME").trim().replace("'", "''");
			String TODATE = request.getParameter("TODATE").trim().replace("'", "''");
			String FROMDATE = request.getParameter("FROMDATE").trim().replace("'", "''");
			String CHK = request.getParameter("CHK").trim().replace("'", "''");
			String GUBUN = "02";
			if (request.getParameter("GUBUN") != null) {
				GUBUN = request.getParameter("GUBUN").trim().replace("'", "''");
			}
			String USR_CLS = "B";
			if (request.getParameter("USR_CLS") != null) {
				USR_CLS = request.getParameter("USR_CLS").trim().replace("'", "''");
			}
	
			String sql = "EXEC SP_WEB_FrmBP107_01_LIST '" + USER_ID + "'"
					+ ",'" + COL_SEQ + "'"
					+ ",'" + DOCU_CODE  + "'"
					+ ",'" + DOCU_NAME  + "'"
					+ ",'" + REG_MAN_NAME  + "'"
					+ ",'" + TODATE  + "'"
					+ ",'" + FROMDATE  + "'"
					+ ",'" + CHK  + "'"
					+ ",'" + GUBUN  + "'"
					+ ",'" + USR_CLS  + "'";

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
