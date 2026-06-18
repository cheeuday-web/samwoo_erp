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

@WebServlet("/com/SA/WSA300/jvWSA306_01_IUD")
public class jvWSA306_01_IUD extends HttpServlet {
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
			
			String RECEIVE_COMMENT = "";
			if (request.getParameter("RECEIVE_COMMENT") != null) {
				RECEIVE_COMMENT = request.getParameter("RECEIVE_COMMENT").trim().replace("'", "''");
			}
			String REMARK_COMMENT = "";
			if (request.getParameter("REMARK_COMMENT") != null) {
				REMARK_COMMENT = request.getParameter("REMARK_COMMENT").trim().replace("'", "''");
			}		
			String SPECIAL_COMMENT = "";
			if (request.getParameter("SPECIAL_COMMENT") != null) {
				SPECIAL_COMMENT = request.getParameter("SPECIAL_COMMENT").trim().replace("'", "''");
			}
			String ESTIMATE_FAMT = "";
			if (request.getParameter("ESTIMATE_FAMT") != null) {
				ESTIMATE_FAMT = request.getParameter("ESTIMATE_FAMT").trim().replace("'", "''");
			}
			String TOTAL_FAMT = "";
			if (request.getParameter("TOTAL_FAMT") != null) {
				TOTAL_FAMT = request.getParameter("TOTAL_FAMT").trim().replace("'", "''");
			}
			String CHANGE_MAN_CODE = "";
			if (request.getParameter("CHANGE_MAN_CODE") != null) {
				CHANGE_MAN_CODE = request.getParameter("CHANGE_MAN_CODE").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WSA306_01_IUD"
					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PLANT_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ESTIMATE_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ESTIMATE_HISTNO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ESTIMATE_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("SALE_CHARGE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("SALE_CHARGE_HP").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("VALID_TERM").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_NAME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CURRENCY_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CURRENCY_RATE").trim().replace("'", "''").replace(",", "")	+	"'"
					+ ",'" + RECEIVE_COMMENT	+	"'"
					+ ",'" + REMARK_COMMENT		+	"'"
					+ ",'" + SPECIAL_COMMENT	+	"'"
					+ ",'" + ESTIMATE_FAMT		+	"'"
					+ ",'" + TOTAL_FAMT			+	"'"
					+ ",'" + CHANGE_MAN_CODE	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
			
			System.out.println(sql);
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("ESTIMATE_NO")+ "/" + rs.getObject("ESTIMATE_HISTNO"));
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