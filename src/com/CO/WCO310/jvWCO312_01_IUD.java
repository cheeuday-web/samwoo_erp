package com.CO.WCO310;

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

@WebServlet("/com/CO/WCO310/jvWCO312_01_IUD")
public class jvWCO312_01_IUD extends HttpServlet {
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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			stmt2 = conn.createStatement();

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String MATERIAL_CODE = (String)request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			
			String INSPECTFLAG = "0";
			if (request.getParameter("INSPECTFLAG").equals("true")){
				INSPECTFLAG = "1";
            }
			String LOT_FLAG = "0";
			if (request.getParameter("LOT_FLAG").equals("true")){
				LOT_FLAG = "1";
            }
			String SAFE_INVOICE_CALL_FLAG = "0";
			if (request.getParameter("SAFE_INVOICE_CALL_FLAG").equals("true")){
				SAFE_INVOICE_CALL_FLAG = "1";
            }
			String DELETE_FLAG = "0";
			if (request.getParameter("DELETE_FLAG") != null){
				DELETE_FLAG = (String)request.getParameter("DELETE_FLAG").trim().replace("'", "''");
            }
			String HOTFILL_FLAG = "1";
			if (request.getParameter("HOTFILL_FLAG") == null){
				HOTFILL_FLAG = "0";
            }
			String RETORT_FLAG = "1";
			if (request.getParameter("RETORT_FLAG") == null){
				RETORT_FLAG = "0";
            }
			String DIRECT_PIPING_FLAG = "1";
			if (request.getParameter("DIRECT_PIPING_FLAG") == null){
				DIRECT_PIPING_FLAG = "0";
            }
			String UNIT_WEIGHT = "0";
			if (request.getParameter("UNIT_WEIGHT") != null) {
				UNIT_WEIGHT = request.getParameter("UNIT_WEIGHT").replace(",", "");
			}
			String MAKEDATE_DISP_FLAG = "1";
			if (request.getParameter("MAKEDATE_DISP_FLAG") == null){
				MAKEDATE_DISP_FLAG = "0";
            }
			String CUST_MAKEDATE_DISP_FLAG = "1";
			if (request.getParameter("CUST_MAKEDATE_DISP_FLAG") == null){
				CUST_MAKEDATE_DISP_FLAG = "0";
            }
			String ITEM_GROUP = "";
			if (request.getParameter("ITEM_GROUP") != null){
				ITEM_GROUP = (String)request.getParameter("ITEM_GROUP").trim().replace("'", "''");
            }
			String ITEM_GROUP_FLAG = "1";
			if (request.getParameter("ITEM_GROUP_FLAG") == null){
				ITEM_GROUP_FLAG = "0";
            }
			String EXPIRY_DAY_CNT = "0";
			if (request.getParameter("EXPIRY_DAY_CNT") != null){
				EXPIRY_DAY_CNT = request.getParameter("EXPIRY_DAY_CNT").replace(",", "");
            }
			String EXPIRY_MONTH_CNT = "0";
			if (request.getParameter("EXPIRY_MONTH_CNT") != null){
				EXPIRY_MONTH_CNT = request.getParameter("EXPIRY_MONTH_CNT").replace(",", "");
            }
			String LIMIT_MIX_QTY = "0";
			if (request.getParameter("LIMIT_MIX_QTY") != null){
				LIMIT_MIX_QTY = request.getParameter("LIMIT_MIX_QTY").replace(",", "");
            }
			String PLANT_CODE = "0";
			if (request.getParameter("PLANT_CODE") != null){
				PLANT_CODE = request.getParameter("PLANT_CODE").replace(",", "");
            }
			String STOCK_USE_FLAG = "0";
			if (request.getParameter("STOCK_USE_FLAG").equals("true")){
				STOCK_USE_FLAG = "1";
            }
			String SUBUL_USE_FLAG = "0";
			if (request.getParameter("SUBUL_USE_FLAG").equals("true")){
				SUBUL_USE_FLAG = "1";
            }
			String PRESCRIPTION_FLAG = "0";
			if (request.getParameter("PRESCRIPTION_FLAG") != null){
				PRESCRIPTION_FLAG = (String)request.getParameter("PRESCRIPTION_FLAG").trim().replace("'", "''");
            }
			String sql = "EXEC SP_WCO312_01_IUD "
					+ " '" + (String)request.getParameter("MATERIAL_FLAG").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("ITEM_KIND1").trim().replace("'", "''") 	+ 	"'"
	  				+ ",'" + (String)request.getParameter("ITEM_KIND2").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("ITEM_KIND3").trim().replace("'", "''")		+	"'"
					+ ",'" + MATERIAL_CODE		+	"'"
					+ ",'" + (String)request.getParameter("MATERIAL_NAME").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("MATERIAL_SPEC").trim().replace("'", "''")	+	"'"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",'" + (String)request.getParameter("UNIT").trim().replace("'", "''")	+	"'"
					+ ", " + UNIT_WEIGHT	+	""
					+ ", 0"
					+ ", 0"
					+ ", 0"
					+ ", " + EXPIRY_DAY_CNT	+	""
					+ ", " + EXPIRY_MONTH_CNT	+	""
					+ ",''"
					+ ",''"
					+ ", 0"
					+ ", 0"
					+ ", 0"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",'" + STOCK_USE_FLAG	+	"'"
					+ ", " + request.getParameter("SAFE_INVOICE").replace(",", "")	+	""
					+ ", " + request.getParameter("STANDARD_PRICE").replace(",", "")	+	""
					+ ", " + request.getParameter("LEAD_TIME").replace(",", "")	+	""
					+ ",'" + INSPECTFLAG	+	"'"
					+ ",'" + LOT_FLAG +	"'"
					+ ",'" + (String)request.getParameter("ETC").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("DATA_AUDIT_FLAG").trim().replace("'", "''")	+	"'" // 확정
					+ ", 0"
					+ ",'" + DELETE_FLAG	+	"'"					
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",'" + HOTFILL_FLAG	+	"'"
					+ ",'" + RETORT_FLAG	+	"'"
					+ ",'" + DIRECT_PIPING_FLAG	+	"'"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",'" + MAKEDATE_DISP_FLAG	+	"'"
					+ ",'" + CUST_MAKEDATE_DISP_FLAG	+	"'"
					+ ",''"
					+ ",''"
					+ ",''"
					+ ",'" + ITEM_GROUP	+	"'"
					+ ",'" + ITEM_GROUP_FLAG	+	"'"
					+ ",''"
					+ ", " + LIMIT_MIX_QTY	+	"" 
					+ ",'" + SAFE_INVOICE_CALL_FLAG	+	"'"
					+ ",'" + (String)request.getParameter("SERVICE_MATERIAL_FLAG").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("PART_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("MANUFACTORY").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("FLOWINOUT").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("NOT_PUR_PLAN_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + (String)request.getParameter("NOT_PUR_CHARGE_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("NOT_PUR_FLAG").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("NOT_PUR_DATE").trim().replace("-", "")	+	"'"
					+ ",'" + PLANT_CODE	+	"'"
					+ ",'" + SUBUL_USE_FLAG	+	"'"
					+ ",'" + (String)request.getParameter("EMPLOYEE_NO").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("TYPE_SEQ").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("BOX_SIZE").trim().replace("'", "''")	+	"'"
					+ ",'" + PRESCRIPTION_FLAG +	"'"
					+ "," + request.getParameter("MAN_HOUR_UNIT") +	""
					;
			
			System.out.println(sql);
			
			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();
			
			if (MATERIAL_CODE == "") {
				stmt2 = conn.createStatement();
				rs = stmt2.executeQuery("SELECT MAX(MATERIAL_CODE) MATERIAL_CODE FROM TCO403");
				
				while(rs.next())
				{				
					tempJson.put("MATERIAL_CODE", rs.getObject("MATERIAL_CODE"));
				}
			} else {
				tempJson.put("MATERIAL_CODE", MATERIAL_CODE);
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