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

@WebServlet("/com/MA/WMA300/jvWMA301_03_LIST")
public class jvWMA301_03_LIST extends GenericServlet {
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
			String DELIVERY_FRDATE = request.getParameter("DELIVERY_FRDATE").trim().replace("'", "''");		
			String DELIVERY_TODATE = request.getParameter("DELIVERY_TODATE").trim().replace("'", "''");	
			String SEARCH_CUST_NAME = request.getParameter("SEARCH_CUST_NAME").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			String PURCHASE_REQ_NO = request.getParameter("PURCHASE_REQ_NO").trim().replace("'", "''");
			String ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			String ORDER_REQ_NAME = request.getParameter("ORDER_REQ_NAME").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			String PURCHASE_REQ_NAME = request.getParameter("PURCHASE_REQ_NAME").trim().replace("'", "''");
			String CUST_CODE = request.getParameter("CUST_CODE").trim().replace("'", "''");
			String DELI_FORECAST_NO = request.getParameter("DELI_FORECAST_NO").trim().replace("'", "''");
			String FLAG = request.getParameter("FLAG").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA301_03_LIST "
					+ "\r\n" + " '" + FACTORY_CODE +	"'"
					+ "\r\n"+ ", '"  + ORDER_FRDATE + "'"		
					+ "\r\n"+ ", '"  + ORDER_TODATE + "'"	
					+ "\r\n"+ ", '"  + DELIVERY_FRDATE + "'"
					+ "\r\n"+ ", '"  + DELIVERY_TODATE + "'"
					+ "\r\n"+ ", '"  + SEARCH_CUST_NAME + "'"
					+ "\r\n"+ ", '"  + SEARCH_ITEM_NAME + "'"
					+ "\r\n"+ ", '"  + PURCHASE_REQ_NO + "'"
					+ "\r\n"+ ", '"  + ORDER_NO + "'"
					+ "\r\n"+ ", '"  + PLANT_CODE + "'"
					+ "\r\n"+ ", '"  + ORDER_REQ_NAME + "'"
					+ "\r\n"+ ", '"  + OPMAN_CODE + "'"
					+ "\r\n"+ ", '"  + PURCHASE_REQ_NAME + "'"
					+ "\r\n"+ ", '"  + CUST_CODE + "'"
					+ "\r\n"+ ", '"  + DELI_FORECAST_NO + "'"
					+ "\r\n"+ ", '"  + FLAG + "'"
					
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
