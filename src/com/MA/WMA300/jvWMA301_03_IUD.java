package com.MA.WMA300;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;


import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/MA/WMA300/jvWMA301_03_IUD")
public class jvWMA301_03_IUD extends HttpServlet {
	
	private static final long serialVersionUID = 1L;
	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;
		
		String strMsg = "";
		String systemMsg = "";
		String strSuccess = "true";

		JSONObject returnObject = new JSONObject(); // 리턴
		try {
			ServletContext sc = this.getServletContext();

			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			if (request.getParameter("TMA203VO") != null) {

				String TMA203VO = (String) request.getParameter("TMA203VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA203VO);
				JSONObject jsonObject = (JSONObject) object;

				String sql = "EXEC SP_WMA301_03_IUD "
					+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'" + (String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''") 	+ 	"'"
	  				+ "\r\n" + ",'" + (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'"  + (String)jsonObject.get("FAKE_INPUT_DATE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'"  + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'"  + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'"  + (String)jsonObject.get("DEPT_CODE").toString().replace("'", "''")	+	"'"
					+ "\r\n" + ",'"  + (String)jsonObject.get("IUD").toString().replace("'", "''")	+	"'"; 
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);

				ResultSetMetaData rm = rs.getMetaData();

				while (rs.next()) {
					returnObject.put("FAKE_INPUT_NO", rs.getString("FAKE_INPUT_NO"));
				}
			}
			
			if (request.getParameter("TMA204VO") != null) {

				String data = (String) request.getParameter("TMA204VO");
				String sql = "";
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
						JSONObject jsonObject = (JSONObject) iterator.next();
						
						
						String EXPIRE_DATE = "";
						if (jsonObject.get("EXPIRE_DATE") != null) {
							EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("'", "''");
						}
						String MANUFACTURE_DATE = "";
						if (jsonObject.get("MANUFACTURE_DATE") != null) {
							MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("'", "''");
						}
						String DELI_FORECAST_NO = "";
						if (jsonObject.get("DELI_FORECAST_NO") != null) {
							DELI_FORECAST_NO = (String)jsonObject.get("DELI_FORECAST_NO").toString().replace("'", "''");
						}				
						Integer  DELI_FORECAST_SEQNO = 0;
						if (jsonObject.get("DELI_FORECAST_SEQNO") != null) {
							Object obj  = jsonObject.get("DELI_FORECAST_SEQNO");
							DELI_FORECAST_SEQNO = Integer.parseInt(obj.toString());
						}
						
						sql = " EXEC SP_WMA301_04_IUD "
								+ "\r\n" + "'"  +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  returnObject.get("FAKE_INPUT_NO") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("FAKE_INPUT_SEQNO").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("FAKE_INPUT_DATE").toString().replace("'", "''").replace("-", "") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ","  +  jsonObject.get("FAKE_INPUT_QTY") + ""
								+ "\r\n" + ",'" +  (String)jsonObject.get("REMARK").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''") + "'"
								+ "\r\n" + ", " +  jsonObject.get("T_ORDER_HISTNO") + ""
								+ "\r\n" + ", " +  jsonObject.get("T_ORDER_SEQNO") + ""
								+ "\r\n" + ",'" +  (String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("ORDER_NO").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("ORDER_SEQNO").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("USE_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("PLANT_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", " +  jsonObject.get("FAKE_INPUT_UPRICE") + ""
								+ "\r\n" + ",'" +  EXPIRE_DATE + "'" 
								+ "\r\n" + ",'" +  MANUFACTURE_DATE + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("LOT_INFO").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("WL_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("SCM_CONFIRM_FLAG").toString().replace("'", "''") + "'"							
								+ "\r\n" + ",'" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("IUD").toString().replace("'", "''") + "'"
								+ "\r\n" + ","  +  jsonObject.get("FAKE_UNIT_QTY") + ""
								+ "\r\n" + ","  +  jsonObject.get("IN_BOX_QTY") + ""
								+ "\r\n" + ","  +  jsonObject.get("OUT_BOX_QTY") + ""
								+ "\r\n" + ",'" +  (String)jsonObject.get("MANUFACTORY_CUSTOMER_CODE").toString().replace("'", "''") + "'"
								
								+ "\r\n" + ",'" +  DELI_FORECAST_NO + "'"
								+ "\r\n" + ","  +  DELI_FORECAST_SEQNO+ ""
								;

						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
					
					//나중에 사용하자
//					//가입고후 구매입고 등록
//					log.info("**구매입고등록**");
//					sql = " EXEC SP_WMA301_05_IUD "
//						+ "\r\n" + "'"  +  (String)returnObject.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'" 
//					;
//					log.info(sql);
//					stmt = conn.prepareStatement(sql);
//					stmt.executeUpdate();					
				}

			}
			
			log.info("**가입고삭제 등록**");
			if (request.getParameter("TMA204VO_DEL") != null) {
				String FAKE_INPUT_NO = "";
				String data = (String) request.getParameter("TMA204VO_DEL");
				String sql = "";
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
						JSONObject jsonObject = (JSONObject) iterator.next();
						
						sql = " EXEC SP_WMA301_04_IUD "
								+ "\r\n" + "'"  +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
								+ "\r\n" + "," +  (String)jsonObject.get("FAKE_INPUT_SEQNO").toString().replace("'", "''") + ""
								+ "\r\n" + ",''"   
								+ "\r\n" + ",'" +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + "," +  jsonObject.get("FAKE_INPUT_QTY").toString().replace("'", "''") + ""
								+ "\r\n" + ",''" 
								+ "\r\n" + ",''"
								+ "\r\n" + ",0"									
								+ "\r\n" + ",0"											
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"
								+ "\r\n" + ",'" +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",''"
								+ "\r\n" + ",'" +  (String)jsonObject.get("PLANT_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", 0"
								+ "\r\n" + ",''" 
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"
								+ "\r\n" + ",''"							
								+ "\r\n" + ",'" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",'" +  (String)jsonObject.get("IUD").toString().replace("'", "''") + "'"
								+ "\r\n" + ",0"
								;

						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
						
						FAKE_INPUT_NO = (String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''");
					}
					
					//가입고번호를 리턴오브젝트에 담는다.
					returnObject.put("FAKE_INPUT_NO", FAKE_INPUT_NO);
				}
			}
		} catch (Exception e) {
			throw new ServletException(e);
		}finally {
			try {
				if (rs != null) {
					rs.close();
				}
			} catch (Exception exRs) {
			}
			try {
				if (stmt != null) {
					stmt.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (stmtRead != null) {
					stmtRead.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (conn != null) {
					conn.close();
				}
			} catch (Exception exConn) {
			}
		}
		
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}

//package com.MA.WMA300;
//
//import java.io.IOException;
//import java.io.PrintWriter;
//import java.sql.Connection;
//import java.sql.DriverManager;
//import java.sql.PreparedStatement;
//import java.sql.ResultSet;
//import java.sql.Statement;
//
//import javax.servlet.ServletContext;
//import javax.servlet.ServletException;
//import javax.servlet.annotation.WebServlet;
//import javax.servlet.http.HttpServlet;
//import javax.servlet.http.HttpServletRequest;
//import javax.servlet.http.HttpServletResponse;
//
//import org.json.simple.JSONObject;
//
//@WebServlet("/com/MA/WMA300/jvWMA301_03_IUD")
//public class jvWMA301_03_IUD extends HttpServlet {
//	private static final long serialVersionUID = 1L;
//
//	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
//
//		Connection conn = null;
//		Statement stmt = null;
//		ResultSet rs = null;
//		
//		JSONObject tempJson = new JSONObject();
//		
//		try {
//			ServletContext sc = this.getServletContext();
//
//			Class.forName(sc.getInitParameter("driver")).newInstance();
//			conn = DriverManager.getConnection(
//					sc.getInitParameter("url"), // JDBC  URL
//					sc.getInitParameter("username"), // DBMS 사용자 아이디
//					sc.getInitParameter("password")); // DBMS 사용자 암호
//			stmt = conn.createStatement();
//
//			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
//			
//			String sql = "EXEC SP_WMA301_03_IUD "
//					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
//	  				+ ",'" + (String)request.getParameter("FAKE_INPUT_NO").trim().replace("'", "''") 	+ 	"'"
//					+ ",'" + (String)request.getParameter("CUSTOMER_CODE").trim().replace("'", "''")	+	"'"
//					+ ",'" + (String)request.getParameter("FAKE_INPUT_DATE").trim().replace("-", "")	+	"'"
//					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
//					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
//					+ ",'" + (String)request.getParameter("DEPT_CODE").trim().replace("'", "''")	+	"'"
//					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
//			
//			System.out.println(sql);
//			
//			stmt = conn.createStatement();
//			rs = stmt.executeQuery(sql);
//			
//			while(rs.next())
//			{				
//				tempJson.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("FAKE_INPUT_NO"));
//			}
//		} catch (Exception e) {
//			throw new ServletException(e);
//
//		} finally {
//			try {
//				if (rs != null)
//					rs.close();
//			} catch (Exception e) {
//			}
//			try {
//				if (stmt != null)
//					stmt.close();
//			} catch (Exception e) {
//			}
//			try {
//				if (conn != null)
//					conn.close();
//			} catch (Exception e) {
//			}
//			
//			PrintWriter out = response.getWriter();
//			response.setContentType("text/html");
//			tempJson.put("success", true);
//			tempJson.put("total", 1);
//			tempJson.put("errors", "");
//			out.println(tempJson.toString());
//			out.close();
//		}
//	}
//}