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

@WebServlet("/com/MA/WMA300/jvWMA302_01_LIST")
public class jvWMA302_01_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// 
					sc.getInitParameter("password"));	// DBMS 
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String FROM_DATE = request.getParameter("FROM_DATE").trim().replace("'", "''");
			String TO_DATE = request.getParameter("TO_DATE").trim().replace("'", "''");		
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String CUSTOMER_CODE = request.getParameter("CUSTOMER_CODE").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			
			String FAKE_INPUT_NO = request.getParameter("FAKE_INPUT_NO").trim().replace("'", "''");
			String ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			String PURCHASE_REQ_NO = request.getParameter("PURCHASE_REQ_NO").trim().replace("'", "''");
			String ORDER_EMP_NAME = request.getParameter("ORDER_EMP_NAME").trim().replace("'", "''");
			
			String PURCHASE_REQ_NAME = request.getParameter("PURCHASE_REQ_NAME").trim().replace("'", "''");
			String WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA302_01_LIST "
					+ "\r\n" + " '" + FACTORY_CODE + "'"
					+ "\r\n" + ", '" + MATERIAL_NAME + "'"
					+ "\r\n" + ", '" + FROM_DATE +	"'"
					+ "\r\n" + ", '" + TO_DATE + "'"		
					+ "\r\n" + ", '" + CUSTOMER_CODE + "'"
					+ "\r\n" + ", '" + PURCHASE_REQ_NO + "'"
					+ "\r\n" + ", '" + ORDER_NO + "'"
					+ "\r\n" + ", '" + FAKE_INPUT_NO + "'"
					+ "\r\n" + ", '" + ORDER_EMP_NAME + "'"
					+ "\r\n" + ", '" + WAREHOUSE_CODE + "'"
					+ "\r\n" + ", '" + PURCHASE_REQ_NAME + "'"
					+ "\r\n" + ", '" + OPMAN_CODE + "'" 
					;
			
			System.out.println(sql);
			rs = stmt.executeQuery(sql);
			
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
//					System.out.println(rm.getColumnName(nCount));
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
