package  com.MA.WMA600;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA600/jvLOT_DRAW_05_LIST")
public class jvLOT_DRAW_05_LIST extends HttpServlet {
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
			
			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null){
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
            }	
			String RACK_NAME = "";
			if (request.getParameter("RACK_NAME") != null){
				RACK_NAME = request.getParameter("RACK_NAME").trim().replace("'", "''");
			}	
//			String MATERIAL_QUALITY = "";
//			if (request.getParameter("MATERIAL_QUALITY") != null){
//				MATERIAL_QUALITY = request.getParameter("MATERIAL_QUALITY").trim().replace("'", "''");
//			}	
//			String WL_NAME = "";
//			if (request.getParameter("WL_NAME") != null){
//				RACK_NAME = request.getParameter("WL_NAME").trim().replace("'", "''");
//			}	
			
			String sql = "EXEC SP_LOT_DRAW_05_LIST"
					+ "\r\n" + "    @WAREHOUSE_CODE		= '" + WAREHOUSE_CODE +	"'"
					+ "\r\n" + " ,  @RACK_NAME			= '" + RACK_NAME +	"'";
//					+ "\r\n" + " ,  @MATERIAL_QUALITY	= '" + MATERIAL_QUALITY +	"'"
//					+ "\r\n" + " ,  @WL_NAME			= '" + WL_NAME +	"'"
//					+ "\r\n" + " ,  @SPEC_Y_FROM		= " + request.getParameter("SPEC_Y_FROM") +	""
//					+ "\r\n" + " ,  @SPEC_Y_TO			= " + request.getParameter("SPEC_Y_TO") +	""
//					+ "\r\n" + " ,  @THICKNESS_FROM		= " + request.getParameter("THICKNESS_FROM") +	""
//					+ "\r\n" + " ,  @THICKNESS_TO		= " + request.getParameter("THICKNESS_TO") +	"";

			log.info(sql);
			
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
