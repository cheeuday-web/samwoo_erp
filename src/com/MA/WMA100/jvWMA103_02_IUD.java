package  com.MA.WMA100;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/com/MA/WMA100/jvWMA103_02_IUD")
public class jvWMA103_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password")); // DBMS �궗�슜�옄 �븫�샇

			request.setCharacterEncoding("UTF-8"); // UTF-8 濡� �씤肄붾뵫�빐�꽌 媛��졇�삩�떎.
			
			//硫붿씤�뀒�씠釉� ���옣
			System.out.println((String)request.getParameter("FACTORY_CODE"));
			System.out.println((String)request.getParameter("PURCHASE_REQ_NO").toString().trim().replace("'", "''"));
			System.out.println((String)request.getParameter("REQ_DATE").trim().replace("-", ""));
			System.out.println((String)request.getParameter("REQ_EMP_CODE").toString().trim().replace("'", "''"));
			System.out.println((String)request.getParameter("REQ_DEPT_CODE").toString().trim().replace("'", "''"));
			System.out.println((String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''"));
			System.out.println((String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''"));
			System.out.println((String)request.getParameter("IUD"));
			
			String sql  = "EXEC SP_WMA103_02_IUD " 
					+ " '"  + (String)request.getParameter("FACTORY_CODE") + "'"	
					+ ", '" + (String)request.getParameter("PURCHASE_REQ_NO").toString().trim().replace("'", "''")	 + "'"	
					+ ", '" + (String)request.getParameter("REQ_DATE").trim().replace("-", "")	 + "'"	
	  				+ ", '" + (String)request.getParameter("REQ_EMP_CODE").toString().trim().replace("'", "''")	 + "'"	
	  				+ ", '" + (String)request.getParameter("REQ_DEPT_CODE").toString().trim().replace("'", "''")	 + "'"	
	  				+ ", '" + (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''")	 + "'"	
	  		  		+ ", '" + (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''")	 + "'"	
					+ ",'" + (String)request.getParameter("IUD")	+	"'";
					
			
			System.out.println(sql);
			
			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");

			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}