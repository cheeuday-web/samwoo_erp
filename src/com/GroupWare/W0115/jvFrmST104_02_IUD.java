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

@WebServlet("/com/GroupWare/W0115/jvFrmST104_02_IUD")
public class jvFrmST104_02_IUD extends HttpServlet {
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
					
					String CTRL_TYPE1 = "";
					if (jsonobj.get("CTRL_TYPE1") == null || jsonobj.get("CTRL_TYPE1").equals(null)) {
						CTRL_TYPE1 = "";
					} else {
						CTRL_TYPE1 = (String)jsonobj.get("CTRL_TYPE1");
					}
					
					String CTRL_TYPE2 = "";
					if (jsonobj.get("CTRL_TYPE2") == null || jsonobj.get("CTRL_TYPE2").equals(null)) {
						CTRL_TYPE2 = "";
					} else {
						CTRL_TYPE2 = (String)jsonobj.get("CTRL_TYPE2");
					}
					
					String CTRL_TYPE3 = "";
					if (jsonobj.get("CTRL_TYPE3") == null || jsonobj.get("CTRL_TYPE3").equals(null)) {
						CTRL_TYPE3 = "";
					} else {
						CTRL_TYPE3 = (String)jsonobj.get("CTRL_TYPE3");
					}
					
					String CTRL_TYPE4 = "";
					if (jsonobj.get("CTRL_TYPE4") == null || jsonobj.get("CTRL_TYPE4").equals(null)) {
						CTRL_TYPE4 = "";
					} else {
						CTRL_TYPE4 = (String)jsonobj.get("CTRL_TYPE4");
					}
					
					String CTRL_TYPE5 = "";
					if (jsonobj.get("CTRL_TYPE5") == null || jsonobj.get("CTRL_TYPE5").equals(null)) {
						CTRL_TYPE5 = "";
					} else {
						CTRL_TYPE5 = (String)jsonobj.get("CTRL_TYPE5");
					}
					
					String CTRL_TYPE6 = "";
					if (jsonobj.get("CTRL_TYPE6") == null || jsonobj.get("CTRL_TYPE6").equals(null)) {
						CTRL_TYPE6 = "";
					} else {
						CTRL_TYPE6 = (String)jsonobj.get("CTRL_TYPE6");
					}

					query = "EXEC SP_WEB_FrmST104_02_IUD " 	
	  						+ "'" +  (String)jsonobj.get("FACTORY_CODE") + "'"	
							+ ",'" + (String)jsonobj.get("PLANT_CODE")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CODE")	+	"'"
							+ ","  + jsonobj.get("CTRL_SEQ")	+	""
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION1")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION2")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION3")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION4")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION5")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CAPTION6")	+	"'"
							+ ",'" + CTRL_TYPE1	+	"'"
							+ ",'" + CTRL_TYPE2	+	"'"
							+ ",'" + CTRL_TYPE3	+	"'"
							+ ",'" + CTRL_TYPE4	+	"'"
							+ ",'" + CTRL_TYPE5	+	"'"
							+ ",'" + CTRL_TYPE6	+	"'"
							+ ",'" + (String)jsonobj.get("EMPLOYEE_NO")	+	"'"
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
