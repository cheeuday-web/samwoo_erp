package com.common;

import java.sql.*;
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

@WebServlet("/com/common/jvStoreFunction_AfterWF_TEA132_IUD")
public class jvStoreFunction_AfterWF_TEA132_IUD extends GenericServlet {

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
				query = "EXEC SP_WEB_STORE_FUNCTION_AfterWF_TEA132_IUD " 
				+ " '" + (String)jsonobj.get("EA_EXE_ID")				+	"'"
  				+ ",'" + (String)jsonobj.get("EABUS_NO") 			+ 	"'"
				+ "," +  jsonobj.get("GBN_CODE")						+	""
				+ "," +  jsonobj.get("EXE_SEQ")						+	""
				+ ",'" + jsonobj.get("ORDER_SEQ")						+	"'"
				+ ",'" + (String)jsonobj.get("EMPLOYEE_NO")			+	"'"
				+ ",'" + (String)jsonobj.get("DEPT_CODE")			+	"'"
				+ ",'" + (String)jsonobj.get("LEVEL_NAME")			+	"'"
				+ ",'" + (String)jsonobj.get("APP_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("ARBDEC_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("REPDEC_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("MULDEC_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("LAST_OWNER_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("LAST_CNFRMER_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("STAGE_NAME")			+	"'"
				+ ",'" + (String)jsonobj.get("ROLE_NAME")			+	"'"
				+ ",'" + (String)jsonobj.get("OPTION_NAME")			+	"'"
				+ ",'" + (String)jsonobj.get("ARRIVAL_TIME")			+	"'"
				+ ",'" + (String)jsonobj.get("EXE_TIME")			+	"'"
				+ ",'" + (String)jsonobj.get("OPEN_TIME")			+	"'"
				+ ",'" + (String)jsonobj.get("REFERENCER_VIEW_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("CONN_OFFICIAL_FLAG")			+	"'"
				+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
				+ ",'" + (String)jsonobj.get("OPTIME")			+	"'";
								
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
