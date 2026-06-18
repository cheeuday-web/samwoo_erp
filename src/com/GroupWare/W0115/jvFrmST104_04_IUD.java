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

@WebServlet("/com/GroupWare/W0115/jvFrmST104_04_IUD")
public class jvFrmST104_04_IUD extends HttpServlet {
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
					
					String CTRL_ITEM1 = "";
					if (jsonobj.get("CTRL_ITEM1") == null || jsonobj.get("CTRL_ITEM1").equals(null)) {
						CTRL_ITEM1 = "";
					} else {
						CTRL_ITEM1 = (String)jsonobj.get("CTRL_ITEM1").toString().replace("'", "''");
					}
					
					String CTRL_ITEM2 = "";
					if (jsonobj.get("CTRL_ITEM2") == null || jsonobj.get("CTRL_ITEM2").equals(null)) {
						CTRL_ITEM2 = "";
					} else {
						CTRL_ITEM2 = (String)jsonobj.get("CTRL_ITEM2").toString().replace("'", "''");
					}
					
					String CTRL_ITEM3 = "";
					if (jsonobj.get("CTRL_ITEM3") == null || jsonobj.get("CTRL_ITEM3").equals(null)) {
						CTRL_ITEM3 = "";
					} else {
						CTRL_ITEM3 = (String)jsonobj.get("CTRL_ITEM3").toString().replace("'", "''");
					}
					
					String CTRL_ITEM4 = "";
					if (jsonobj.get("CTRL_ITEM4") == null || jsonobj.get("CTRL_ITEM4").equals(null)) {
						CTRL_ITEM4 = "";
					} else {
						CTRL_ITEM4 = (String)jsonobj.get("CTRL_ITEM4").toString().replace("'", "''");
					}
					
					String CTRL_ITEM5 = "";
					if (jsonobj.get("CTRL_ITEM5") == null || jsonobj.get("CTRL_ITEM5").equals(null)) {
						CTRL_ITEM5 = "";
					} else {
						CTRL_ITEM5 = (String)jsonobj.get("CTRL_ITEM5").toString().replace("'", "''");
					}
					
					String CTRL_ITEM6 = "";
					if (jsonobj.get("CTRL_ITEM6") == null || jsonobj.get("CTRL_ITEM6").equals(null)) {
						CTRL_ITEM6 = "";
					} else {
						CTRL_ITEM6 = (String)jsonobj.get("CTRL_ITEM6").toString().replace("'", "''");
					}

					query = "EXEC SP_WEB_FrmST104_04_IUD " 	
	  						+ "'" +  (String)jsonobj.get("FACTORY_CODE") + "'"	
							+ ",'" + (String)jsonobj.get("PLANT_CODE")	+	"'"
							+ ",'" + (String)jsonobj.get("CTRL_CODE")	+	"'"
							+ ","  + jsonobj.get("CTRL_SEQ")	+	""
							+ ","  + jsonobj.get("ROW_SEQ")	+	""
							+ ",'" + CTRL_ITEM1	+	"'"
							+ ",'" + CTRL_ITEM2	+	"'"
							+ ",'" + CTRL_ITEM3	+	"'"
							+ ",'" + CTRL_ITEM4	+	"'"
							+ ",'" + CTRL_ITEM5	+	"'"
							+ ",'" + CTRL_ITEM6	+	"'"
							+ ","  + jsonobj.get("VIEW_SEQ")	+	""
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
