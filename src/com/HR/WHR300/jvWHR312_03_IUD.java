package com.HR.WHR300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONObject;

@WebServlet("/com/HR/WHR300/jvWHR312_03_IUD")
public class jvWHR312_03_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			
			String sql = "EXEC SP_WHR312_03_IUD "
					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_CODE").trim().replace("'", "''") 	+ 	"'"
	  				+ ",'" + (String)request.getParameter("WG_HDGBN").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("WG_LATE_GBN").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_LATE_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_LATE_TIME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_EARLY_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_EARLY_TIME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("WG_OUT_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IRU").trim().replace("'", "''")	+	"'";
					
			System.out.println(sql);
			
			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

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

			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}