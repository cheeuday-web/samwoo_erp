package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.Iterator;
import java.util.TimeZone;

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
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_Calendar_IUD")
public class jvStoreFunction_Calendar_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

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
			
			request.setCharacterEncoding("UTF-8");    // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			if (request.getParameter("TCO741VO") != null) {
				JSONArray array = null;
				
				String TCO741VO = (String) request.getParameter("TCO741VO");
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TCO741VO);
				
				JSONObject jsonObject = (JSONObject) object;
				array = new JSONArray();
				array.add(jsonObject);
				
				Iterator<JSONObject> iterator = array.iterator();			
				while (iterator.hasNext())
				{
					JSONObject jsonobj = (JSONObject) iterator.next();	
					
					String startDateStr  = (String)jsonobj.get("startDate");
					String endDateStr  = (String)jsonobj.get("endDate");
					String startDateYmdSource = toYmdSource(startDateStr);
					String endDateYmdSource = toYmdSource(endDateStr);

					String allDay = "";
					
					SimpleDateFormat dt;
					SimpleDateFormat transFormat;
					String sTime = "";
					String dTime = "";
					
					dt = new SimpleDateFormat("yyyy-MM-dd");
					transFormat = new SimpleDateFormat("yyyyMMdd");

					if (jsonobj.get("allDay").equals(true)) {
						allDay = "1";
					} else {
						allDay = "0";
						sTime = normalizeHm(jsonobj.get("startTime"));
						dTime = normalizeHm(jsonobj.get("endTime"));

						if (sTime.equals("")) {
							sTime = toHmSource(startDateStr);
						}

						if (dTime.equals("")) {
							dTime = toHmSource(endDateStr);
						}
					}
					
					Date startDate = dt.parse(startDateYmdSource);
					Date endDate = dt.parse(endDateYmdSource);
		
					String sDate = transFormat.format(startDate);
					String dDate = transFormat.format(endDate);
					
					String calendarId = "";
					if (jsonobj.get("calendarId") != null) {
						calendarId = (String)jsonobj.get("calendarId").toString().replace("'", "''");
					}
				
					String sql = "EXEC SP_WEB_STORE_FUNCTION_TCO741_IUD"
					+ "\r\n"  + "@EMPLOYEE_NO='" 			+ (String)jsonobj.get("empNo").toString().trim().replace("'", "''")   + "'," 
					+ "\r\n"  + "@DEPT_CODE='" 				+ (String)jsonobj.get("deptNo")  											+ "'," 
					+ "\r\n"  + "@TITLE='" 					+ (String)jsonobj.get("title").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@DESCRIPTION='" 			+ (String)jsonobj.get("description").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@COL_SEQ=" 				+ jsonobj.get("colSeq")	  													+ "," 
					+ "\r\n"  + "@REG_DATE='" 				+ (String)jsonobj.get("regDate")   											+ "'," 
					+ "\r\n"  + "@START_DATE='" 			+  sDate 																	+ "'," 
					+ "\r\n"  + "@END_DATE='" 				+  dDate 																	+ "'," 
					+ "\r\n"  + "@START_TIME='" 			+  sTime 																	+ "'," 
					+ "\r\n"  + "@END_TIME='" 				+  dTime 																	+ "'," 
					+ "\r\n"  + "@ALLDAY_FLAG='" 			+  allDay																	+ "'," 
					+ "\r\n"  + "@CALENDAR_ID='" 			+  calendarId																+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''")   		+ "'"
					;
	
					log.info(sql);
					
					stmtRead = conn.createStatement();
					rs = stmtRead.executeQuery(sql);
					
					ResultSetMetaData rm = rs.getMetaData();
	
					while(rs.next())
					{
						returnObject.put("CALENDAR_ID", calendarId);
						returnObject.put("REG_DATE", rs.getString("REG_DATE"));
						returnObject.put("COL_SEQ", rs.getInt("COL_SEQ"));
						returnObject.put("REGMAN_CODE", rs.getString("REGMAN_CODE")); 
					}
				}// 키로 공유자 넣기
				
			}
			
			
			ArrayList<String> users = new ArrayList<>();
			
			if (request.getParameter("TCO741_03VO") != null) {
				String TCO741_03VO = (String) request.getParameter("TCO741_03VO");
				
				JSONArray array = null;
				if (TCO741_03VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TCO741_03VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TCO741_03VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TCO741_03VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String REG_DATE = (String) returnObject.get("REG_DATE");
					int COL_SEQ =  (int)returnObject.get("COL_SEQ");
					String REGMAN_CODE = (String) returnObject.get("REGMAN_CODE");
					
					String SHARE_VIEW_GUBUN_CODE = "0";
					if (jsonobj.get("SHARE_VIEW_GUBUN_CODE") != null) {
						SHARE_VIEW_GUBUN_CODE = (String)jsonobj.get("SHARE_VIEW_GUBUN_CODE").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TCO741_03_IUD" 
					+ "\r\n"  + "@REG_DATE='" 						+ REG_DATE   																		+ "'," 
					+ "\r\n"  + "@REGMAN_CODE='" 					+ REGMAN_CODE 																		+ "'," 
					+ "\r\n"  + "@COL_SEQ='" 						+ COL_SEQ 																			+ "'," 
					+ "\r\n"  + "@SHAREMAN_CODE='" 					+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@BIGO='" 							+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''")					+ "'," 
					+ "\r\n"  + "@SHARE_VIEW_GUBUN_CODE='" 			+ SHARE_VIEW_GUBUN_CODE																+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 					+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")			+ "'," 
					+ "\r\n"  + "@IUD='" 							+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''")   				+ "'"
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
					
					users.add((String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''"));
				}
			}
			
			// 공유일정의 경우 메일 보낸다.
			if (returnObject.get("CALENDAR_ID") == "03" || returnObject.get("CALENDAR_ID").equals("03")) {
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TCO741_03_GET_SEND_MAIL_USER"
				+ "\r\n"  + "@REG_DATE='" 					+ (String)returnObject.get("REG_DATE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@REGMAN_CODE='" 				+ (String)returnObject.get("REGMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@COL_SEQ='" 					+ (String)returnObject.get("COL_SEQ").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@USERS='" 						+ users.toString().trim().replace("[", "").replace("]", "").replaceAll(" ", "")			+ "'" 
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

	private String toYmdSource(String dateTimeValue) {
		if (dateTimeValue == null) {
			return "";
		}

		String value = dateTimeValue.trim();
		Date parsedDate = parseIsoDateTime(value);

		if (parsedDate != null) {
			SimpleDateFormat ymdFormat = new SimpleDateFormat("yyyy-MM-dd");
			ymdFormat.setTimeZone(TimeZone.getTimeZone("Asia/Seoul"));
			return ymdFormat.format(parsedDate);
		}

		if (value.length() >= 10) {
			return value.substring(0, 10);
		}

		return value;
	}

	private String normalizeHm(Object hmValue) {
		if (hmValue == null) {
			return "";
		}

		String value = hmValue.toString().trim();
		if (value.length() == 5 && value.charAt(2) == ':') {
			return value.substring(0, 2) + value.substring(3, 5);
		}

		if (value.length() == 4) {
			return value;
		}

		return "";
	}

	private String toHmSource(String dateTimeValue) {
		if (dateTimeValue == null) {
			return "";
		}

		String value = dateTimeValue.trim();
		Date parsedDate = parseIsoDateTime(value);

		if (parsedDate != null) {
			SimpleDateFormat hmFormat = new SimpleDateFormat("HHmm");
			hmFormat.setTimeZone(TimeZone.getTimeZone("Asia/Seoul"));
			return hmFormat.format(parsedDate);
		}

		int tIndex = value.indexOf('T');

		if (tIndex < 0) {
			tIndex = value.indexOf(' ');
		}

		if (tIndex > -1 && value.length() >= tIndex + 6 && value.charAt(tIndex + 3) == ':') {
			return value.substring(tIndex + 1, tIndex + 3) + value.substring(tIndex + 4, tIndex + 6);
		}

		return "";
	}

	private Date parseIsoDateTime(String value) {
		if (value == null || value.equals("")) {
			return null;
		}

		if (!hasTimezoneInfo(value)) {
			return null;
		}

		String[] patterns = new String[] {
			"yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
			"yyyy-MM-dd'T'HH:mm:ss.SSSXX",
			"yyyy-MM-dd'T'HH:mm:ss.SSSX",
			"yyyy-MM-dd'T'HH:mm:ssXXX",
			"yyyy-MM-dd'T'HH:mm:ssXX",
			"yyyy-MM-dd'T'HH:mm:ssX",
			"yyyy-MM-dd'T'HH:mmXXX",
			"yyyy-MM-dd'T'HH:mmXX",
			"yyyy-MM-dd'T'HH:mmX"
		};

		for (String pattern : patterns) {
			try {
				SimpleDateFormat isoFormat = new SimpleDateFormat(pattern);
				isoFormat.setLenient(false);
				return isoFormat.parse(value);
			} catch (Exception e) {
				// try next pattern
			}
		}

		return null;
	}

	private boolean hasTimezoneInfo(String value) {
		if (value.endsWith("Z")) {
			return true;
		}

		int plusIndex = value.lastIndexOf('+');
		int minusIndex = value.lastIndexOf('-');
		int tzIndex = Math.max(plusIndex, minusIndex);

		return tzIndex > 10;
	}
}
