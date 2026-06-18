/***************************************************************************
 * 프로그램명 : 기준정보>거래처관리>사업장등록
 * 파  일  명 : jvWCO108_01_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.11
 * 수정이력 
 *    1. 2019.01.11
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장등록에서 저장, 삭제
 ***************************************************************************/
package com.CO.WCO100;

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

@WebServlet("/com/CO/WCO100/jvWCO108_01_IUD")
public class jvWCO108_01_IUD extends HttpServlet {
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
			
			String HR_FLAG = "1";
			if (request.getParameter("HR_FLAG") == null){
				HR_FLAG = "0";
            }
			String AC_FLAG = "1";
			if (request.getParameter("AC_FLAG") == null){
				AC_FLAG = "0";
            }
			String MT_FLAG = "1";
			if (request.getParameter("MT_FLAG") == null){
				MT_FLAG = "0";
            }			
			
			String sql = "EXEC SP_WCO108_01_IUD "
					+ " '" + (String)request.getParameter("CUSTOMER_CODE") +	"'"
					+ ",'" + (String)request.getParameter("CUSTOMER_NAME").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("CUST_NAME_ENG").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("BUSINESS_KIND1").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("BUSINESS_KIND2").trim().replace("-", "")		+	"'"
					+ ",'" + (String)request.getParameter("BUSINESS_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("JURID_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("BUSINESS_STATUS_1").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("BUSINESS_ITEM_1").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("POST_CODE").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("ADDRESS").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("TELEPHONE_NO").trim().replace("-", "")		+	"'"
					+ ",'" + (String)request.getParameter("FACSIMILE_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TAX_OFFICE_NAME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TAX_OFFICE_CODE").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("REGIST_FACTORY_CODE").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("ELECT_REGIST_ID").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("MAIN_KIND_CODE").trim().replace("-", "")		+	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_NAME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_BUSINO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_TELNO").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_FAXNO").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_MOBNO").trim().replace("'", "''")		+	"'"
					+ ",'" + (String)request.getParameter("TAX_DEPUTY_EMAIL").trim().replace("-", "")		+	"'"
					+ ",'" + HR_FLAG +	"'"
					+ ",'" + AC_FLAG +	"'"
					+ ",'" + MT_FLAG +	"'"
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