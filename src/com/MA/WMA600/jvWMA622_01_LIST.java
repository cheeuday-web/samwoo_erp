package  com.MA.WMA600;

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

@WebServlet("/com/MA/WMA600/jvWMA622_01_LIST")
public class jvWMA622_01_LIST extends GenericServlet {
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
			String DATE = request.getParameter("DATE").trim().replace("'", "''");
			String SEARCH_NAME = request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			String ZERO_FLAG  = request.getParameter("ZERO_FLAG").trim().replace("'", "''");
			
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");
			String WAREHOUSE_TYPE = request.getParameter("WAREHOUSE_TYPE").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA622_01_LIST "
					+ "\r\n" + " '" + FACTORY_CODE +	"'"
					+ "\r\n" + ", '"  + DATE + "'"
					+ "\r\n" + ", '"  + SEARCH_NAME + "'"
					+ "\r\n" + ", '"  + MATERIAL_FLAG + "'"
					+ "\r\n" + ", '"  + WAREHOUSE_CODE + "'"
					+ "\r\n" + ", '"  + OPMAN_CODE + "'"
					+ "\r\n" + ", '"  + ZERO_FLAG + "'"
					+ "\r\n" + ", '"  + MATERIAL_CODE + "'"
					+ "\r\n" + ", '"  + MATERIAL_NAME + "'"
					+ "\r\n" + ", '"  + MATERIAL_SPEC + "'"
					+ "\r\n" + ", '"  + WAREHOUSE_TYPE + "'"
					+ "\r\n" + ", '"  + PLANT_CODE + "'"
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
