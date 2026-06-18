package  com.MA.WMA300;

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

@WebServlet("/com/MA/WMA300/jvWMA301_01_LIST")
public class jvWMA301_01_LIST extends GenericServlet {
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
			String ORDER_FRDATE = request.getParameter("ORDER_FRDATE").trim().replace("'", "''");
			String ORDER_TODATE = request.getParameter("ORDER_TODATE").trim().replace("'", "''");		
			String FAKE_INPUT_DATE = request.getParameter("FAKE_INPUT_DATE").trim().replace("'", "''");		
			String FAKE_REG_FLAG = request.getParameter("FAKE_REG_FLAG").trim().replace("'", "''");	
			String SELLER_CODE = request.getParameter("SELLER_CODE").trim().replace("'", "''");
			String CUST_CHARGE_NAME = request.getParameter("CUST_CHARGE_NAME").trim().replace("'", "''");
			String FAKE_INPUT_NO = request.getParameter("FAKE_INPUT_NO").trim().replace("'", "''");
			
			String PURCHASE_REQ_NAME = request.getParameter("PURCHASE_REQ_NAME").trim().replace("'", "''");
			String WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			
//			System.out.println(FACTORY_CODE);
//			System.out.println(ORDER_FRDATE);
//			System.out.println(ORDER_TODATE);
//			System.out.println(FAKE_INPUT_DATE);
//			System.out.println(FAKE_REG_FLAG);
//			System.out.println(SELLER_CODE);
			
			
			String sql = "EXEC SP_WMA301_01_LIST "
					+ "\r\n" + " '" + FACTORY_CODE +	"'"
					+ "\r\n"+ ", '"  + ORDER_FRDATE + "'"		
					+ "\r\n"+ ", '"  + ORDER_TODATE + "'"	
					+ "\r\n"+ ", '"  + FAKE_INPUT_DATE + "'"
					+ "\r\n"+ ", '"  + FAKE_REG_FLAG + "'"
					+ "\r\n"+ ", '"  + SELLER_CODE + "'"
					+ "\r\n"+ ", '"  + CUST_CHARGE_NAME + "'"
					+ "\r\n"+ ", '"  + FAKE_INPUT_NO + "'"
					
					+ "\r\n"+ ", '"  + PURCHASE_REQ_NAME + "'"
					+ "\r\n"+ ", '"  + WAREHOUSE_CODE + "'"	
					
					+ "\r\n"+ ", '"  + request.getParameter("OPMAN_CODE").trim().replace("'", "''") + "'"
					+ "\r\n"+ ", '"  + SEARCH_ITEM_NAME + "'"
					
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
