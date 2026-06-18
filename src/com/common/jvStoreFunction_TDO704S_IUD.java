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

@WebServlet("/com/common/jvStoreFunction_TDO704S_IUD")
public class jvStoreFunction_TDO704S_IUD extends GenericServlet {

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
				
				String GUBUN = "02";
				if (jsonobj.get("GUBUN") != null) {
					GUBUN = (String)jsonobj.get("GUBUN");
				}

				String VALID_DATE = "";
				if (jsonobj.get("VALID_DATE") != null) {
					VALID_DATE = (String)jsonobj.get("VALID_DATE");
				}
				
				query = "EXEC SP_WEB_STORE_FUNCTION_TDO704S_IUD " 
						+ " '" + (String)jsonobj.get("DOCU_CODE")			+	"'"
		  				+ ",'" + (String)jsonobj.get("DOCU_NAME") 			+ 	"'"
  						+ ",'" + (String)jsonobj.get("DOCU_DESC") 			+ 	"'"
  		  				+ ",'" + (String)jsonobj.get("COL_SEQ") 			+ 	"'"
						+ ",'" + (String)jsonobj.get("REG_DEPT")			+	"'"
						+ ",'" + (String)jsonobj.get("REG_CODE")			+	"'"
						+ ",'" + (String)jsonobj.get("REG_JIKWI")			+	"'"
						+ ",'" + (String)jsonobj.get("REG_DATE")			+	"'"
						+ ",'" + (String)jsonobj.get("FILE_NAME")			+	"'"
						+ ","  + jsonobj.get("FILE_SIZE")					+	""
						+ ",'" + (String)jsonobj.get("FILE_EXT")			+	"'"
						+ ",'" + (String)jsonobj.get("AUTHORITY_VIEW")		+	"'"
						+ ",'" + (String)jsonobj.get("AUTHORITY_DOWN")		+	"'"
						+ ",'" + (String)jsonobj.get("DELETE_FLAG")			+	"'"
						+ ","  + jsonobj.get("VERSION")						+	""
						+ ",'" + GUBUN										+	"'"
						+ ",'" + VALID_DATE										+	"'"
						+ ",'" + (String)jsonobj.get("IUD")					+	"'";
								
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
