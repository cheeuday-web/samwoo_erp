package com.CO.WCO200;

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

@WebServlet("/com/CO/WCO200/jvWCO201_02_IUD")
public class jvWCO201_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;		
		ResultSet rs = null;
		
		JSONObject tempJson = new JSONObject();
		
		try {
			
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호			

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String BLAK_LIST_YN = "N";
			
			if (request.getParameter("BLAK_LIST_YN").equals("on")){
				BLAK_LIST_YN = "Y";				
            } else if (request.getParameter("BLAK_LIST_YN").equals("false")) {
				BLAK_LIST_YN = "N";
			}
			
			String SURI_CUSTOMER = "";
			if (request.getParameter("SURI_CUSTOMER") != null){
				SURI_CUSTOMER = request.getParameter("SURI_CUSTOMER").trim().replace("'", "''");				
            }
			
			String sql = "EXEC SP_WCO201_02_IUD "
					+ " '" + (String)request.getParameter("SYS_ID").trim().replace("'", "''")	+	"'"
	  				+ ",'" + (String)request.getParameter("VD_SN").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("DLVR_VD_NM").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_RECV_NM").trim().replace("'", "''")	+	"'"
  	  				+ ",'" + (String)request.getParameter("DLVR_DTL_ADDR_1_LOC").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_DTL_ADDR_2_LOC").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_POST_NO").trim().replace("'", "''")	+	"'" 
					+ ",'" + (String)request.getParameter("DLVR_CITY_LOC").trim().replace("'", "''")	+	"'"					
					+ ",'" + (String)request.getParameter("DLVR_LOC_CD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_NAT_CD").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("DLVR_PHONE_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_HP_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_EMAIL").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("AREA_USR_ID").trim().replace("'", "''")	+	"'"
					+ ",'" + BLAK_LIST_YN	+	"'" 
					+ ",'" + (String)request.getParameter("BLAK_LIST_DT").trim().replace("'", "''")	+	"'"					
					+ ",'" + (String)request.getParameter("BLAK_LIST_REM").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("DISC_CLS_SD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DISC_CLS_ED").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PART_DISC_CLS").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("ACCY_DISC_CLS").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("RMA_DISC_CLS").trim().replace("'", "''")	+	"'" 
					+ ",'" + (String)request.getParameter("RECV_CD").trim().replace("'", "''")	+	"'"					
					+ ",'" + (String)request.getParameter("TRANS_PAY_CD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PAY_CD").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("CENTER_YN").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TRNS_TYPE_CD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TRNS_TYPE_CD2").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("TRNS_TYPE_REM").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ATT_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("VD_STS").trim().replace("'", "''")	+	"'"					
					+ ",'" + (String)request.getParameter("REM").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CATE_CD1").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("CATE_CD2").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("CATE_CD3").trim().replace("'", "''")	+	"'" 
					+ ",'" + (String)request.getParameter("CATE_CD4").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_DTL_ADDR_3_LOC").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_DTL_ADDR_4_LOC").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("DLVR_DTL_ADDR_5_LOC").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_VD_NM3").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DLVR_VD_NM4").trim().replace("/", "")	+	"'"
					+ ",'" + (String)request.getParameter("RMA_PRICE_CD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PRICE_CD").trim().replace("'", "''")	+	"'"		
					+ ",'" + SURI_CUSTOMER	+	"'"			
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
