package com.CO.WCO100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/CO/WCO100/jvF_CO_101_02_IUD")
public class jvF_CO_101_02_IUD extends HttpServlet {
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
					
					String SYS_ID = "TEST";
					if (jsonobj.get("SYS_ID") != null) {
						SYS_ID = (String)jsonobj.get("SYS_ID").toString().replace("'", "''");
					}String COMP_CD = "C100";
					if (jsonobj.get("COMP_CD") != null) {
						COMP_CD = (String)jsonobj.get("COMP_CD").toString().replace("'", "''");
					}String LANG_CD = "ko_KR";
					if (jsonobj.get("LANG_CD") != null) {
						LANG_CD = (String)jsonobj.get("LANG_CD").toString().replace("'", "''");
					}
					
					String ORGIN_CODE_ID2 = "";
					if (jsonobj.get("ORGIN_CODE_ID2") != null) {
						ORGIN_CODE_ID2 = (String)jsonobj.get("CODE_ID2").toString().replace("'", "''");
					}
					
					String USE_YN = "N";
					if(jsonobj.get("USE_YN").toString().equals("true")) {
						USE_YN = "Y";
					}
					int TAT = 0;
					if(jsonobj.get("TAT") != null) {
						TAT = Integer.parseInt(jsonobj.get("TAT").toString());
					}

					query = "EXEC SP_WEB_F_CO_101_02_IUD " 
							+ "'" +  (String)jsonobj.get("CODE_ID1").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("CODE_ID2").toString().replace("'", "''")	+	"'"	
							+ ",'" + ORGIN_CODE_ID2	+	"'"	
							+ ",N'" + (String)jsonobj.get("CODE_NAME_ABBR").toString().replace("'", "''")	+	"'"
	  						+ ",N'" + (String)jsonobj.get("CODE_NAME_FULL").toString().replace("'", "''") + "'"
	  						+ ",'" + (String)jsonobj.get("UP_LEVEL_CODE2").toString().replace("'", "''") + "'"
  	  						+ ",'" + (String)jsonobj.get("UP_LEVEL_FLAG").toString().replace("'", "''") + "'"
	  						+ ",N'" + (String)jsonobj.get("ETC").toString().replace("'", "''") + "'"
  							+ ","  + jsonobj.get("VIEW_SEQ")	
  							+ ",'" + USE_YN	+	"'"	
  							+ ",'" + (String)jsonobj.get("FLAG").toString().replace("'", "''") + "'"
  							+ ", " + TAT	
  							
  		  	  				+ ",'" + SYS_ID + "'"
  		  	  	  			+ ",'" + COMP_CD + "'"
  		  	  	  	  		+ ",'" + LANG_CD + "'"
  		  	  	  	  		
  	  						+ ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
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
