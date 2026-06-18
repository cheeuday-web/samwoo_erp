package com.GroupWare.W0012;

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

@WebServlet("/com/GroupWare/W0012/jvFrmBP109_05_IUD")
public class jvFrmBP109_05_IUD extends HttpServlet {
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

					String CUST_DEFAULT = "0";
					if ((String)jsonobj.get("CUST_DEFAULT").toString().replace("'", "''") == "true"){
						CUST_DEFAULT = "1";
					}

					String CON_SEQ = "";
					if (jsonobj.get("CON_SEQ") != null){
						CON_SEQ = (String)jsonobj.get("CON_SEQ").toString().replace("'", "''");
					}
					
					query = " EXEC SP_WEB_FrmBP109_05_IUD "
							+ "" + "'" 	+  (String)jsonobj.get("REG_DATE").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("REGMAN_CODE").toString().replace("'", "''") + "'" 
							+ "" + "," 	+  jsonobj.get("COL_SEQ")
							+ "" + "," 	+  jsonobj.get("SEQ")
							+ "" + ",'" +  CUST_DEFAULT + "'" 
							+ "" + ",'" +  (String)jsonobj.get("CHARGE_NAME").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("GRADE").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("DUTY").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("TEL1").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("TEL2").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("HP_TEL").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("EMAIL").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("FAX").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("JIKHAM").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("SEX_FLAG").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  CON_SEQ + "'" 
							+ "" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "" + ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''") + "'" ;
							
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
