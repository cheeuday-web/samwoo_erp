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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR100/jvWHR104_01_IUD")
public class jvWHR104_01_IUD extends HttpServlet { //대륭 자바 소스명(jvWHR104_01_IUD2)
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


			if (request.getParameter("TIN114VO") != null) {// tab1, 인사기본 /명령정보
				String TIN114VO = (String) request.getParameter("TIN114VO"); 
				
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

					String REAL_USER_GBN = "0";
					if ((String)jsonobj.get("REAL_USER_GBN").toString().trim().replace("'", "''")  == "true"){
						REAL_USER_GBN = "1";
		            }
					String MESSENGER_FLAG = "0";
					if ((String)jsonobj.get("MESSENGER_FLAG").toString().trim().replace("'", "''")  == "true"){
						MESSENGER_FLAG = "1";
		            }
					String PAYCAL_FLAG = "0";
					if ((String)jsonobj.get("PAYCAL_FLAG").toString().trim().replace("'", "''")  == "true"){
						PAYCAL_FLAG = "1";
		            }	
					String EMPMNTINS_YN = "0";
					if ((String)jsonobj.get("EMPMNTINS_YN").toString().trim().replace("'", "''")  == "true"){
						EMPMNTINS_YN = "1";
		            }	
					
					String DWELL_GBN = "0";
					if ((String)jsonobj.get("DWELL_GBN").toString().trim().replace("'", "''")  == "true"){
						DWELL_GBN = "1";
		            }
					
					String CRRMK = "";
					if (jsonobj.get("CRRMK") != null) {
						CRRMK = (String)jsonobj.get("CRRMK").toString().trim().replace("'", "''");
					}
					
					String NATIONALITY_CODE = "";
					if (jsonobj.get("NATIONALITY_CODE") != null) {
						NATIONALITY_CODE = (String)jsonobj.get("NATIONALITY_CODE").toString().trim().replace("'", "''");
					}
					
					String TELEEPHONE_NO = "";
					if (jsonobj.get("TELEEPHONE_NO") != null) {
						TELEEPHONE_NO = (String)jsonobj.get("TELEEPHONE_NO").toString().trim().replace("'", "''");
					}
	
					String sql = "EXEC SP_WEB_WHR104_01_IUD"
					+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SEQ='" 				+ (String)jsonobj.get("SEQ").toString().trim().replace("'", "''") 				+ "',"     
					+ "\r\n"  + "@BASE_NAME='" 			+ (String)jsonobj.get("BASE_NAME").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@DEPARTMENT_CODE='" 	+ (String)jsonobj.get("DEPARTMENT_CODE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@SEX_FLAG='" 			+ (String)jsonobj.get("SEX_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@JOIN_DATE='" 			+ (String)jsonobj.get("JOIN_DATE2").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@RETIRE_DATE='" 		+ (String)jsonobj.get("RETIRE_DATE2").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@LEVEL_CODE='" 		+ (String)jsonobj.get("LEVEL_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@IDENTIFICATION_NO='" 	+ (String)jsonobj.get("IDENTIFICATION_NO").toString().trim().replace("'", "''") + "',"     
					+ "\r\n"  + "@HANDPHONE_NO='" 		+ (String)jsonobj.get("HANDPHONE_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ZIP_CODE='" 			+ (String)jsonobj.get("ZIP_CODE").toString().trim().replace("'", "''") 			+ "'," 
					
					+ "\r\n"  + "@ADDRESS='" 			+ (String)jsonobj.get("ADDRESS").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@E_MAIL='" 			+ (String)jsonobj.get("E_MAIL").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@TEL_NO2='" 			+ (String)jsonobj.get("TEL_NO2").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@FAX_NO='" 			+ (String)jsonobj.get("FAX_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@NESUN_NO='" 			+ (String)jsonobj.get("NESUN_NO").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@CAPS_ID='" 			+ (String)jsonobj.get("CAPS_ID").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CAPS_CONN_FLAG='" 	+ (String)jsonobj.get("CAPS_CONN_FLAG").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@NATIVE_GBN='" 		+ (String)jsonobj.get("NATIVE_GBN").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@REAL_USER_GBN='" 		+ REAL_USER_GBN 																+ "',"     
					+ "\r\n"  + "@MESSENGER_FLAG='" 	+ MESSENGER_FLAG 																+ "'," 
					+ "\r\n"  + "@EMPMNTINS_YN='" 		+ EMPMNTINS_YN																	+ "',"  
					+ "\r\n"  + "@PAYCAL_FLAG='" 		+ PAYCAL_FLAG																	+ "',"     
					+ "\r\n"  + "@DWELL_GBN='" 			+ DWELL_GBN																		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@IUD='" 				+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@BIRTH_DATE='" 		+ (String)jsonobj.get("BIRTH_DATE2").toString().trim().replace("'", "''")  		+ "',"  
					+ "\r\n"  + "@BIRTH_LUNAR_GBN='" 	+ (String)jsonobj.get("BIRTH_LUNAR_GBN").toString().trim().replace("'", "''")  	+ "',"    
					+ "\r\n"  + "@NATIONALITY_CODE='" 	+ NATIONALITY_CODE 																+ "'," 
					+ "\r\n"  + "@TELEPHONE_NO='" 		+ (String)jsonobj.get("TELEPHONE_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@REQ_FLAG='" 			+ (String)jsonobj.get("REQ_FLAG").toString().trim().replace("'", "''") 			+ "'"     
					;
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
		
			if (request.getParameter("TIN103VO") != null && request.getParameter("TIN103VO")!="") { // tab2. 경력사항 grid
				String TIN103VO = (String) request.getParameter("TIN103VO");
				
				JSONArray array = null;
				if (TIN103VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN103VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN103VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN103VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String CRRMK = "";
					if (jsonobj.get("CRRMK") != null) {
						CRRMK = (String)jsonobj.get("CRRMK").toString().trim().replace("'", "''");
					}
					

					String sql = "EXEC SP_WEB_F_IN_101_04_Window_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@CRRSBN='" 		+ (String)jsonobj.get("CRRSBN").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CRRSEQ='" 		+ (String)jsonobj.get("CRRSEQ").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@CRRETYMD='" 		+ (String)jsonobj.get("CRRETYMD2").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ERRRTYMD='" 		+ (String)jsonobj.get("ERRRTYMD2").toString().trim().replace("'", "''")			+ "',"     
					+ "\r\n"  + "@CRRJCKN='" 		+ (String)jsonobj.get("CRRJCKN").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CRRCPN='" 		+ (String)jsonobj.get("CRRCPN").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@CRRJOB='" 		+ (String)jsonobj.get("CRRJOB").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CRRMK='" 			+ CRRMK 																		+ "',"     
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+"\r\n"   + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'"
					;	
					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TIN106VO") != null && request.getParameter("TIN106VO") != "") { // tab2, 병역
				String TIN106VO = (String) request.getParameter("TIN106VO");
				
				JSONArray array = null;
				if (TIN106VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN106VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN106VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN106VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					
					String sql = "EXEC SP_WEB_F_IN_101_07_Window_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@MTSSBN='" 		+ (String)jsonobj.get("MTSSBN").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSSERVICE='" 	+ (String)jsonobj.get("MTSSERVICE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@MTSARMY='" 		+ (String)jsonobj.get("MTSARMY").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSARM='" 		+ (String)jsonobj.get("MTSARM").toString().trim().replace("'", "''")		+ "',"     
					+ "\r\n"  + "@MTSKIND='" 		+ (String)jsonobj.get("MTSKIND").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSRANK='" 		+ (String)jsonobj.get("MTSRANK").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@MTSNO='" 			+ (String)jsonobj.get("MTSNO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSSYMD='" 		+ (String)jsonobj.get("MTSSYMD2").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSEYMD='" 		+ (String)jsonobj.get("MTSEYMD2").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MTSMIPIL='" 		+ (String)jsonobj.get("MTSMIPIL").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@MTSGBN='" 		+ (String)jsonobj.get("MTSGBN").toString().trim().replace("'", "''") 		+ "',"    
					+"\r\n"   + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'"
					;	
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			if (request.getParameter("TIN127VO") != null  && request.getParameter("TIN127VO")!="") { // tab2, 여권/비자
				String TIN127VO = (String) request.getParameter("TIN127VO");
				
				JSONArray array = null;
				if (TIN127VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN127VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN127VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN127VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String PASS_SEQ = "0";
					if (jsonobj.get("PASS_SEQ") != null) {
						PASS_SEQ = (String)jsonobj.get("PASS_SEQ");
					}
					
					String USE_FLAG = "0";
					if (jsonobj.get("USE_FLAG") != null) {
						if (jsonobj.get("USE_FLAG").equals(true)) {
							USE_FLAG = "1";
						}
					}
					
					String sql = "EXEC SP_TIN127_IUD" 
					+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 	+ "',"     
					//+ "\r\n"  + "@PASS_SEQ='" 		+ PASS_SEQ 																	+ "'," 
					+ "\r\n"  + "@PASSGBN='" 		+ (String)jsonobj.get("PASSGBN").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ISSUE_NO='" 		+ (String)jsonobj.get("ISSUE_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ISSUE_DATE='" 	+ (String)jsonobj.get("ISSUE_DATE2").toString().trim().replace("'", "''")	+ "',"     
					+ "\r\n"  + "@EXP_DATE='" 		+ (String)jsonobj.get("EXP_DATE2").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@VISA_TYPE='" 		+ (String)jsonobj.get("VISA_TYPE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@MAX_STAY='" 		+ (String)jsonobj.get("MAX_STAY").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ISSUE_COST='" 	+ (String)jsonobj.get("ISSUE_COST").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@USE_FLAG='" 		+ USE_FLAG																	+ "',"     
					+ "\r\n"  + "@PASSREFE='" 		+ (String)jsonobj.get("PASSREFE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'" 
					;
					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TIN119VO") != null) {
				String TIN119VO = (String) request.getParameter("TIN119VO"); // tab3. 학력-연수
				
				JSONArray array = null;
				if (TIN119VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN119VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN119VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN119VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WEB_F_IN_101_03_Window_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@SCLSBN='" 		+ (String)jsonobj.get("SCLSBN").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SCLSYMD='" 		+ (String)jsonobj.get("SCLSYMD2").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SCLEYMD='" 		+ (String)jsonobj.get("SCLEYMD2").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@SCLSEQ='" 		+ (String)jsonobj.get("SCLSEQ").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SCLGBN='" 		+ (String)jsonobj.get("SCLGBN").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SCLNAME='" 		+ (String)jsonobj.get("SCLNAME").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@SCLDPTR='" 		+ (String)jsonobj.get("SCLDPTR").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SCLRMK='" 		+ (String)jsonobj.get("SCLRMK").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 	
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
					;
							
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			

			if (request.getParameter("TIN118VO") != null) { // tab3, 자격증
				String TIN118VO = (String) request.getParameter("TIN118VO");
				
				JSONArray array = null;
				if (TIN118VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN118VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN118VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN118VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String LCSUYMD_ALARM_FLAG = "0";
					if (jsonobj.get("LCSUYMD_ALARM_FLAG") != null) {
						LCSUYMD_ALARM_FLAG = ((Boolean.valueOf((boolean) jsonobj.get("LCSUYMD_ALARM_FLAG"))) ? "1" : "0");
					}
					
					String sql = "EXEC SP_WEB_WHR104_15_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@LCSSBN='" 		+ (String)jsonobj.get("LCSSBN").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LCSSEQ='" 		+ (String)jsonobj.get("LCSSEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LCSCYMD='" 		+ (String)jsonobj.get("LCSCYMD2").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@LCSLCOD='" 		+ (String)jsonobj.get("LCSLCOD").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LCSNO='" 			+ (String)jsonobj.get("LCSNO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LCSORGAN='" 		+ (String)jsonobj.get("LCSORGAN").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@PAY_FLAG='" 		+ (String)jsonobj.get("PAY_FLAG").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@LCSUYMD='" 		+ (String)jsonobj.get("LCSUYMD2").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") 			+ "'," 	
					+ "\r\n"  + "@LCSUYMD_ALARM_FLAG='" + LCSUYMD_ALARM_FLAG													+ "'," 	
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'," 	
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'" 
					;
							
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			

			if (request.getParameter("TIN112VO") != null) { // tab3. 학력,연수/자격,면허/외국어
				String TIN112VO = (String) request.getParameter("TIN112VO");
				JSONArray array = null;
				
				if (TIN112VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN112VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN112VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN112VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String FRLLRMK = "";
					if (jsonobj.get("FRLLRMK") != null) {
						FRLLRMK = (String)jsonobj.get("FRLLRMK");
					}
					
					String sql = "EXEC SP_WEB_F_IN_101_05_Window_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@FRLSBN='" 		+ (String)jsonobj.get("FRLSBN").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@FRLSEQ='" 		+ (String)jsonobj.get("FRLSEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@FRLFRL='" 		+ (String)jsonobj.get("FRLFRL").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@FRLCOMPR='" 		+ (String)jsonobj.get("FRLCOMPR").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@FRLWRITE='" 		+ (String)jsonobj.get("FRLWRITE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@FRLCONVE='" 		+ (String)jsonobj.get("FRLCONVE").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@FRLLRMK='" 		+ (String)jsonobj.get("FRLLRMK").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'" 
					;
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			

			if (request.getParameter("TIN128VO") != null) { // tab4, 파견근무
				String TIN128VO = (String) request.getParameter("TIN128VO");
				
				JSONArray array = null;
				if (TIN128VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN128VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN128VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN128VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WEB_WHR104_11_IUD " 
					+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@COL_SEQ='" 			+ (String)jsonobj.get("COL_SEQ").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@DISPATCH_DATE='" 		+ (String)jsonobj.get("DISPATCH_DATE2").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@RETURN_DATE='" 		+ (String)jsonobj.get("RETURN_DATE2").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@DISPATCH_COUNTRY='" 	+ (String)jsonobj.get("DISPATCH_COUNTRY").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@BIGO='" 				+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@IUD='" 				+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
					;
							
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TIN129VO") != null) { // TAB4, 노조가입
				String TIN129VO = (String) request.getParameter("TIN129VO");
				JSONArray array = null;
				if (TIN129VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN129VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN129VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN129VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WEB_WHR104_12_IUD " 
					+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@COL_SEQ='" 		+ (String)jsonobj.get("COL_SEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@JOIN_DATE='" 		+ (String)jsonobj.get("JOIN_DATE2").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@QUIT_DATE='" 		+ (String)jsonobj.get("QUIT_DATE2").toString().trim().replace("'", "''") 	+ "',"    
					+ "\r\n"  + "@UNION_NAME='" 	+ (String)jsonobj.get("UNION_NAME").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'" 
					;
					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			if (request.getParameter("TIN114DVO") != null) { // tab5, 파일자료
				String TIN114DVO = (String) request.getParameter("TIN114DVO");
				JSONArray array = null;
				if (TIN114DVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN114DVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN114DVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN114DVO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String EMPLOYEE_NO = "";
					if (jsonobj.get("EMPLOYEE_NO") != null) {
						EMPLOYEE_NO = (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''");
					}
					
					String COL_NAME = "";
					if (jsonobj.get("COL_NAME") != null) {
						COL_NAME = (String)jsonobj.get("COL_NAME").toString().replace("'", "''");
					}
					
					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
						BIGO = (String)jsonobj.get("BIGO").toString().replace("'", "''");
					}
					
					String DELETE_FLAG = "0";
					if (jsonobj.get("DELETE_FLAG") != null) {
						DELETE_FLAG = (String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''");
					}
					
					String DOCU_NAME = "";
					if (jsonobj.get("DOCU_NAME") != null) {
						DOCU_NAME = (String)jsonobj.get("DOCU_NAME").toString().replace("'", "''");
					}
					
					String FILE_SIZE = "";
					if (jsonobj.get("FILE_SIZE") != null) {
						FILE_SIZE = (String)jsonobj.get("FILE_SIZE").toString().replace("'", "''");
					}
					
					String FILE_EXT = "";
					if (jsonobj.get("FILE_EXT") != null) {
						FILE_EXT = (String)jsonobj.get("FILE_EXT").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WEB_WHR104_13_IUD " 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"     
					+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@DOCU_CODE='" 		+ (String)jsonobj.get("DOCU_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@COL_NAME='" 		+ (String)jsonobj.get("COL_NAME").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@DOCU_NAME='" 		+ (String)jsonobj.get("DOCU_NAME").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@FILE_SIZE='" 		+ (String)jsonobj.get("FILE_SIZE").toString().trim().replace("'", "''") 	+ "',"    
					+ "\r\n"  + "@FILE_EXT='" 		+ (String)jsonobj.get("FILE_EXT").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'" 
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
