package  com.QC.WQC330;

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

@WebServlet("/com/QC/WQC330/jvWQC336_01_LIST")
public class jvWQC336_01_LIST extends GenericServlet {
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

			String REQ_TIME_FROM = request.getParameter("REQ_TIME_FROM").trim().replace("'", "''");
			String REQ_TIME_TO = request.getParameter("REQ_TIME_TO").trim().replace("'", "''");
			String SEARCH_INCONGRUITY_REQ_NO = request.getParameter("SEARCH_INCONGRUITY_REQ_NO").trim().replace("'", "''");
			String SEARCH_ITEM = request.getParameter("SEARCH_ITEM").trim().replace("'", "''");
			String SEARCH_TOTAL = request.getParameter("SEARCH_TOTAL").trim().replace("'", "''");
			
			String sql = "EXEC SP_WQC336_01_LIST"
					+ " '" + REQ_TIME_FROM + "'"
					+ ",'" + REQ_TIME_TO + "'"
					+ ",'" + SEARCH_INCONGRUITY_REQ_NO +	"'"
					+ ",'" + SEARCH_ITEM +	"'"
					+ ",'" + SEARCH_TOTAL +	"'"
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
