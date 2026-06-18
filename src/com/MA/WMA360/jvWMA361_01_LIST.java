package  com.MA.WMA360;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/MA/WMA360/jvWMA361_01_LIST")
public class jvWMA361_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
//			String INPUT_FRDATE = request.getParameter("INPUT_FRDATE").trim().replace("'", "''");
//			String INPUT_TODATE = request.getParameter("INPUT_TODATE").trim().replace("'", "''");
			String INPUT_VC_MONTH = request.getParameter("INPUT_VC_MONTH").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			String INPUT_CUSTOMER_CODE = request.getParameter("INPUT_CUSTOMER_CODE").trim().replace("'", "''");
			

//			FACTORY_CODE 		: FACTORY_CODE,
//			FAKE_FRDATE 		: FAKE_FRDATE,
//			FAKE_TODATE 		: FAKE_TODATE,
//			INPUT_DATE 			: INPUT_DATE,
//			INPUT_REG_FLAG 		: INPUT_REG_FLAG,
//			SELLER_CODE 		: SELLER_CODE,
//			CUST_CHARGE_NAME	: CUST_CHARGE_NAME,
//			OPMAN_CODE 			: gUserId
			
//			System.out.println(FACTORY_CODE);
//			System.out.println(ORDER_FRDATE);
//			System.out.println(ORDER_TODATE);
//			System.out.println(FAKE_INPUT_DATE);
//			System.out.println(FAKE_REG_FLAG);
//			System.out.println(SELLER_CODE);
			
			
			String sql = "EXEC SP_WMA361_01_LIST "
					+ "\r\n" + " '" + FACTORY_CODE +	"'"
//					+ "\r\n"+ ", '"  + INPUT_FRDATE + "'"		
//					+ "\r\n"+ ", '"  + INPUT_TODATE + "'"
					+ "\r\n"+ ", '"  + INPUT_VC_MONTH + "'"
					+ "\r\n"+ ", '"  + INPUT_CUSTOMER_CODE + "'"
					
					+ "\r\n"+ ", '"  + OPMAN_CODE + "'"	
			;	
			
			System.out.println(sql);
			
			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
}
