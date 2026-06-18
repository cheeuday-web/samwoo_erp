package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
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
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD")
public class jvStoreFunction_TEA131_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;
 
	@SuppressWarnings({ "resource", "unchecked" })
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";

		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			if (request.getParameter("TEA131VO") != null) {
				String TEA131VO = (String) request.getParameter("TEA131VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA131VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String CUSTOMER_CODE = "";
				if (jsonObject.get("CUSTOMER_CODE") != null) {
					CUSTOMER_CODE = (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''");
				}
				
				String ITEM_CODE = "";
				if (jsonObject.get("ITEM_CODE") != null) {
					ITEM_CODE = (String)jsonObject.get("ITEM_CODE").toString().trim().replace("'", "''");
				}
				
				String CATA_GBN_CODE = "";
				if (jsonObject.get("CATA_GBN_CODE") != null) {
					CATA_GBN_CODE = (String)jsonObject.get("CATA_GBN_CODE").toString().trim().replace("'", "''");
				}
				
				String FIRST_PARENT_EABUS_NO = "";
				if (jsonObject.get("FIRST_PARENT_EABUS_NO") != null) {
					FIRST_PARENT_EABUS_NO = (String)jsonObject.get("FIRST_PARENT_EABUS_NO").toString().trim().replace("'", "''") ;
				}
				
				String FIRST_PARENT_EA_EXE_ID = "";
				if (jsonObject.get("FIRST_PARENT_EA_EXE_ID") != null) {
					FIRST_PARENT_EA_EXE_ID = (String)jsonObject.get("FIRST_PARENT_EA_EXE_ID").toString().trim().replace("'", "''") ;
				}
				
				String PARENT_EABUS_NO = "";
				if (jsonObject.get("PARENT_EABUS_NO") != null) {
					PARENT_EABUS_NO = (String)jsonObject.get("PARENT_EABUS_NO").toString().trim().replace("'", "''") ;
				}
				
				String PARENT_EA_EXE_ID = "";
				if (jsonObject.get("PARENT_EA_EXE_ID") != null) {
					PARENT_EA_EXE_ID = (String)jsonObject.get("PARENT_EA_EXE_ID").toString().trim().replace("'", "''") ;
				}
				
				int PARENT_SEQNO = 0;
				if (jsonObject.get("PARENT_SEQNO") != null) {
					PARENT_SEQNO = Integer.parseInt(String.valueOf(jsonObject.get("PARENT_SEQNO")));
				}
				
				String EA_LOCKED_FLAG = "";
				if (jsonObject.get("EA_LOCKED_FLAG") != null) {
					EA_LOCKED_FLAG = (String)jsonObject.get("EA_LOCKED_FLAG").toString().trim().replace("'", "''") ;
				}
				
				String END_FLAG = "";
				if (jsonObject.get("END_FLAG") != null) {
					END_FLAG = (String)jsonObject.get("END_FLAG").toString().trim().replace("'", "''") ;
				}
				
				String AFTER_CNT = "";
				if (jsonObject.get("AFTER_CNT") != null) {
					AFTER_CNT = (String)jsonObject.get("AFTER_CNT").toString().trim().replace("'", "''") ;
				}
				
				String IUD = "";
				if (jsonObject.get("IUD") != null) {
					IUD = (String)jsonObject.get("IUD");
				}
				
				// 시정조치관련 파라미터 추가
				String REPORT_DATE = "";
				if (jsonObject.get("REPORT_DATE") != null) {
					REPORT_DATE = (String)jsonObject.get("REPORT_DATE").toString().trim().replace("'", "''") ;
				}
				String SETTLE_PLAN_DATE = "";
				if (jsonObject.get("SETTLE_PLAN_DATE") != null) {
					SETTLE_PLAN_DATE = (String)jsonObject.get("SETTLE_PLAN_DATE").toString().trim().replace("'", "''") ;
				}
				String GBN_CODE = "";
				if (jsonObject.get("GBN_CODE") != null) {
					GBN_CODE = (String)jsonObject.get("GBN_CODE").toString().trim().replace("'", "''") ;
				}
				String WEIGHT_FLAG = "";
				if (jsonObject.get("WEIGHT_FLAG") != null) {
					WEIGHT_FLAG = (String)jsonObject.get("WEIGHT_FLAG").toString().trim().replace("'", "''") ;
				}
				String LOT_QTY = "0";
				if (jsonObject.get("LOT_QTY") != null) {
					LOT_QTY = (String)jsonObject.get("LOT_QTY").toString().trim().replace("'", "''") ;
				}
				String INCONGRUITY_FLAG = "";
				if (jsonObject.get("INCONGRUITY_FLAG") != null) {
					INCONGRUITY_FLAG = (String)jsonObject.get("INCONGRUITY_FLAG").toString().trim().replace("'", "''") ;
				}
				String CAUSE_FLAG = "";
				if (jsonObject.get("CAUSE_FLAG") != null) {
					CAUSE_FLAG = (String)jsonObject.get("CAUSE_FLAG").toString().trim().replace("'", "''") ;
				}
				String NON_GOOD_QTY = "0";
				if (jsonObject.get("NON_GOOD_QTY") != null) {
					NON_GOOD_QTY = (String)jsonObject.get("NON_GOOD_QTY").toString().trim().replace("'", "''") ;
				}
				String INSPECT_QTY = "0";
				if (jsonObject.get("INSPECT_QTY") != null) {
					INSPECT_QTY = (String)jsonObject.get("INSPECT_QTY").toString().trim().replace("'", "''") ;
				}
				String NON_GOOD_RATE = "0";
				if (jsonObject.get("NON_GOOD_RATE") != null) {
					NON_GOOD_RATE = (String)jsonObject.get("NON_GOOD_RATE").toString().trim().replace("'", "''") ;
				}
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA131_IUD"
				+ "\r\n"  + "@EA_EXE_ID='" 					+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CATA_GBN_CODE='" 				+ CATA_GBN_CODE 																		+ "'," 
				+ "\r\n"  + "@EMP_CODE='" 					+ (String)jsonObject.get("EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@DEPT_CODE='" 					+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@LEVEL_NAME='" 				+ (String)jsonObject.get("LEVEL_NAME").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@PLANT_CODE='" 				+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''")				+ "',"
				+ "\r\n"  + "@EA_TITLE='" 					+ (String)jsonObject.get("EA_TITLE").toString().trim().replace("'", "''")				+ "',"
				+ "\r\n"  + "@CUSTOMER_CODE='" 				+ CUSTOMER_CODE																			+ "',"
				+ "\r\n"  + "@ITEM_CODE='" 					+ ITEM_CODE 																			+ "',"
				+ "\r\n"  + "@TXT_CNT='" 					+ (String)jsonObject.get("TXT_CNT").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@AFTER_CNT='" 					+ AFTER_CNT 																			+ "',"
				+ "\r\n"  + "@STATUS_GBN='" 				+ (String)jsonObject.get("STATUS_GBN").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@STATUS_GBN_NAME='" 			+ (String)jsonObject.get("STATUS_GBN_NAME").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@FIRST_PARENT_EABUS_NO='" 		+ FIRST_PARENT_EABUS_NO 																+ "',"
				+ "\r\n"  + "@FIRST_PARENT_EA_EXE_ID='" 	+ FIRST_PARENT_EA_EXE_ID 																+ "',"
				+ "\r\n"  + "@PARENT_EABUS_NO='" 			+ PARENT_EABUS_NO 																		+ "',"
				+ "\r\n"  + "@PARENT_EA_EXE_ID='" 			+ PARENT_EA_EXE_ID 																		+ "',"
				+ "\r\n"  + "@PARENT_SEQNO=" 				+ PARENT_SEQNO 																			+ ","
				+ "\r\n"  + "@EA_LOCKED_FLAG='" 			+ EA_LOCKED_FLAG 																		+ "',"
				+ "\r\n"  + "@END_FLAG='" 					+ END_FLAG 																				+ "',"
				
				+ "\r\n"  + "@REPORT_DATE='" 				+ REPORT_DATE 																			+ "',"
				+ "\r\n"  + "@SETTLE_PLAN_DATE='" 			+ SETTLE_PLAN_DATE 																		+ "',"
				+ "\r\n"  + "@GBN_CODE='" 					+ GBN_CODE 																				+ "',"
				+ "\r\n"  + "@WEIGHT_FLAG='" 				+ WEIGHT_FLAG 																			+ "',"
				+ "\r\n"  + "@LOT_QTY='" 					+ LOT_QTY 																				+ "',"
				+ "\r\n"  + "@INCONGRUITY_FLAG='" 			+ INCONGRUITY_FLAG 																		+ "',"
				+ "\r\n"  + "@CAUSE_FLAG='" 				+ CAUSE_FLAG 																			+ "',"
				+ "\r\n"  + "@NON_GOOD_QTY='" 				+ NON_GOOD_QTY 																			+ "',"
				+ "\r\n"  + "@INSPECT_QTY='" 				+ INSPECT_QTY 																			+ "',"
				+ "\r\n"  + "@NON_GOOD_RATE='" 				+ NON_GOOD_RATE 																		+ "',"
																
				+ "\r\n"  + "@IUD='" 						+ IUD 																					+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("EA_EXE_ID", rs.getString("EA_EXE_ID"));
					returnObject.put("EABUS_NO", rs.getString("EABUS_NO"));
					returnObject.put("STATUS_GBN", rs.getString("STATUS_GBN"));
					returnObject.put("IUD", IUD);
				}
			}

			if (request.getParameter("TEA132VO") != null) {
				String TEA132VO = (String) request.getParameter("TEA132VO");
				
				JSONArray array = null;
				if (TEA132VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA132VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA132VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA132VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String EA_EXE_ID = (String) returnObject.get("EA_EXE_ID");
					if (jsonobj.get("EA_EXE_ID") != null) {
						EA_EXE_ID = (String) jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''");
					}
					
					String IUD = "IU";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD");
					}
					
					String DECIDE_FLAG = "0";
					if (jsonobj.get("DECIDE_FLAG") != null) {
						DECIDE_FLAG = (String) jsonobj.get("DECIDE_FLAG").toString().trim().replace("'", "''");
					}
					String DECIDE_AMT = "0";
					if (jsonobj.get("DECIDE_AMT") != null) {
						DECIDE_AMT = (String) jsonobj.get("DECIDE_AMT").toString().trim().replace("'", "''");
					}
					String FIX_FLAG = "0";
					if (jsonobj.get("FIX_FLAG") != null) {
						FIX_FLAG = (String) jsonobj.get("FIX_FLAG").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TEA132_IUD" 
					+ "\r\n"  + "@EA_EXE_ID='" 					+ EA_EXE_ID 																			+ "'," 
					+ "\r\n"  + "@EABUS_NO='" 					+ (String) jsonobj.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@GBN_CODE =" 					+ jsonobj.get("GBN_CODE") 																+ "," 
					+ "\r\n"  + "@EXE_SEQ =" 					+ jsonobj.get("EXE_SEQ") 																+ "," 
					+ "\r\n"  + "@ORDER_SEQ =" 					+ jsonobj.get("ORDER_SEQ") 																+ "," 
					+ "\r\n"  + "@EMPLOYEE_NO='" 				+ (String) jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@DEPT_CODE='" 					+ (String) jsonobj.get("DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@LEVEL_NAME='" 				+ (String) jsonobj.get("LEVEL_NAME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@APP_FLAG='" 					+ (String) jsonobj.get("APP_FLAG").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ARBDEC_FLAG='" 				+ (String) jsonobj.get("ARBDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@REPDEC_FLAG='" 				+ (String) jsonobj.get("REPDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@MULDEC_FLAG='" 				+ (String) jsonobj.get("MULDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@LAST_OWNER_FLAG='" 			+ (String) jsonobj.get("LAST_OWNER_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@LAST_CNFRMER_FLAG='" 			+ (String) jsonobj.get("LAST_CNFRMER_FLAG").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@STAGE_NAME='" 				+ (String) jsonobj.get("STAGE_NAME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ROLE_NAME='" 					+ (String) jsonobj.get("ROLE_NAME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@OPTION_NAME='" 				+ (String) jsonobj.get("OPTION_NAME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ARRIVAL_TIME='" 				+ (String) jsonobj.get("ARRIVAL_TIME").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@EXE_TIME='" 					+ (String) jsonobj.get("EXE_TIME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@OPEN_TIME='" 					+ (String) jsonobj.get("OPEN_TIME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@REFERENCER_VIEW_FLAG='" 		+ (String) jsonobj.get("REFERENCER_VIEW_FLAG").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@CONN_OFFICIAL_FLAG='" 		+ (String) jsonobj.get("CONN_OFFICIAL_FLAG").toString().trim().replace("'", "''") 		+ "'," 

					+ "\r\n"  + "@DECIDE_FLAG='" 				+ DECIDE_FLAG 																			+ "'," 
					+ "\r\n"  + "@DECIDE_AMT='" 				+ DECIDE_AMT 																			+ "'," 
					
					+ "\r\n"  + "@FIX_FLAG='" 					+ FIX_FLAG 																				+ "'," 
							
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 						+ IUD 																					+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TEA133VO") != null) {
				String TEA133VO = (String) request.getParameter("TEA133VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA133VO);
				JSONObject jsonObject = (JSONObject) object;

				String EA_EXE_ID = (String) returnObject.get("EA_EXE_ID");
				if (jsonObject.get("EA_EXE_ID") != null) {
					EA_EXE_ID = (String) jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''");
				}

				String MAIN_VIEW_FLAG = "0";
				if (jsonObject.get("MAIN_VIEW_FLAG") != null) {
					MAIN_VIEW_FLAG = (String)jsonObject.get("MAIN_VIEW_FLAG");
				}
				String TOP_VIEW_FLAG = "0";
				if (jsonObject.get("TOP_VIEW_FLAG") != null) {
					TOP_VIEW_FLAG = ((Boolean.valueOf((boolean) jsonObject.get("TOP_VIEW_FLAG"))) ? "1" : "0");
				}
				
				String sql = "EXEC SP_WEB_FUNCTION_GET_REPLY_IUD"
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@EA_EXE_ID='" 			+ EA_EXE_ID 																			+ "'," 
				+ "\r\n"  + "@GBN_CODE =" 			+ jsonObject.get("GBN_CODE") 															+ "," 
				+ "\r\n"  + "@EXE_SEQ =" 			+ jsonObject.get("EXE_SEQ") 															+ "," 
				+ "\r\n"  + "@ANSWER_SEQ =" 		+ jsonObject.get("ANSWER_SEQ") 															+ "," 
				+ "\r\n"  + "@ANSWER_GBN_NAME='" 	+ (String)jsonObject.get("ANSWER_GBN_NAME").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ANSWER_CNT='" 		+ (String)jsonObject.get("ANSWER_CNT").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@MAIN_VIEW_FLAG='" 	+ MAIN_VIEW_FLAG 																		+ "',"
				+ "\r\n"  + "@TOP_VIEW_FLAG='" 		+ TOP_VIEW_FLAG 																		+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@IUD='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}
			
			if (request.getParameter("TEA201VO") != null) {
				String TEA201VO = (String) request.getParameter("TEA201VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA201VO);
				JSONObject jsonObject = (JSONObject) object;

				String EA_EXE_ID = "";
				
				if (returnObject.get("EA_EXE_ID") != null) {
					EA_EXE_ID = (String) returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''");
				} else {
					if (jsonObject.get("EA_EXE_ID") != null) {
						EA_EXE_ID = (String) jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''");
					}
				}
				
				String IUD = "";
				if (jsonObject.get("IUD") != null) {
					IUD = (String)jsonObject.get("IUD");
				}
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA201_IUD"
				+ "\r\n"  + "@EA_EXE_ID='" 					+ EA_EXE_ID 																			+ "'," 
				+ "\r\n"  + "@EMP_CODE='" 					+ (String)jsonObject.get("EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@DEPT_CODE='" 					+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@STATUS_GBN='" 				+ (String)jsonObject.get("STATUS_GBN").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@STATUS_GBN_NAME='" 			+ (String)jsonObject.get("STATUS_GBN_NAME").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@EA_TITLE='" 					+ (String)jsonObject.get("EA_TITLE").toString().trim().replace("'", "''")				+ "',"
				+ "\r\n"  + "@TXT_CNT='" 					+ (String)jsonObject.get("TXT_CNT").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ IUD 																					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			if (request.getParameter("TEA201_01VO") != null) {
				String TEA201_01VO = (String) request.getParameter("TEA201_01VO");
				
				JSONArray array = null;
				if (TEA201_01VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA201_01VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA201_01VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA201_01VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String EA_EXE_ID = returnObject.get("EA_EXE_ID") != null ? (String) returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''") : "";
					if (jsonobj.get("EA_EXE_ID") != null) {
						EA_EXE_ID = (String) jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TEA201_01_IUD" 
					+ "\r\n"  + "@EA_EXE_ID='" 					+ EA_EXE_ID																				+ "'," 
					+ "\r\n"  + "@ISEQ =" 						+ jsonobj.get("ISEQ") 																	+ "," 
					+ "\r\n"  + "@EMP_CODE='" 					+ (String) jsonobj.get("EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ISSUE_DATE='" 				+ (String) jsonobj.get("ISSUE_DATE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@GBN_CODE =" 					+ jsonobj.get("GBN_CODE") 																+ "," 
					+ "\r\n"  + "@BIGO='" 						+ (String) jsonobj.get("BIGO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@FROM_TIME='" 					+ (String) jsonobj.get("FROM_TIME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@TO_TIME='" 					+ (String) jsonobj.get("TO_TIME").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@HOUR_CNT =" 					+ jsonobj.get("HOUR_CNT") 																+ "," 
					+ "\r\n"  + "@REQ_FLAG ='" 					+ ((Boolean.valueOf((boolean) jsonobj.get("REQ_FLAG"))) ? "1" : "0")					+ "'," 
					+ "\r\n"  + "@APP_FLAG ='" 					+ ((Boolean.valueOf((boolean) jsonobj.get("APP_FLAG"))) ? "1" : "0")					+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 						+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 						+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			if (request.getParameter("TAT401VO") != null) {
				String TAT401VO = (String) request.getParameter("TAT401VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TAT401VO);
				JSONObject jsonObject = (JSONObject) object;

				String EA_EXE_ID = (String) returnObject.get("EA_EXE_ID");
				
				String IUD = "";
				if (jsonObject.get("IUD") != null) {
					IUD = (String)jsonObject.get("IUD");
				}
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TAT401_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@PAYNO='" 						+ EA_EXE_ID 																			+ "'," 
				+ "\r\n"  + "@TITLE_NAME='" 				+ (String)jsonObject.get("EA_TITLE").toString().trim().replace("'", "''")				+ "',"
				+ "\r\n"  + "@PAYDATE='" 					+ (String)jsonObject.get("PAYDATE").toString().trim().replace("'", "''")				+ "',"
				+ "\r\n"  + "@REGEMP='" 					+ (String)jsonObject.get("EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REGDEPT='" 					+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PAYAMT=" 						+ jsonObject.get("PAYAMT") 																+ ","
				+ "\r\n"  + "@BIGO='" 						+ (String)jsonObject.get("TXT_CNT").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@BANK_CODE='" 					+ (String)jsonObject.get("BANK_CODE").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@BANK_NAME='" 					+ (String)jsonObject.get("BANK_NAME").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@BANK_ACCOUNT='" 				+ (String)jsonObject.get("BANK_ACCOUNT").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@ACCOUNT_OWNER='" 				+ (String)jsonObject.get("ACCOUNT_OWNER").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ IUD 																					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			if (request.getParameter("TAT402VO") != null) {
				String TAT402VO = (String) request.getParameter("TAT402VO");
				
				JSONArray array = null;
				if (TAT402VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TAT402VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TAT402VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TAT402VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String EA_EXE_ID = returnObject.get("EA_EXE_ID") != null ? (String) returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''") : "";
					if (jsonobj.get("EA_EXE_ID") != null) {
						EA_EXE_ID = (String) jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TAT402_IUD" 
					+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@PAYNO='" 						+ EA_EXE_ID																				+ "'," 
					+ "\r\n"  + "@PAYSEQ ='" 					+ (String) jsonobj.get("PAYSEQ").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@USEDATE='" 					+ (String) jsonobj.get("USEDATE").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@ACT_CODE='" 					+ (String) jsonobj.get("ACT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@AMOUNT =" 					+ jsonobj.get("AMOUNT") 																+ "," 
					+ "\r\n"  + "@JUKYO='" 						+ (String) jsonobj.get("JUKYO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@CURRENCY_CODE='" 				+ (String) jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@FOR_AMOUNT =" 				+ jsonobj.get("FOR_AMOUNT") 															+ "," 
					+ "\r\n"  + "@CURRENCY_RATE =" 				+ jsonobj.get("CURRENCY_RATE") 															+ "," 
					+ "\r\n"  + "@COPORATE_CARD_FLAG ='" 		+ ((Boolean.valueOf((boolean) jsonobj.get("COPORATE_CARD_FLAG"))) ? "1" : "0")			+ "'," 
					+ "\r\n"  + "@USE_EMP_CODE='" 				+ (String) jsonobj.get("USE_EMP_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@USE_DEPT_CODE='" 				+ (String) jsonobj.get("USE_DEPT_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PLANT_CODE='" 				+ (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					
					+ "\r\n"  + "@SEQNO =" 						+ jsonobj.get("SEQNO") 																	+ "," 
					+ "\r\n"  + "@COL_SEQ =" 					+ jsonobj.get("COL_SEQ") 																+ "," 
							
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 						+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 						+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			// 결재신청의 경우 결재자들에게 메일을 보낸다.
			if (returnObject.get("STATUS_GBN") != null) {

				if (returnObject.get("STATUS_GBN") == "1" || returnObject.get("STATUS_GBN").equals("1") 
						|| returnObject.get("STATUS_GBN") == "2" || returnObject.get("STATUS_GBN").equals("2")) {

					if (returnObject.get("IUD") == "U2" || returnObject.get("IUD").equals("U2")) {
						String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA132_GET_SEND_MAIL_USER"
						+ "\r\n"  + "@EA_EXE_ID='" 					+ (String)returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
						+ "\r\n"  + "@EABUS_NO='" 					+ (String)returnObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'" 
						;

						log.info(sql);

						stmtRead = conn.createStatement();
						rs = stmtRead.executeQuery(sql);
						
						ResultSetMetaData rm = rs.getMetaData();

				        JSONArray arrayList = new JSONArray();
						while(rs.next())
						{
							JSONObject tempJson = new JSONObject();
							for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
							{
								tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
							}
							arrayList.add(tempJson);
						}
						
						if (arrayList.size() > 0) {
							
							Mail_TRAN_ERP mailTranErp = new Mail_TRAN_ERP();
							mailTranErp.UPDATE_Mail_TRAN_ERP(arrayList, conn, rs, stmt, stmtRead, sc);
						}
					}
				}
			}

			// 근태 반영 추가
			if (request.getParameter("TEA201_01APPVO") != null) {
				String TEA201_01APPVO = (String) request.getParameter("TEA201_01APPVO");
				
				JSONArray array = null;
				if (TEA201_01APPVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA201_01APPVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA201_01APPVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA201_01APPVO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String EA_EXE_ID = returnObject.get("EA_EXE_ID") != null ? (String) returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''") : "";
					if (jsonobj.get("EA_EXE_ID") != null) {
						EA_EXE_ID = (String) jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''");
					}

					returnObject.put("FACTORY_CODE", "000001");
					returnObject.put("EA_EXE_ID", EA_EXE_ID);
					returnObject.put("OPMAN_CODE", (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TEA201_01_IUD" 
					+ "\r\n"  + "@EA_EXE_ID='" 					+ EA_EXE_ID																				+ "'," 
					+ "\r\n"  + "@ISEQ =" 						+ jsonobj.get("ISEQ") 																	+ "," 
					+ "\r\n"  + "@EMP_CODE='" 					+ (String) jsonobj.get("EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ISSUE_DATE='" 				+ (String) jsonobj.get("ISSUE_DATE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@GBN_CODE =" 					+ jsonobj.get("GBN_CODE") 																+ "," 
					+ "\r\n"  + "@BIGO='" 						+ (String) jsonobj.get("BIGO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@FROM_TIME='" 					+ (String) jsonobj.get("FROM_TIME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@TO_TIME='" 					+ (String) jsonobj.get("TO_TIME").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@HOUR_CNT =" 					+ jsonobj.get("HOUR_CNT") 																+ "," 
					+ "\r\n"  + "@REQ_FLAG ='" 					+ ((Boolean.valueOf((boolean) jsonobj.get("REQ_FLAG"))) ? "1" : "0")					+ "'," 
					+ "\r\n"  + "@APP_FLAG ='" 					+ ((Boolean.valueOf((boolean) jsonobj.get("APP_FLAG"))) ? "1" : "0")					+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 						+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 						+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}

				
				String sql  = "EXEC SP_TEA201_KTDATA_SYNC"
				+ "\r\n"  + "@FACTORY_CODE ='" 				+ (String) returnObject.get("FACTORY_CODE").toString().trim().replace("'", "''")		+ "'," 
				+ "\r\n"  + "@EA_EXE_ID ='" 				+ (String) returnObject.get("EA_EXE_ID").toString().trim().replace("'", "''")			+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) returnObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'" 
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
            log.error("Error occurred: ", e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			}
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
