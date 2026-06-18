package com.CO.WCO310;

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

@WebServlet("/com/CO/WCO310/jvWCO318_02_IUD")
public class jvWCO318_02_IUD extends HttpServlet {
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
			
			String DEFAULT_CUST = "0";
			if (request.getParameter("DEFAULT_CUST") != null){
				DEFAULT_CUST = "1";
            }
			
			String FOR_UPRICE = "0";
			if (request.getParameter("FOR_UPRICE") != ""){
				FOR_UPRICE = request.getParameter("FOR_UPRICE").replace(",", "");
            }
			
			String INPUT_UPRICE2 = "0";
			if (request.getParameter("INPUT_UPRICE2") != ""){
				INPUT_UPRICE2 = request.getParameter("INPUT_UPRICE2").replace(",", "");
            }
			
			String FOR_UPRICE2 = "0";
			if (request.getParameter("FOR_UPRICE2") != ""){
				FOR_UPRICE2 = request.getParameter("FOR_UPRICE2").replace(",", "");
            }
			
			String sql = "EXEC SP_WCO318_02_IUD "
					+ " '" + (String)request.getParameter("MATERIAL_CODE") +	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_CODE").trim().replace("'", "''") 	+ 	"'"
					+ ",'" +  DEFAULT_CUST + "'"
					+ ",'" + (String)request.getParameter("VAT_FLAG").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("VAT_IN_FLAG").trim().replace("'", "''")		+	"'"
					+ "," + request.getParameter("INPUT_UPRICE").replace(",", "") 	
	  				+ "," + FOR_UPRICE	
					+ "," + INPUT_UPRICE2	
					+ "," + FOR_UPRICE2		
					+ ",'" + (String)request.getParameter("CURRENCY_CODE").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("UPRICE_UNIT").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("APPLY_DATE").trim().replace("-", "")		+	"'"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ORDER_GBN_CODE").trim().replace("'", "''")	+	"'"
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