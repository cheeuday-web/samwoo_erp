package com.navigation;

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

@WebServlet("/com/navigation/tree")
public class tree extends GenericServlet {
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
			
			String node = request.getParameter("node");
			String MOCODE = request.getParameter("MOCODE");
			String UserID = request.getParameter("USERID");
			String LANG_CD = request.getParameter("LANG_CD");
			
			String sql = "";	
			if(node.equals(MOCODE)) {
				sql = "EXEC SP_WEB_TREE_MOTHER"
				+ "\r\n"  + "@MOCODE='" 			+ (String)request.getParameter("MOCODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@USER_ID='" 			+ (String)request.getParameter("USERID").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@LANG_CD='" 			+ (String)request.getParameter("LANG_CD").toString().trim().replace("'", "''") 		+ "'"
				;
			} else {
				if (node.equals("W0126")) { // 게시판 목록 아이디 하드코딩
					sql = "EXEC SP_WEB_TREE_CHILDREN4"
					+ "\r\n"  + "@USER_ID='" 			+ (String)request.getParameter("USERID").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MYCODE='" 			+ (String)request.getParameter("node").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LANG_CD='" 			+ (String)request.getParameter("LANG_CD").toString().trim().replace("'", "''") 		+ "'"
					;
				} else {
					sql = "EXEC SP_WEB_TREE_CHILDREN"
					+ "\r\n"  + "@USER_ID='" 			+ (String)request.getParameter("USERID").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MYCODE='" 			+ (String)request.getParameter("node").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LANG_CD='" 			+ (String)request.getParameter("LANG_CD").toString().trim().replace("'", "''") 		+ "'"
					;
				}
			}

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
