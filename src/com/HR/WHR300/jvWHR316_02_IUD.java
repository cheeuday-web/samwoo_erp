package com.HR.WHR300;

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

@WebServlet("/com/HR/WHR300/jvWHR316_02_IUD")
public class jvWHR316_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String sql = "";
		String data;
		String FACTORY_CODE;
		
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
			
			FACTORY_CODE = (String) request.getParameter("FACTORY_CODE");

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
					
					String HD_DATE = "";
					if (jsonobj.get("HD_DATE") != null) {
						HD_DATE = (String)jsonobj.get("HD_DATE").toString().replace("'", "''");
					}
					
					String HD_GBN = "";
					if (jsonobj.get("HD_GBN_CODE") != null) {
						HD_GBN = (String)jsonobj.get("HD_GBN_CODE").toString().replace("'", "''");
					}
					
					String CHUL_GBN1 = "";
					if (jsonobj.get("CHUL_GBN1") != null) {
						CHUL_GBN1 = (String)jsonobj.get("CHUL_GBN1").toString().replace("'", "''");
					}
					
					String CHUL_GBN2 = "";
					if (jsonobj.get("CHUL_GBN2") != null) {
						CHUL_GBN2 = (String)jsonobj.get("CHUL_GBN2").toString().replace("'", "''");
					}
					
					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
						BIGO = (String)jsonobj.get("BIGO").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String IRU = "";
					if (jsonobj.get("IRU") != null) {
						IRU = (String)jsonobj.get("IRU").toString().replace("'", "''");
					}

					sql = "EXEC SP_WHR316_02_IUD " 
					+ "\r\n" + "@FACTORY_CODE='" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")+ "',"
					+ "\r\n" + "@HD_DATE='" + HD_DATE + "',"
					+ "\r\n" + "@HD_GBN='" + HD_GBN + "',"
					+ "\r\n" + "@CHUL_GBN1='" + CHUL_GBN1 + "',"
					+ "\r\n" + "@CHUL_GBN2='" + CHUL_GBN2 + "',"
					+ "\r\n" + "@BIGO='" + BIGO + "',"
					+ "\r\n" + "@OPMAN_CODE='" + OPMAN_CODE + "',"
					+ "\r\n" + "@IRU='" + (String)jsonobj.get("IRU").toString().replace("'", "''")+ "'"
	  						;
							
					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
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
