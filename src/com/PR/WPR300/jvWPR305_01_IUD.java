package com.PR.WPR300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONObject;

@WebServlet("/com/PR/WPR300/jvWPR305_01_IUD")
public class jvWPR305_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;
		
		JSONObject tempJson = new JSONObject();
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			stmt = conn.createStatement();

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			

			
			String sql = "EXEC SP_WPR305_01_IUD "
					+ " '" + (String)request.getParameter("FACTORY_CODE").toString().replace("'", "''")	+	"'"
	  				+ ",'" + (String)request.getParameter("OUTPUT_REQ_NO").toString().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("OUT_DATE").toString().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("ORDER_DEPT").toString().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PLANT_CODE").toString().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").toString().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IUD").toString().replace("'", "''")	+	"'"
					; 
			
			System.out.println(sql);
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("OUTPUT_REQ_NO"));
			}
		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}


/*
package com.PR.WPR300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/PR/WPR300/jvWPR305_01_IUD")
public class jvWPR305_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			data = (String) request.getParameter("data");
			
			if (data != null) {
				JSONArray array = null;
				if (data.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(data);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (data.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(data);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WPR305_01_IUD "
							+ " '" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
			  				+ ",'" + (String)jsonobj.get("OUTPUT_REQ_NO").toString().replace("'", "''") 	+ 	"'"
							+ ",'" + (String)jsonobj.get("OUT_DATE").toString().replace("-", "")	+	"'"
							+ ",'" + (String)jsonobj.get("ORDER_DEPT").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")	+	"'"
							; 
					
							
					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {

			throw new ServletException(e);
			
//			try {
//				if(conn != null){
//					conn.rollback();
//				}
//			} 
//			catch (Exception exConn) {
//			}
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
*/