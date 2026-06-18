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

@WebServlet("/com/PR/WPR100/jvWPR101_01_IUD")
public class jvWPR101_01_IUD extends HttpServlet {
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
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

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
					
					/*String USE_FLAG = "0";
					if ((String)jsonobj.get("USE_FLAG").toString().replace("'", "''") == "true"){
						USE_FLAG = "1";
		            }*/
					String OUTORDER_FLAG = "0";
					if ((String)jsonobj.get("OUTORDER_FLAG").toString().replace("'", "''") == "true"){
						OUTORDER_FLAG = "1";
		            }
					String PUR_OUTORDER_FLAG = "0";
					if ((String)jsonobj.get("PUR_OUTORDER_FLAG").toString().replace("'", "''") == "true"){
						PUR_OUTORDER_FLAG = "1";
		            }
					String INSPECT_FLAG = "0";
					if ((String)jsonobj.get("INSPECT_FLAG").toString().replace("'", "''") == "true"){
						INSPECT_FLAG = "1";
		            }					
					String PACKING_FLAG = "0";
					if ((String)jsonobj.get("PACKING_FLAG").toString().replace("'", "''") == "true"){
						PACKING_FLAG = "1";
		            }
					String STOCK_USE_FLAG = "0";
					if ((String)jsonobj.get("STOCK_USE_FLAG").toString().replace("'", "''") == "true"){
						STOCK_USE_FLAG = "1";
		            }
					String PRE_WORK_STOCK_OUT = "0";
					if ((String)jsonobj.get("PRE_WORK_STOCK_OUT").toString().replace("'", "''") == "true"){
						PRE_WORK_STOCK_OUT = "1";
		            }
					String LAST_WORK_FLAG = "0";
					if ((String)jsonobj.get("LAST_WORK_FLAG").toString().replace("'", "''") == "true"){
						LAST_WORK_FLAG = "1";
		            }
					String PLAN_EQUIP_FLAG = "0";
					if ((String)jsonobj.get("PLAN_EQUIP_FLAG").toString().replace("'", "''") == "true"){
						PLAN_EQUIP_FLAG = "1";
		            }
					String RESULT_EQUIP_FLAG = "0";
					if ((String)jsonobj.get("RESULT_EQUIP_FLAG").toString().replace("'", "''") == "true"){
						RESULT_EQUIP_FLAG = "1";
		            }
					String DELETE_FLAG = "0";
					if ((String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''") == "true"){
						DELETE_FLAG = "1";
		            }
					
					String WORKCENTER_CODE = ""; //체크 플래그 일대 처리
					if (jsonobj.get("WORKCENTER_CODE") != null){
						WORKCENTER_CODE = (String)jsonobj.get("WORKCENTER_CODE").toString().replace("'", "''");
		            }
					
					query = "EXEC SP_WPR101_01_IUD " 
							+ "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("WORK_CODE").toString().replace("'", "''")	+	"'"	
							+ ",'" + (String)jsonobj.get("WORK_NAME").toString().replace("'", "''")	+	"'"
	  						+ ",'" + (String)jsonobj.get("WORK_NAME_ABBR").toString().replace("'", "''") + "'"	 
	  						+ ",'" + WORKCENTER_CODE + "'"	 						
	  						+ ",'" + DELETE_FLAG + "'"
	  						+ ",'" + OUTORDER_FLAG + "'"
	  						+ ",'" + PUR_OUTORDER_FLAG + "'"
	  						+ ",'" + INSPECT_FLAG + "'"							
							+ ",'" + PACKING_FLAG + "'"
							+ ",'" + STOCK_USE_FLAG + "'"
							+ ",'" + PRE_WORK_STOCK_OUT + "'"
							+ ",'" + LAST_WORK_FLAG + "'"
							+ ",'" + PLAN_EQUIP_FLAG + "'"
							+ ",'" + RESULT_EQUIP_FLAG + "'"							
							+ ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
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
