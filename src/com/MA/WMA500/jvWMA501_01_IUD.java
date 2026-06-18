package com.MA.WMA500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/MA/WMA500/jvWMA501_01_IUD")
public class jvWMA501_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

//	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;
		
		String strMsg		=	"";
		String strSuccess	=	"true";		
		
		JSONObject tempJson = new JSONObject(); //리턴
		
		try {
			ServletContext sc = this.getServletContext();

			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			if (request.getParameter("MAIN_VO") != null) {
				String MAIN_VO = (String) request.getParameter("MAIN_VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(MAIN_VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WMA501_01_IUD "
						+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("REG_DATE").toString().replace("-", "")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("OUT_DATE").toString().replace("-", "")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("ORDER_CHARGE_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("ORDER_DEPT_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("ETC").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_LINE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("PLANT_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''")	+	"'"
						; 
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				ResultSetMetaData rm = rs.getMetaData();
				
				while(rs.next())
				{				
					tempJson.put("MAIN_NO", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("OUTPUT_REQ_NO"));
					tempJson.put("OUTPUT_REQ_NO", rs.getObject("OUTPUT_REQ_NO"));
				}				
			}
			
			if (request.getParameter("DETAIL_VO") != null) {
				String data = (String) request.getParameter("DETAIL_VO");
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

						sql = " EXEC SP_WMA501_02_IUD "
								+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + tempJson.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", " + jsonObject.get("MAT_SEQ") //MAT_SEQ
								+ "\r\n" + ", '" + (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_DATE").toString().replace("-", "")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("ORDER_QTY")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_GBN").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("REFERENCE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_HISTNO")	+ "'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_SEQNO")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("USE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("SAVE_TIME_STOCK_QTY")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("WL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''") + "'" 
								;

						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}
			}
			
			if (request.getParameter("DELETE_VO") != null) {
				String data = (String) request.getParameter("DELETE_VO");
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

						sql = " EXEC SP_WMA501_02_IUD "
								+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("MAT_SEQ") +	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_DATE").toString().replace("-", "")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("ORDER_QTY")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_GBN").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("REFERENCE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_HISTNO")	+ "'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_SEQNO")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("USE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("SAVE_TIME_STOCK_QTY")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("WL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''") + "'" 
								;

						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}
			}

		} catch (Exception e) {
//			throw new ServletException(e);
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;			

		} finally {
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
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		tempJson.put("success", strSuccess);
		tempJson.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(tempJson);
		out.flush();
		out.close();		
	}
}