package  com.MA.WMA200;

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

@WebServlet("/com/MA/WMA200/jvWMA202_01_LIST")
public class jvWMA202_01_LIST extends GenericServlet {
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

//			FROM_DATE : FROM_DATE,
//			TO_DATE : TO_DATE,
//			ORDER_NO : ORDER_NO,
//			SEARCH_ITEM : SEARCH_ITEM,
//			CUSTOMER_NAME : CUSTOMER_NAME,
//			PLANT_CODE : PLANT_CODE,
//			OPMAN_CODE : gUserId
			
			
			String FROM_DATE = request.getParameter("FROM_DATE").trim().replace("'", "''");
			String TO_DATE = request.getParameter("TO_DATE").trim().replace("'", "''");		
			String ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");	
			String SEARCH_ITEM = request.getParameter("SEARCH_ITEM").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			String CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().replace("'", "''");
			String CF_CHARGE_NAME = request.getParameter("CF_CHARGE_NAME").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			
			
			String sql = "EXEC SP_WMA202_01_LIST"
					+ "\r\n" + " '" + FROM_DATE +	"'"
					+ "\r\n"+ ", '"  + TO_DATE + "'"
					+ "\r\n"+ ", '"  + ORDER_NO + "'"
					+ "\r\n"+ ", '"  + SEARCH_ITEM + "'"	
					+ "\r\n"+ ", '"  + CUSTOMER_NAME + "'"
					+ "\r\n"+ ", '"  + CF_CHARGE_NAME + "'"
					+ "\r\n"+ ", '"  + OPMAN_CODE + "'"
					+ "\r\n"+ ", '"  + PLANT_CODE + "'"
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
