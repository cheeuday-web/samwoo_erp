package com.HR.WHR100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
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

import com.SA.WSA300.jvWSA312_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR100/jvWHR101_01_IUD")
public class jvWHR101_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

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
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			String TIN114VO = (String) request.getParameter("TIN114VO");

			if (TIN114VO != null) {
				JSONArray array = null;
				if (TIN114VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN114VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN114VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN114VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String BIRTH_DATE2 = "";
					if (jsonobj.get("BIRTH_DATE2") == null || jsonobj.get("BIRTH_DATE2").equals(null)) {
						BIRTH_DATE2 = "";
					} else {
						BIRTH_DATE2 = (String)jsonobj.get("BIRTH_DATE2");
					}
					
					String PASSPORT_LIMIT_DATE = "";
					if (jsonobj.get("PASSPORT_LIMIT_DATE") == null || jsonobj.get("PASSPORT_LIMIT_DATE").equals(null)) {
						PASSPORT_LIMIT_DATE = "";
					} else {
						PASSPORT_LIMIT_DATE = (String)jsonobj.get("PASSPORT_LIMIT_DATE");
					}
					
					String WORK_END_DATE2 = "";
					if (jsonobj.get("WORK_END_DATE2") == null || jsonobj.get("WORK_END_DATE2").equals(null)) {
						WORK_END_DATE2 = "";
					} else {
						WORK_END_DATE2 = (String)jsonobj.get("WORK_END_DATE2");
					}
					
					String ADMISSION_DATE2 = "";
					if (jsonobj.get("ADMISSION_DATE2") == null || jsonobj.get("ADMISSION_DATE2").equals(null)) {
						ADMISSION_DATE2 = "";
					} else {
						ADMISSION_DATE2 = (String)jsonobj.get("ADMISSION_DATE2");
					}
					
					String STAY_FROM_DATE2 = "";
					if (jsonobj.get("STAY_FROM_DATE2") == null || jsonobj.get("STAY_FROM_DATE2").equals(null)) {
						STAY_FROM_DATE2 = "";
					} else {
						STAY_FROM_DATE2 = (String)jsonobj.get("STAY_FROM_DATE2");
					}
					
					String STAY_TO_DATE2 = "";
					if (jsonobj.get("STAY_TO_DATE2") == null || jsonobj.get("STAY_TO_DATE2").equals(null)) {
						STAY_TO_DATE2 = "";
					} else {
						STAY_TO_DATE2 = (String)jsonobj.get("STAY_TO_DATE2");
					}
					
					String WORK_CONTRACT_FROM_DATE2 = "";
					if (jsonobj.get("WORK_CONTRACT_FROM_DATE2") == null || jsonobj.get("WORK_CONTRACT_FROM_DATE2").equals(null)) {
						WORK_CONTRACT_FROM_DATE2 = "";
					} else {
						WORK_CONTRACT_FROM_DATE2 = (String)jsonobj.get("WORK_CONTRACT_FROM_DATE2");
					}
					
					String WORK_CONTRACT_TO_DATE2 = "";
					if (jsonobj.get("WORK_CONTRACT_TO_DATE2") == null || jsonobj.get("WORK_CONTRACT_TO_DATE2").equals(null)) {
						WORK_CONTRACT_TO_DATE2 = "";
					} else {
						WORK_CONTRACT_TO_DATE2 = (String)jsonobj.get("WORK_CONTRACT_TO_DATE2");
					}
					String KT_DEFAULT_FLAG = "0";
					if ((String)jsonobj.get("KT_DEFAULT_FLAG").toString().replace("'", "''") == "true"||jsonobj.get("KT_DEFAULT_FLAG").equals(true)){
						KT_DEFAULT_FLAG = "1";
		            }
					String REAL_USER_GBN = "0";
					if ((String)jsonobj.get("REAL_USER_GBN").toString().replace("'", "''") == "true"||jsonobj.get("REAL_USER_GBN").equals(true)){
						REAL_USER_GBN = "1";
		            }
					String MESSENGER_FLAG = "0";
					if ((String)jsonobj.get("MESSENGER_FLAG").toString().replace("'", "''") == "true"||jsonobj.get("MESSENGER_FLAG").equals(true)){
						MESSENGER_FLAG = "1";
		            }
					String PAYCAL_FLAG = "0";
					if ((String)jsonobj.get("PAYCAL_FLAG").toString().replace("'", "''") == "true"||jsonobj.get("PAYCAL_FLAG").equals(true)){
						PAYCAL_FLAG = "1";
		            }	
					String DISABILITY_FLAG = "0";
					if ((String)jsonobj.get("DISABILITY_FLAG").toString().replace("'", "''") == "true"||jsonobj.get("DISABILITY_FLAG").equals(true)){
						DISABILITY_FLAG = "1";
		            }
					String EMPMNTINS_YN = "0";
					if ((String)jsonobj.get("EMPMNTINS_YN").toString().replace("'", "''") == "true"||jsonobj.get("EMPMNTINS_YN").equals(true)){
						EMPMNTINS_YN = "1";
		            }
					String DWELL_GBN = "0";
					if ((String)jsonobj.get("DWELL_GBN").toString().replace("'", "''") == "true"||jsonobj.get("DWELL_GBN").equals(true)){
						DWELL_GBN = "1";
		            }
					String BOOK_FLAG = "0";
					if ((String)jsonobj.get("BOOK_FLAG").toString().replace("'", "''") == "true"||jsonobj.get("BOOK_FLAG").equals(true)){
						BOOK_FLAG = "1";
		            }
					

					String ENGLISH_NAME = "";
					if (jsonobj.get("ENGLISH_NAME") != null){
						ENGLISH_NAME = (String)jsonobj.get("ENGLISH_NAME").toString().replace("'", "''");
		            }
					String NICK_NAME = "";
					if (jsonobj.get("NICK_NAME") != null){
						NICK_NAME = (String)jsonobj.get("NICK_NAME").toString().replace("'", "''");
		            }
					String JOIN_DATE_1 = "";
					if (jsonobj.get("JOIN_DATE_1") == null || jsonobj.get("JOIN_DATE_1").equals(null)) {
						JOIN_DATE_1 = "";
					} else {
						JOIN_DATE_1 = (String)jsonobj.get("JOIN_DATE_1");
					}
					String PROD_DEPT = "";
					if (jsonobj.get("PROD_DEPT") != null){
						PROD_DEPT = (String)jsonobj.get("PROD_DEPT").toString().replace("'", "''");
		            }
					String OUTCUST_CODE = "";
					if (jsonobj.get("OUTCUST_CODE") != null){
						OUTCUST_CODE = (String)jsonobj.get("OUTCUST_CODE").toString().replace("'", "''");
		            }
					String OUTCUST_CODE_GBN = "";
					if (jsonobj.get("OUTCUST_CODE_GBN") != null){
						OUTCUST_CODE_GBN = (String)jsonobj.get("OUTCUST_CODE_GBN").toString().replace("'", "''");
		            }
					String JOIN_DATE2_1 = "";
					if (jsonobj.get("JOIN_DATE2_1") != null){
						JOIN_DATE2_1 = (String)jsonobj.get("JOIN_DATE2_1").toString().replace("'", "''");
		            }

					String RETIRE_DATE2 = "";
					if (jsonobj.get("RETIRE_DATE2") != null){
						RETIRE_DATE2 = (String)jsonobj.get("RETIRE_DATE2").toString().replace("'", "''");
		            }


					String PASSPORT_NO = "";
					if (jsonobj.get("PASSPORT_NO") != null){
						PASSPORT_NO = (String)jsonobj.get("PASSPORT_NO").toString().replace("'", "''");
		            }
					

					String LAST_SCHOOL_CAREER = "";
					if (jsonobj.get("LAST_SCHOOL_CAREER") != null){
						LAST_SCHOOL_CAREER = (String)jsonobj.get("LAST_SCHOOL_CAREER").toString().replace("'", "''");
		            }

					String MAJOR_NAME = "";
					if (jsonobj.get("MAJOR_NAME") != null){
						MAJOR_NAME = (String)jsonobj.get("MAJOR_NAME").toString().replace("'", "''");
		            }
					
					
					String sql = "EXEC SP_WHR101_01_IUD"
					+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@BASE_NAME='" 			+ (String)jsonobj.get("BASE_NAME").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@ENGLISH_NAME='" 		+ ENGLISH_NAME 																		+ "',"
					+ "\r\n"  + "@NICK_NAME='" 			+ NICK_NAME 																		+ "',"   // 고객발주번호(PO/NO)
					+ "\r\n"  + "@DEPARTMENT_CODE='" 	+ (String)jsonobj.get("DEPARTMENT_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@SEX_FLAG='" 			+ (String)jsonobj.get("SEX_FLAG").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@JOIN_DATE='" 			+ JOIN_DATE_1 																		+ "',"
					+ "\r\n"  + "@JOIN_DATE2='" 		+ JOIN_DATE2_1 																		+ "',"
					+ "\r\n"  + "@LEVEL_CODE='" 		+ (String)jsonobj.get("LEVEL_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@IDENTIFICATION_NO='" 	+ (String)jsonobj.get("IDENTIFICATION_NO").toString().trim().replace("'", "''") 	+ "',"
					+ "\r\n"  + "@HANDPHONE_NO='" 		+ (String)jsonobj.get("HANDPHONE_NO").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@TELEEPHONE_NO='" 		+ (String)jsonobj.get("TELEPHONE_NO").toString().trim().replace("'", "''") 			+ "',"

					+ "\r\n"  + "@ZIP_CODE='" 			+ (String)jsonobj.get("ZIP_CODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@ADDRESS='" 			+ (String)jsonobj.get("ADDRESS").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@E_MAIL='" 			+ (String)jsonobj.get("E_MAIL").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@TEL_NO2='" 			+ (String)jsonobj.get("TEL_NO2").toString().trim().replace("'", "''") 				+ "',"

					+ "\r\n"  + "@FAX_NO='" 			+ (String)jsonobj.get("FAX_NO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@NESUN_NO='" 			+ (String)jsonobj.get("NESUN_NO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@CAPS_ID='" 			+ (String)jsonobj.get("CAPS_ID").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@CAPS_CONN_FLAG='" 	+ (String)jsonobj.get("CAPS_CONN_FLAG").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@NATIVE_GBN='" 		+ (String)jsonobj.get("NATIVE_GBN").toString().trim().replace("'", "''") 			+ "',"

					+ "\r\n"  + "@REAL_USER_GBN='" 		+ REAL_USER_GBN 																	+ "',"
					+ "\r\n"  + "@MESSENGER_FLAG='" 	+ REAL_USER_GBN 																	+ "',"
					+ "\r\n"  + "@PAYCAL_FLAG='" 		+ PAYCAL_FLAG 																		+ "',"
					+ "\r\n"  + "@DWELL_GBN='" 			+ DWELL_GBN 																		+ "',"
							

					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@BIRTH_DATE='" 		+ BIRTH_DATE2 																		+ "',"
					+ "\r\n"  + "@NATIONALITY_CODE='" 	+ (String)jsonobj.get("NATIONALITY_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@PASSPORT_NO='" 		+ PASSPORT_NO 																		+ "',"

					+ "\r\n"  + "@PASSPORT_LIMIT_DATE='" + PASSPORT_LIMIT_DATE 																+ "',"
					+ "\r\n"  + "@WORK_END_DATE='" 		 + WORK_END_DATE2 																	+ "',"
					+ "\r\n"  + "@ADMISSION_DATE='" 	 + ADMISSION_DATE2 																	+ "',"
					+ "\r\n"  + "@STAY_FROM_DATE='" 	 + STAY_FROM_DATE2 																	+ "',"
					+ "\r\n"  + "@STAY_TO_DATE='" 		 + STAY_TO_DATE2 																	+ "',"
					+ "\r\n"  + "@WORK_CONTRACT_FROM_DATE='" 	+ WORK_CONTRACT_FROM_DATE2 													+ "',"
					+ "\r\n"  + "@WORK_CONTRACT_TO_DATE='" 	 	+ WORK_CONTRACT_TO_DATE2 													+ "',"
					+ "\r\n"  + "@RETIRE_DATE='" 	 	 + RETIRE_DATE2 																	+ "',"
					
					+ "\r\n"  + "@PROD_DEPT='" 			+ PROD_DEPT 																		+ "',"
					+ "\r\n"  + "@SERVICE_PLACE='" 		+ (String)jsonobj.get("SERVICE_PLACE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@PART_TIME_FLAG='" 	+ (String)jsonobj.get("PART_TIME_FLAG").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@OUTCUST_CODE='" 		+ OUTCUST_CODE 																		+ "',"
					+ "\r\n"  + "@KT_DEFAULT_FLAG='" 	+ KT_DEFAULT_FLAG 																	+ "',"
					+ "\r\n"  + "@OUTCUST_CODE_GBN='" 	+ OUTCUST_CODE_GBN 																	+ "',"
					+ "\r\n"  + "@PAY_GROUP_CODE='" 	+ (String)jsonobj.get("PAY_GROUP_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@PAY_TYPE_CODE='" 		+ (String)jsonobj.get("PAY_TYPE_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@EMPMNTINS_YN='" 		+ EMPMNTINS_YN 																		+ "',"
					+ "\r\n"  + "@BOOK_FLAG='" 			+ BOOK_FLAG 																		+ "',"
					+ "\r\n"  + "@GRADE='" 				+ (String)jsonobj.get("GRADE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@HO='" 				+ (String)jsonobj.get("HO").toString().trim().replace("'", "''") 					+ "',"
					+ "\r\n"  + "@PRACTICE_FLAG='" 		+ (String)jsonobj.get("PRACTICE_FLAG").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@FAMILY_CNT='" 		+ jsonobj.get("FAMILY_CNT")															+ "',"
					+ "\r\n"  + "@FMT20_CNT='" 			+ jsonobj.get("FMT20_CNT")															+ "',"
					+ "\r\n"  + "@TAX_APPLY_RATE=" 		+ jsonobj.get("TAX_APPLY_RATE")														+ ","
					+ "\r\n"  + "@DISABILITY_FLAG='" 	+ DISABILITY_FLAG 																	+ "',"
					+ "\r\n"  + "@BANK_CODE='" 			+ (String)jsonobj.get("BANKCODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@ACCT_CODE='" 			+ (String)jsonobj.get("ACCT_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@LAST_SCHOOL_CAREER='" + LAST_SCHOOL_CAREER															 	+ "',"
					+ "\r\n"  + "@MAJOR_NAME='" 		+ MAJOR_NAME 																		+ "',"
					+ "\r\n"  + "@PLANT_CODE='" 		+ (String)jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'"
					;	
					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 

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
