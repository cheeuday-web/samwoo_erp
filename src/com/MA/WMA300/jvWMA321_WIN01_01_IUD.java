package com.MA.WMA300;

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
@WebServlet("/com/MA/WMA300/jvWMA321_WIN01_01_IUD")
public class jvWMA321_WIN01_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		String sql = "";
		JSONObject returnObject = new JSONObject(); //리턴
		
		try {
			ServletContext sc = this.getServletContext();

			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false);
			
			//1. TPR5602
			if (request.getParameter("TPR501_VO") != null) {
				String data = (String) request.getParameter("TPR501_VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				sql = "EXEC SP_WMA321_WIN01_01_IUD "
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
//					returnObject.put("MAIN_NO", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("OUTPUT_REQ_NO"));
					returnObject.put("OUTPUT_REQ_NO", rs.getObject("OUTPUT_REQ_NO"));
					
				}

			}
			
			//2. TMA503
			if((String) request.getParameter("TMA502_VO") != null) {
				
				String data = (String) request.getParameter("TMA502_VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				
				sql = "EXEC SP_WMA321_WIN01_03_IUD "
				+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_NO").toString().replace("'", "''")  	+ 	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_DATE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_EMPNO").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("IRU").toString().replace("'", "''") 	+	"'"
				; 

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("OUTPUT_NO", rs.getString("OUTPUT_NO"));
				}
				
			}

			//3. TPR502-TMA503 동시저장
			if (request.getParameter("TPR502_VO") != null) {
				String data = (String) request.getParameter("TPR502_VO");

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

//						String EXPIRE_DATE = "";
//						if (jsonObject.get("EXPIRE_DATE") != null) {
//							EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("'", "''");
//						}
//						String MANUFACTURE_DATE = "";
//						if (jsonObject.get("MANUFACTURE_DATE") != null) {
//							MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("'", "''");
//						}

//						log.info("0++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
//						log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''"));
//						log.info(returnObject.get("OUTPUT_REQ_NO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("MAT_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OUT_DATE").toString().replace("-", ""));
//						log.info(jsonObject.get("ORDER_QTY"));
//						log.info("1++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
//						log.info((String)jsonObject.get("OUT_GBN").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OUTPUT_FLAG").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	);
//						log.info((String)jsonObject.get("REFERENCE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''"));
//						log.info("2++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
//						log.info(jsonObject.get("T_ORDER_HISTNO"));
//						log.info(jsonObject.get("T_ORDER_SEQNO"));
//						log.info((String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''")	);
//						log.info((String)jsonObject.get("USE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''"));
//						log.info(jsonObject.get("SAVE_TIME_STOCK_QTY"));
//						log.info("3++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
//						log.info((String)jsonObject.get("DRAWING_NO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OUT_WL_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("IRU").toString().replace("'", "''"));
//						log.info( (String)jsonObject.get("OUTPLAN_DATE").toString().replace("'", "''"));
//						log.info( (String)jsonObject.get("INPUT_NO").toString().replace("'", "''"));
//						log.info( jsonObject.get("INPUT_SEQNO"));
//						log.info("4++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++");
				
						
						sql = " EXEC SP_WMA321_WIN01_05_IUD "
								+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + returnObject.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", 0"
								+ "\r\n" + ", '" + (String)jsonObject.get("MAT_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_DATE").toString().replace("-", "")	+	"'"
//								+ "\r\n" + ", '" + jsonObject.get("ORDER_QTY")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("INPUT_QTY")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_GBN").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") +	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("REFERENCE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_HISTNO")	+ "'"
								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_SEQNO")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("USE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonObject.get("SAVE_TIME_STOCK_QTY")	+ "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_WL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''") + "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPLAN_DATE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", '" + (String)jsonObject.get("INPUT_NO").toString().replace("'", "''") + "'"
								+ "\r\n" + ", " + jsonObject.get("INPUT_SEQNO") + ""
								
//								//자재출고처리 관련항목
								+ "\r\n" + ", '" + returnObject.get("OUTPUT_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", 0" //OUPUT_SEQNO
//								+ "\r\n" + ", '" + (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_QTY").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_WL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("LOT_INFO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("IN_WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("IN_WL_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("REMARK").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_DATE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("INPUT_NO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("INPUT_SEQNO").toString().replace("'", "''")	+	"'"												
								;

						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					
					}
				}
			}
			
			//삭제
			if (request.getParameter("TPR502_DELETE_VO") != null) {
				String data = (String) request.getParameter("TPR502_DELETE_VO");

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

						log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''"));
						log.info((String)jsonObject.get("OUTPUT_REQ_NO").toString().replace("'", "''"));
						log.info(jsonObject.get("MAT_SEQ"));
						log.info((String)jsonObject.get("IRU").toString().replace("'", "''"));
						log.info((String)jsonObject.get("OUTPUT_NO").toString().replace("'", "''"));
						log.info(jsonObject.get("OUPUT_SEQNO"));
						
						sql = " EXEC SP_WMA321_WIN01_05_IUD "
								+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", " + jsonObject.get("MAT_SEQ")
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", 0"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", ''"
								+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''") + "'"
								+ "\r\n" + ", ''" 	//OUTPLAN_DATE
								+ "\r\n" + ", ''"	//INPUT_NO
								+ "\r\n" + ", 0" 	//INPUT_SEQNO
								
								//자재출고처리 관련항목
								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", " + jsonObject.get("OUTPUT_SEQNO") 	//OUPUT_SEQNO
								+ "\r\n" + ", ''"									
								;
						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}
			}
			
//			//2. TPR502
//			if (request.getParameter("TPR502_VO") != null) {
//				String data = (String) request.getParameter("TPR502_VO");
//
//				if (data != null) {
//					JSONArray array = null;
//					if (data.substring(0, 1).equals("{")) {
//						JSONParser parser = new JSONParser();
//						Object object = parser.parse(data);
//						JSONObject jsonObject = (JSONObject) object;
//						array = new JSONArray();
//						array.add(jsonObject);
//					} else if (data.substring(0, 1).equals("[")) {
//						Object obj = JSONValue.parse(data);
//						array = (JSONArray) obj;
//					}
//
//					Iterator<JSONObject> iterator = array.iterator();
//					
//					while (iterator.hasNext()) {
//						JSONObject jsonObject = (JSONObject) iterator.next();
//
//						String EXPIRE_DATE = "";
//						if (jsonObject.get("EXPIRE_DATE") != null) {
//							EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("'", "''");
//						}
//						String MANUFACTURE_DATE = "";
//						if (jsonObject.get("MANUFACTURE_DATE") != null) {
//							MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("'", "''");
//						}	
//						sql = " EXEC SP_WMA321_WIN01_02_IUD "
//								+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + returnObject.get("OUTPUT_REQ_NO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", " + jsonObject.get("MAT_SEQ")	+ ""
//								+ "\r\n" + ", '" + (String)jsonObject.get("MAT_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_DATE").toString().replace("-", "")	+	"'"
//								+ "\r\n" + ", '" + jsonObject.get("ORDER_QTY")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_GBN").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("REFERENCE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_HISTNO")	+ "'"
//								+ "\r\n" + ", '" + jsonObject.get("T_ORDER_SEQNO")	+ "'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("USE_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + jsonObject.get("SAVE_TIME_STOCK_QTY")	+ "'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUT_WL_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("IRU").toString().replace("'", "''") + "'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("OUTPLAN_DATE").toString().replace("'", "''") + "'"
//								+ "\r\n" + ", '" + (String)jsonObject.get("INPUT_NO").toString().replace("'", "''") + "'"
//								+ "\r\n" + ", " + jsonObject.get("INPUT_SEQNO") + ""
//									
//								;
//
//						log.info(sql);
//						stmt = conn.prepareStatement(sql);
//						stmt.executeUpdate();
//					
//					}
//				}
//			}
			
//			//4. 자재출고처리 상세
//			if((String) request.getParameter("TMA503_VO") != null) {
//				String detail = (String) request.getParameter("TMA503_VO");
//	
//				if (detail != null) {
//					JSONArray array = null;
//					if (detail.substring(0, 1).equals("{")) {
//						JSONParser parser = new JSONParser();
//						Object object = parser.parse(detail);
//						JSONObject jsonObject = (JSONObject) object;
//						array = new JSONArray();
//						array.add(jsonObject);
//					} else if (detail.substring(0, 1).equals("[")) {
//						Object obj = JSONValue.parse(detail);
//						array = (JSONArray) obj;
//					}
//					
//					Iterator<JSONObject> iterator = array.iterator();
//					
//	
//					while (iterator.hasNext()) {
//	
//						JSONObject jsonobj = (JSONObject) iterator.next();
//						
//						sql = " EXEC SP_WMA321_WIN01_04_IUD "
//			                     + "\r\n" + "'"	+ (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'"	+ returnObject.get("OUTPUT_NO") 		+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DATE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + " ," + jsonobj.get("OUTPUT_SEQNO").toString().replace(",", "") 			+ "" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") 		+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("REMARK").toString().replace("'", "''") 		+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ","  + jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") 			+ ""
//			                     + "\r\n" + ",'" + (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''") 	+ "'"
//			                     + "\r\n" + ",'" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''") 		+ "'"
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY") + ""
//			                     + "\r\n" + ",'" + jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", "") 			+ "'"
//			                     + "\r\n" + ","  + jsonobj.get("MAT_SEQ").toString().replace(",", "") 					+ ""
//			                     + "\r\n" + ","  + jsonobj.get("ORDER_QTY").toString().replace(",", "") 				+ ""
//			                     + "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'" 
//			                     + "\r\n" + ",'" + (String)jsonobj.get("IRU").toString().replace("'", "''") 			+ "'"
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY2") 		+ ""
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY3") 		+ ""
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY4") 		+ ""
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY5") 		+ ""
//			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY6") 		+ ""
//			                     + "\r\n" + ",'" + (String)jsonobj.get("INPUT_NO").toString().replace("'", "''") 			+ "'"
//			                     + "\r\n" + " ," + jsonobj.get("INPUT_SEQNO") 		+ ""
//			                     					                     
//			                     ;
//						log.info(sql);
//						
//						stmt = conn.prepareStatement(sql);
//						stmt.executeUpdate();
//					}
//				}
//			}
			
			conn.setAutoCommit(true);

		} catch (Exception e) {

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
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();		
	}
}