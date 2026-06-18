package  com.MA.WMA200;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/com/MA/WMA200/jvWMA202_01_IUD")
public class jvWMA202_01_IUD extends HttpServlet {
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
			
			//메인테이블 저장			
			String sql  = "EXEC SP_WMA202_01_IUD " 
					+ "\r\n"+ " '"  + (String)request.getParameter("FACTORY_CODE") + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_DATE_S").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_EMP_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_DEPT_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SHIPPING_METHOD").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_PRT_DATE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SETTLE_COND_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ADV_PAY").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ADV_REM_PAY").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("OUTGO_NO").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("REPRESENT_DATE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("REFERENCE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_DEPT_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_CHARGE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("GETSPOT").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("GETADD").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_MGB").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_MEND").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("OUTORDER").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_SEQ").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_CHARGE_NAME").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_CHARGE_GRADENAME").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_TEL").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_FAX").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_CHARGE_HP").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("PRINT_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("STATUS_GBN").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CNFRM_NEED_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CF_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CF_DEPT").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CF_CHARGE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CF_DATE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("NEGO_CHARGE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CUST_EMAIL").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CURRENCY_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("CURRENCY_RATE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_CAUSE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("BIOCONTRACT").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("RCVER_NO").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("RCV_TIME").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("ORDER_GBN_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("TAX_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("IMPORT_FLAG").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SLIP_NO").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SLIP_DATE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SLIP_OPMAN_CODE").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ", '" + (String)request.getParameter("SLIP_OPTIME").toString().trim().replace("'", "''")	 + "'"
					+ "\r\n"+ ",'" + (String)request.getParameter("IUD")	+	"'";
					
			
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