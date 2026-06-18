package  com.MA.WMA500;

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

@WebServlet("/com/MA/WMA500/jvWMA502_01_LIST")
public class jvWMA502_01_LIST extends GenericServlet {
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

			String FACTORY_CODE		= request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String TARGET_YEAR 		= request.getParameter("TARGET_DATE").trim().replace("'", "''");
			String MATERIAL_CODE 	= request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME 	= request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String MATERIAL_SPEC 	= request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");
			String SEARCH_NAME 		= request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			String PLANT_CODE 		= request.getParameter("PLANT_CODE").trim().replace("'", "''");
			String MATERIAL_FLAG 	= request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String WAREHOUST_OUT 	= request.getParameter("WAREHOUST_OUT").trim().replace("'", "''");
			String WAREHOUST_IN 	= request.getParameter("WAREHOUST_IN").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA502_01_LIST "
					+ "\r\n" + " '" + FACTORY_CODE + "'"
					+ "\r\n" + ", '" + TARGET_YEAR + "'"
					+ "\r\n" + ", '" + MATERIAL_CODE + "'"
					+ "\r\n" + ", '" + MATERIAL_NAME + "'"
					+ "\r\n" + ", '" + MATERIAL_SPEC + "'"
					+ "\r\n" + ", '" + SEARCH_NAME + "'"
					+ "\r\n" + ", '" + PLANT_CODE + "'"
					+ "\r\n" + ", '" + MATERIAL_FLAG + "'"
					+ "\r\n" + ", '" + WAREHOUST_OUT + "'"
					+ "\r\n" + ", '" + WAREHOUST_IN + "'"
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
