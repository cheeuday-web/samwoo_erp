package com.GroupWare.W0012;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;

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

@WebServlet("/com/GroupWare/W0012/jvFrmBP109_02_IUD")
public class jvFrmBP109_02_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
	
			JSONArray itemList = new JSONArray();
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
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
			while (iterator.hasNext())
			{
				JSONObject jsonobj = (JSONObject) iterator.next();	
				
				String TITLE_VIEW_AUTHORITY_FLAG = "0";
				if ((String)jsonobj.get("TITLE_VIEW_AUTHORITY_FLAG").toString().replace("'", "''") == "true"){
					TITLE_VIEW_AUTHORITY_FLAG = "1";
	            }
				
				String CNT_VIEW_AUTHORITY_FLAG = "0";
				if ((String)jsonobj.get("CNT_VIEW_AUTHORITY_FLAG").toString().replace("'", "''") == "true"){
					CNT_VIEW_AUTHORITY_FLAG = "1";
	            }
				
				String TIME_VIEW_AUTHORITY_FLAG = "0";
				if ((String)jsonobj.get("TIME_VIEW_AUTHORITY_FLAG").toString().replace("'", "''") == "true"){
					TIME_VIEW_AUTHORITY_FLAG = "1";
	            }
				
				String RELATION_VIEW_AUTHORITY_FLAG1 = "0";
				if ((String)jsonobj.get("RELATION_VIEW_AUTHORITY_FLAG1").toString().replace("'", "''") == "true"){
					RELATION_VIEW_AUTHORITY_FLAG1 = "1";
	            }
				
				String RELATION_VIEW_AUTHORITY_FLAG2 = "0";
				if ((String)jsonobj.get("RELATION_VIEW_AUTHORITY_FLAG2").toString().replace("'", "''") == "true"){
					RELATION_VIEW_AUTHORITY_FLAG2 = "1";
	            }
				
				String RELATION_VIEW_AUTHORITY_FLAG3 = "0";
				if ((String)jsonobj.get("RELATION_VIEW_AUTHORITY_FLAG3").toString().replace("'", "''") == "true"){
					RELATION_VIEW_AUTHORITY_FLAG3 = "1";
	            }
				
				String SHARE_VIEW_FLAG = "0";
				if (jsonobj.get("SHARE_VIEW_FLAG") != null) {
					SHARE_VIEW_FLAG = (String)jsonobj.get("SHARE_VIEW_FLAG");
				}
				
				String SHARE_VIEW_REJECT_COMMENT = "";
				if (jsonobj.get("SHARE_VIEW_REJECT_COMMENT") != null) {
					SHARE_VIEW_REJECT_COMMENT = (String)jsonobj.get("SHARE_VIEW_REJECT_COMMENT");
				}
				
				query = "EXEC SP_WEB_FrmBP109_02_IUD " 
				+ " '" + (String)jsonobj.get("REG_DATE")			+	"'"
  				+ ",'" + (String)jsonobj.get("REGMAN_CODE") 	+ 	"'"
				+ "," +  jsonobj.get("COL_SEQ")		+	""
				+ ",'" + (String)jsonobj.get("SHAREMAN_CODE")			+	"'"
				+ "," +  jsonobj.get("REPEAT_CODE")		+	""
				+ ",'" + TITLE_VIEW_AUTHORITY_FLAG			+	"'"
				+ ",'" + CNT_VIEW_AUTHORITY_FLAG			+	"'"
				+ ",'" + TIME_VIEW_AUTHORITY_FLAG			+	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG1	+ 	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG2	+ 	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG3	+ 	"'"
				+ ",'" + (String)jsonobj.get("BIGO").toString().replace("'", "''")			+	"'"
				+ ",'" + (String)jsonobj.get("RELATION_CODE")			+	"'"
				+ ",'" + SHARE_VIEW_FLAG		+	"'"
				+ ",'" + SHARE_VIEW_REJECT_COMMENT			+	"'"
				+ ",'" + (String)jsonobj.get("IUD")			+	"'";
								
				System.out.println(query);		
				
				stmt = conn.prepareStatement(query);
				
				stmt.execute();				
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
			tempJson.put("success", true);
			tempJson.put("message", "Error message goes here.");
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();

	}
}
