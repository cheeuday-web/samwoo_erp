package com.CO.WCO500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.ArrayList;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/CO/WCO500/jvWCO501_01_LIST")
public class jvWCO501_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();	
			JSONObject tempJson2 = new JSONObject();	
			JSONObject tempJson3 = new JSONObject();
			
			ArrayList<String> aList = new ArrayList<>();

			String strReturn 	=	"";
			String strMsg		=	"";
			String strSuccess	=	"true";
			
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

			String SYS_ID = request.getParameter("SYS_ID").toString().replace("'", "''");
			String COMP_CD = request.getParameter("COMP_CD").toString().replace("'", "''");
			String LANG_CD = request.getParameter("LANG_CD").toString().replace("'", "''");

			String sql = "EXEC SP_WCO501_01_LIST "
			+ "'"  + SYS_ID  		+ "'"
			+ ",'" + COMP_CD 		+ "'"
			+ ",'" + LANG_CD 		+ "'"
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
//			throw new ServletException(e);
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = strMsg.replace("'", " ");
			tempJson2.put("success", strSuccess);
			tempJson2.put("message", strMsg);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		tempJson2.put("data", itemList);
		out.print(tempJson2);
		out.flush();

	}
}
