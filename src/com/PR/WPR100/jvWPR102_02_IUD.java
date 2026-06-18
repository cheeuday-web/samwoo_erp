package com.PR.WPR100;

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

@WebServlet("/com/PR/WPR100/jvWPR102_02_IUD")
public class jvWPR102_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		String OPMAN_CODE;
		
		JSONArray itemList = new JSONArray();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password")); // DBMS �궗�슜�옄 �븫�샇

			request.setCharacterEncoding("UTF-8"); // UTF-8 濡� �씤肄붾뵫�빐�꽌 媛��졇�삩�떎.

			data = (String) request.getParameter("data");
			
			OPMAN_CODE = (String) request.getParameter("OPMAN_CODE");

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
					
					String LAST_FLAG = "0";
					if ((String)jsonobj.get("LAST_FLAG").toString().replace("'", "''") == "true"){
						LAST_FLAG = "1";
		            }
					
					String OUTORDER_FLAG = "0";
					if ((String)jsonobj.get("OUTORDER_FLAG").toString().replace("'", "''") == "true"){
						OUTORDER_FLAG = "1";
		            }
					
					String INSPECT_FLAG = "0";
					if ((String)jsonobj.get("INSPECT_FLAG").toString().replace("'", "''") == "true"){
						INSPECT_FLAG = "1";
		            }
					
					if(jsonobj.get("IUD")!=null) {

						query = "EXEC SP_WPR102_02_IUD " 
								+ "'"  +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ ",'" + (String)jsonobj.get("WORKORDER_CODE").toString().replace("'", "''")	+	"'"	
								+ ", " + jsonobj.get("WORKORDER_SEQ") + ""
								+ ", " + jsonobj.get("WORK_SEQ") + ""
								+ ",'" + (String)jsonobj.get("WORK_CODE").toString().replace("'", "''") + "'"							
								+ ",'" + LAST_FLAG + "'"							
								+ ",'" + OUTORDER_FLAG + "'"							
								+ ",'" + INSPECT_FLAG + "'"	
								+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
								+ ",'" + (String)jsonobj.get("IUD")	+	"'"
				  				+ ","  + jsonobj.get("PROD_RATIO") + "";
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
					}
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