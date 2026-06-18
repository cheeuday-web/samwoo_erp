package com.GroupWare.W0115;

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

@WebServlet("/com/GroupWare/W0115/jvFrmST104_01_IUD")
public class jvFrmST104_01_IUD extends HttpServlet {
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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") == null || jsonobj.get("FACTORY_CODE").equals(null)) {
						FACTORY_CODE = "";
					} else {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE");
					}
					
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") == null || jsonobj.get("PLANT_CODE").equals(null)) {
						PLANT_CODE = "";
					} else {
						PLANT_CODE = (String)jsonobj.get("PLANT_CODE");
					}
					
					String SYSTEM_CODE = "";
					if (jsonobj.get("SYSTEM_CODE") == null || jsonobj.get("SYSTEM_CODE").equals(null)) {
						SYSTEM_CODE = "";
					} else {
						SYSTEM_CODE = (String)jsonobj.get("SYSTEM_CODE");
					}

					String FORM_ID = "";
					if (jsonobj.get("FORM_ID") == null || jsonobj.get("FORM_ID").equals(null)) {
						FORM_ID = "";
					} else {
						FORM_ID = (String)jsonobj.get("FORM_ID");
					}
					
					String EXT_FLAG = "0";
					if ((String)jsonobj.get("EXT_FLAG").toString().replace("'", "''") == "true"){
						EXT_FLAG = "1";
		            }
					
					String SET_TYPE = "";
					if (jsonobj.get("SET_TYPE") == null || jsonobj.get("SET_TYPE").equals(null)) {
						SET_TYPE = "";
					} else {
						SET_TYPE = (String)jsonobj.get("SET_TYPE");
					}
					
					String DELETE_FLAG = "";
					if (jsonobj.get("DELETE_FLAG") == null || jsonobj.get("DELETE_FLAG").equals(null)) {
						DELETE_FLAG = "";
					} else {
						DELETE_FLAG = (String)jsonobj.get("DELETE_FLAG");
					}
					
					query = "EXEC SP_WEB_FrmST104_01_IUD " 	
	  						+ "'" +  FACTORY_CODE + "'"	
							+ ",'" + PLANT_CODE	+	"'"
							+ ",'" + (String)jsonobj.get("parentId")	+	"'"
							+ ",'" + (String)jsonobj.get("id")	+	"'"
							+ ",'" + (String)jsonobj.get("NAME").toString().replace("'", "''")	+	"'"
							+ ",'" + SYSTEM_CODE	+	"'"
							+ ",'" + FORM_ID	+	"'"
							+ ",'" + EXT_FLAG	+	"'"
							+ "," +  jsonobj.get("VIEW_SEQ")	+	""
							+ ",'" + SET_TYPE	+	"'"
							+ ",'" + DELETE_FLAG	+	"'"
							+ ",'" + (String)jsonobj.get("EMPLOYEE_NO")	+	"'"
							+ ",'" + (String)jsonobj.get("IUD_FLAG")	+	"'"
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
