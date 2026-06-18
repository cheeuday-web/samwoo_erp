package com.CO.WCO400;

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

@WebServlet("/com/CO/WCO400/jvWCO401_01_IUD")
public class jvWCO401_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmt2 = null;
		ResultSet rs = null;
		
		JSONObject tempJson = new JSONObject();
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			stmt2 = conn.createStatement();

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String USE_YN = "N";
			if (request.getParameter("USE_YN") != null) {
				USE_YN = "Y";
			}
			
			String START_CRON_DATE = "";
			if (request.getParameter("START_CRON_DATE") != null) {
				START_CRON_DATE = (String)request.getParameter("START_CRON_DATE").trim().replace("'", "''");
			}
			String START_CRON_TIME = "N";
			if (request.getParameter("START_CRON_TIME") != null) {
				START_CRON_TIME = (String)request.getParameter("START_CRON_TIME").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WCO401_01_IUD "
					+ " '" + (String)request.getParameter("SYS_ID").trim().replace("'", "''")	+	"'"
	  				+ ","  + request.getParameter("SCHE_NO")
					+ ",'" + (String)request.getParameter("SCHE_NM").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("SCHE_DESC").trim().replace("'", "''")	+	"'"
  	  				+ ",'" + (String)request.getParameter("SAP_IF_NAME").trim().replace("'", "''")	+	"'"
  	    	  		+ ",'" + START_CRON_DATE	+	"'"
	  				+ ",'" + START_CRON_TIME	+	"'"
					+ ","  + request.getParameter("CRON_NUMBER")
					+ ",'" + (String)request.getParameter("CRON_GUBUN").trim().replace("'", "''")	+	"'"
					+ ",'" + USE_YN	+	"'"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
			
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
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}
