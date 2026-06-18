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

@WebServlet("/com/MA/WMA100/jvWMA173_01_IUD")
public class jvWMA173_01_IUD extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		JSONArray itemList = new JSONArray();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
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

					String DELETE_FLAG = "0";
					if(jsonobj.get("DELETE_FLAG").toString().replace("'", "''") == "true") {
						DELETE_FLAG = "1";
					}
					String SUBUL_USE_FLAG = "0";
					if(jsonobj.get("SUBUL_USE_FLAG").toString().replace("'", "''") == "true") {
						SUBUL_USE_FLAG = "1";
					}
					query = "EXEC SP_WMA173_01_IUD " 	
						+ "\r\n" + "@GBN_CODE		= '"  + jsonobj.get("GBN_CODE").toString().replace("'", "''") + "'"
						+ "\r\n" + ", @GBN_NAME		= '"  + jsonobj.get("GBN_NAME").toString().replace("'", "''") + "'"
						+ "\r\n" + ", @DELETE_FLAG	= '"  + DELETE_FLAG + "'"
						+ "\r\n" + ", @VIEW_SEQ		= "  + jsonobj.get("VIEW_SEQ")
						+ "\r\n" + ", @TAC_CODE		= '"  + jsonobj.get("TAC_CODE").toString().replace("'", "''") + "'"
						+ "\r\n" + ", @TAC_CODE_EXP	= '"  + jsonobj.get("TAC_CODE_EXP").toString().replace("'", "''") + "'"
						+ "\r\n" + ", @IRU 			= '"  + jsonobj.get("IRU").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @SUBUL_USE_FLAG	= '"  + SUBUL_USE_FLAG + "'"
						+ "\r\n" + ", @OPMAN_CODE		= '"  + jsonobj.get("OPMAN_CODE") + "'"
	  				;

					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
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
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", "false");
			tempJson.put("message", "Error message goes here.");
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();
	}
}
