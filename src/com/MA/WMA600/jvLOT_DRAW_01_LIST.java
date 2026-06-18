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
@WebServlet("/com/MA/WMA600/jvLOT_DRAW_01_LIST")
public class jvLOT_DRAW_01_LIST extends HttpServlet {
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
			String LOT_NAME = "";
			if (request.getParameter("LOT_NAME") != null){
				LOT_NAME = request.getParameter("LOT_NAME").trim().replace("'", "''");
			}	
			
			String RACK_NUMBER = "";
			if (request.getParameter("RACK_NUMBER") != null){
				RACK_NUMBER = request.getParameter("RACK_NUMBER").trim().replace("'", "''");
			}	
			String FLAG = "0";
			if (request.getParameter("FLAG") != null){
				FLAG = request.getParameter("FLAG").trim().replace("'", "''");
			}	
			
			String sql = "EXEC SP_LOT_DRAW_01_LIST"
					+ "\r\n " + " @WAREHOUSE_CODE='" + WAREHOUSE_CODE +	"'"
					+ "\r\n " + " , @LOT_NAME='" + LOT_NAME +	"'"
					+ "\r\n" + " , @RACK_NUMBER ='" + RACK_NUMBER +	"'"
					+ "\r\n" + " , @FLAG ='" + FLAG +	"'";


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
