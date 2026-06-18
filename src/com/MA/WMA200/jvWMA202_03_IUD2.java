package  com.MA.WMA200;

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

@WebServlet("/com/MA/WMA200/jvWMA202_03_IUD2")
public class jvWMA202_03_IUD2 extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		String query = "";
		String data;
		
		try {
			ServletContext sc = this.getServletContext();
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			//디테일 저장
			data = (String) request.getParameter("data");
			
			if (data != null) {
				JSONArray array = null;
				if (data.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(data);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (data.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(data);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
					JSONObject jsonobj = (JSONObject) iterator.next();
			
//					@FACTORY_CODE	VARCHAR(6)
//					, @ORDER_NO		VARCHAR(12)
//					, @DOCU_CODE	VARCHAR(15)
//					, @VIEW_SEQ		INT
//				    , @EMPLOYEE_NO	VARCHAR(10)
//				    , @VIEW_TIME	VARCHAR(12)
//				    , @VIEW_FLAG	VARCHAR(1)	= '1'
//				    , @JIKWI_NAME	VARCHAR(50)
//					, @IRU			VARCHAR(2)
					
					
					String sql  = "EXEC SP_WMA202_03_IUD2 "
						+ " '" + (String)jsonobj.get("FACTORY_CODE")	+	"'"
						+ ",'" + (String)jsonobj.get("DOCORDER_CODE")	+	"'"
						+ ", 0"
						+ ",'" + (String)jsonobj.get("EMPLOYEE_NO")	+	"'"
						+ ",'" + (String)jsonobj.get("VIEW_TIME")	+	"'"
						+ ",'" + (String)jsonobj.get("OPMAN_CODE")	+	"'"
						+ ",'" + (String)jsonobj.get("VIEW_FLAG")	+	"'"
						+ ",'" + (String)jsonobj.get("JIKWI_NAME")	+	"'"
						+ ",'" + (String)jsonobj.get("IUD")			+	"'"							
						;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();					
				}
			}
			
			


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