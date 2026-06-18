package com.CO.WCO200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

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

@WebServlet("/com/CO/WCO200/jvWCO201_03_IUD")
public class jvWCO201_03_IUD extends HttpServlet {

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
				
				String USE_YN = "N";
				if ((String)jsonobj.get("USE_YN").toString().replace("'", "''") == "true"){
					USE_YN = "Y";
	            }
				
				String MAIN_USE_YN = "N";
				if ((String)jsonobj.get("MAIN_USE_YN").toString().replace("'", "''") == "true"){
					MAIN_USE_YN = "Y";
	            }
				
				query = "EXEC SP_WCO201_03_IUD" 
					+ " '" + (String)jsonobj.get("SYS_ID")			+	"'"
	  				+ ",'" + (String)jsonobj.get("VD_SN") 			+ 	"'"
	  				+ ",'" + jsonobj.get("USR_SN") 					+ 	"'"
	  				+ ",'" + (String)jsonobj.get("VD_CD") 			+ 	"'"	
					+ ",'" +  (String)jsonobj.get("USR_NM")			+	"'"
					+ ",'" + (String)jsonobj.get("EMAIL")			+	"'"
					+ ",'" + (String)jsonobj.get("PHONE_NO")			+	"'"
					+ ",'" + (String)jsonobj.get("HP_NO")			+	"'"
					+ ",'" + USE_YN									+	"'"
					+ ",'" + MAIN_USE_YN							+	"'"
					+ ",'" + (String)jsonobj.get("REM")				+	"'"
					+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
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
