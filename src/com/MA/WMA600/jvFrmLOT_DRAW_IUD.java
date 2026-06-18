package com.MA.WMA600;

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

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA600/jvFrmLOT_DRAW_IUD")
public class jvFrmLOT_DRAW_IUD extends HttpServlet {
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
				String RACK_NAME = "";
				if (request.getParameter("RACK_NAME") != null){
					RACK_NAME = request.getParameter("RACK_NAME").trim().replace("'", "''");
				}	
				log.info(RACK_NAME + "RACK_NAME");
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					query = " EXEC SP_LOT_DRAW_01_IUD"
							+ "\r\n" + "@WAREHOUSE_CODE	 =  '" +  (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@FACTORY_CODE		 =  '" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@RACK_ID		 =  '" +  (String)jsonobj.get("RACK_ID").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@RACK_NAME		 =  '" +  (String)jsonobj.get("RACK_NAME").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LOT_X		 = '" +  (String)jsonobj.get("LOT_X").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LOT_Y		 = '" +  (String)jsonobj.get("LOT_Y").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LOT_START_X = '" +  jsonobj.get("LOT_START_X") + "'" 
							+ "\r\n" + ",@LOT_START_Y = '" + jsonobj.get("LOT_START_Y")+ "'" 
							+ "\r\n" + ",@LOT_INFO	 = '" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@COLOR	 = '" + (String)jsonobj.get("COLOR").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LOT_NAME	 = '" + RACK_NAME + "'" 
							+ "\r\n" + ",@RACK_NUMBER	 = '" + (String)jsonobj.get("RACK_NUMBER").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LOT_ROW	 = '" + (String)jsonobj.get("LOT_ROW").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@LAYER	 = '" + (String)jsonobj.get("LAYER").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@WIDTH	 = '" + (String)jsonobj.get("WIDTH").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@HEIGHT	 = '" + (String)jsonobj.get("HEIGHT").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@UPDOWN_FLAG	 = '" + (String)jsonobj.get("UPDOWN_FLAG").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@OPMAN_CODE	 = '" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@IRU = '" +  (String)jsonobj.get("IRU").toString().replace("'", "''") + "'" ;
						
					log.info(query);
					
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
