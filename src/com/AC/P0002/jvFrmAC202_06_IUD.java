package com.AC.P0002;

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

@WebServlet("/com/AC/P0002/jvFrmAC202_06_IUD")
public class jvFrmAC202_06_IUD extends GenericServlet {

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

				query = "EXEC SP_FrmAC202_06_IUD " 
						+	"/n" + " @ACT_CODE		= '" + (String)jsonobj.get("ACT_CODE").toString().replace("'", "''") + "'"
						+	"/n" + ",@COL_SEQ		= '" + (String)jsonobj.get("COL_SEQ").toString().replace("'", "''") + "'"		
						+	"/n" + ",@COL_NAME		= '" + (String)jsonobj.get("COL_NAME").toString().replace("'", "''") + "'"	
						+	"/n" + ",@COL_DESC		= '" + (String)jsonobj.get("COL_DESC").toString().replace("'", "''") + "'"	
						+	"/n" + ",@DEPT_DESC		= '" + (String)jsonobj.get("DEPT_DESC").toString().replace("'", "''") + "'"	
						+	"/n" + ",@AMT_LIMIT		= '" + (String)jsonobj.get("AMT_LIMIT").toString().replace("'", "''") + "'"	
						+	"/n" + ",@CONFIRM_DESC	= '" + (String)jsonobj.get("CONFIRM_DESC").toString().replace("'", "''") + "'"
						+	"/n" + ",@REMARK		= '" + (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'"		
						+	"/n" + ",@DELETE_FLAG	= '" + (String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''") + "'"	
						+	"/n" + ",@OPMAN_CODE	= '" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"	
						+	"/n" + ",@IUD			= '" + (String)jsonobj.get("IUD").toString().replace("'", "''") + "'"	
						;
								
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
