package com.common.window;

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

@WebServlet("/com/common/window/jvFrmSY102_Window_IUD2")
public class jvFrmSY102_Window_IUD2 extends HttpServlet {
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

					query = "EXEC SP_WEB_FrmSY102_Window_IUD2 " 
							+ "'" +  (String)jsonobj.get("MOCODE")	+	"'"
							+ ",'" + (String)jsonobj.get("MOCODE2") + "'"
							+ ",'" + (String)jsonobj.get("id") + "'"
							+ ",N'" + (String)jsonobj.get("PNAME") + "'"
							+ ",N'" + (String)jsonobj.get("PNAME_EN") + "'"
							+ ",'" + (String)jsonobj.get("PKIND")	+	"'"
							+ ",'" + (String)jsonobj.get("PETC")	+	"'"
							+ ",'" + (String)jsonobj.get("viewType")	+	"'"
							+ "," +  jsonobj.get("SEQ")	+	""
							+ ",'" + (String)jsonobj.get("WORK_FLAG")	+	"'"
							+ ",'" + (String)jsonobj.get("USE_FLAG")	+	"'"
							+ ",'" + (String)jsonobj.get("GROUP_FLAG")	+	"'"
							+ ",'" + (String)jsonobj.get("DEPTH")	+	"'"
							+ ",'" + (String)jsonobj.get("FACTORY_CODE")	+	"'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE")	+	"'"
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
