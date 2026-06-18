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

@WebServlet("/com/GroupWare/W0012/jvFrmBP111_01_IUD")
public class jvFrmBP111_01_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
			String allDay = "";
			String finishFlag = "0";
	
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
				
				String id = (String)jsonobj.get("id");
				if (jsonobj.get("IUD_FLAG").equals("2")) {
					id = ((String) jsonobj.get("id")).split("/")[1];
				}
				
				query = "EXEC SP_WEB_FrmBP111_01_IUD " 
				+ " '" + (String)jsonobj.get("OWNER_CODE")			+	"'"
  				+ ",'" + (String)jsonobj.get("parentId")	+ 	"'"
  				+ ",'" + id	+ 	"'"
  				+ ",'" + (String)jsonobj.get("RELATION_NAME")	+ 	"'"
  				+ ",'" + TITLE_VIEW_AUTHORITY_FLAG	+ 	"'"
  				+ ",'" + CNT_VIEW_AUTHORITY_FLAG	+ 	"'"
  				+ ",'" + TIME_VIEW_AUTHORITY_FLAG	+ 	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG1	+ 	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG2	+ 	"'"
  				+ ",'" + RELATION_VIEW_AUTHORITY_FLAG3	+ 	"'"
				+ ",'" + (String)jsonobj.get("BIGO")	+ 	"'"
  				+ ","  + jsonobj.get("VIEW_SEQ")	+ 	""
				+ ",'" + (String)jsonobj.get("IUD_FLAG")			+	"'"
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
