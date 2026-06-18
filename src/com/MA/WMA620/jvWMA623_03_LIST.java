package  com.MA.WMA620;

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

@WebServlet("/com/MA/WMA620/jvWMA623_03_LIST")
public class jvWMA623_03_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password"));	// DBMS �궗�슜�옄 �븫�샇
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String SEARCH_DATE1 = request.getParameter("SEARCH_DATE1").trim().replace("'", "''");
			String SEARCH_DATE2 = request.getParameter("SEARCH_DATE2").trim().replace("'", "''");
			String SEARCH_NAME = request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			String ZERO_FLAG = request.getParameter("ZERO_FLAG").trim().replace("'", "''");
			String WAREHOUSE_TYPE = request.getParameter("WAREHOUSE_TYPE").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA623_03_LIST "
					+ "\r\n" + " @FACTORY_CODE = '" + FACTORY_CODE +	"'"
					+ "\r\n"+ ", @SEARCH_DATE1 = '"  + SEARCH_DATE1 + "'"
					+ "\r\n"+ ", @SEARCH_DATE2 = '"  + SEARCH_DATE2 + "'"
					+ "\r\n"+ ", @SEARCH_NAME = '"  + SEARCH_NAME + "'"
					+ "\r\n"+ ", @MATERIAL_FLAG = '"  + MATERIAL_FLAG + "'"
					+ "\r\n"+ ", @WAREHOUSE_CODE = '"  + WAREHOUSE_CODE + "'"
					+ "\r\n"+ ", @OPMAN_CODE = '"  + OPMAN_CODE + "'"
					+ "\r\n"+ ", @ZERO_FLAG = '"  + ZERO_FLAG + "'"
					+ "\r\n" + ", @WAREHOUSE_TYPE = '"  + WAREHOUSE_TYPE + "'"
					+ "\r\n" + ", @PLANT_CODE = '"  + PLANT_CODE + "'"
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
