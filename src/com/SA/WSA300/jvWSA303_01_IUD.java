package com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONObject;

@WebServlet("/com/SA/WSA300/jvWSA303_01_IUD")
public class jvWSA303_01_IUD extends HttpServlet {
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
			
			String ESTIMATE_AMT = "";
			if (request.getParameter("ESTIMATE_AMT") != null) {
				ESTIMATE_AMT = request.getParameter("ESTIMATE_AMT").trim().replace("'", "''");
			}
			String TOTAL_AMT = "";
			if (request.getParameter("TOTAL_AMT") != null) {
				TOTAL_AMT = request.getParameter("TOTAL_AMT").trim().replace("'", "''");
			}
			String CHANGE_MAN_CODE = "";
			if (request.getParameter("CHANGE_MAN_CODE") != null) {
				CHANGE_MAN_CODE = request.getParameter("CHANGE_MAN_CODE").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WSA303_01_IUD"
					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
	  				+ ",'" + (String)request.getParameter("PLANT_CODE").trim().replace("'", "''") 	+ 	"'"
	  				+ ",'" + (String)request.getParameter("ESTIMATE_NO").trim().replace("'", "''") 	+ 	"'"
	  				+ ",'" + (String)request.getParameter("ESTIMATE_HISTNO").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("ESTIMATE_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("SALE_CHARGE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("SALE_CHARGE_HP").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("SERIAL_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("SERIAL_SEQNO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_NAME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CUST_CHARGE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ITEM_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("REPAIR_CHARGE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("REPAIR_CHARGE_TEL").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CS_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PR_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("MN_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("OUT_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("IN_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("TXT_CONTENT1").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TXT_CONTENT2").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TXT_CONTENT3").trim().replace("'", "''")	+	"'"
					+ ",'" + ESTIMATE_AMT	+	"'"
					+ ",'" + TOTAL_AMT	+	"'"
					+ ",'" + CHANGE_MAN_CODE	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
			
			System.out.println(sql);
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("ESTIMATE_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("ESTIMATE_NO")+ "/" + rs.getObject("ESTIMATE_HISTNO"));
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