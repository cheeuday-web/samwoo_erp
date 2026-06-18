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

@WebServlet("/com/PR/WPR300/jvWPR306_01_IUD")
public class jvWPR306_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
//		PreparedStatement stmt = null;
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
			
			String sql = "EXEC SP_WPR306_01_IUD "
					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
	  				+ ",'" + (String)request.getParameter("PURCHASE_REQ_NO").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("OUT_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("ORDER_DEPT").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PLANT_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
			
			System.out.println(sql); 
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("PURCHASE_REQ_NO"));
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