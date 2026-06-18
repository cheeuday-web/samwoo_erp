package  com.MA.WMA100;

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

@WebServlet("/com/MA/WMA100/jvWMA126_01_LIST")
public class jvWMA126_01_LIST extends GenericServlet {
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
			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");	
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");	
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");	
			String ITEM_GBN = request.getParameter("ITEM_GBN").trim().replace("'", "''");	
			String ITEM_KIND1 = request.getParameter("ITEM_KIND1").trim().replace("'", "''");	
			String ITEM_KIND2 = request.getParameter("ITEM_KIND2").trim().replace("'", "''");	
			String QUILITY_C001 = request.getParameter("QUILITY_C001").trim().replace("'", "''");
			String DB_TYPE_C005 = request.getParameter("DB_TYPE_C005").trim().replace("'", "''");	
			String DELETE_FLAG = request.getParameter("DELETE_FLAG").trim().replace("'", "''");	
			String SAFE_INVOICE_FLAG = request.getParameter("SAFE_INVOICE_FLAG").trim().replace("'", "''");
			
//			String VIEW_OPTION = request.getParameter("VIEW_OPTION").trim().replace("'", "''");		
//			String IYEAR = request.getParameter("IYEAR").trim().replace("'", "''");	
			String sql = "EXEC SP_WMA126_01_LIST"					
					+ " '" + MATERIAL_FLAG + "'"	
					+ ",'" + MATERIAL_CODE + "'"	
					+ ",'" + MATERIAL_NAME + "'"
					+ ",'" + MATERIAL_SPEC + "'"	
					+ ",'" + ITEM_GBN +	"'"
					+ ",'" + ITEM_KIND1 + "'"	
					+ ",'" + ITEM_KIND2 +	"'"
					+ ",'" + QUILITY_C001 +	"'"	
					+ ",'" + DB_TYPE_C005 +	"'"
					+ ",'" + DELETE_FLAG +	"'"
					+ ",'" + SAFE_INVOICE_FLAG +	"'"
					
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
