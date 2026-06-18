package com.login;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.LinkedHashMap;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import com.etc.AesUtil;
import com.etc.Info_log;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/login/jvLogin02")
public class jvLogin02 extends HttpServlet {
	private static final long serialVersionUID = 1L;	
	
	private static final int KEY_SIZE = 128;
    private static final int ITERATION_COUNT = 10000;
    private static final String IV = "F27D5C9927726BCEFE7510B1BDD3D137";
    private static final String SALT = "3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55";
    private static final String PASSPHRASE = "passPhrase passPhrase aes encoding algorithm";

	@Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String strMsg			=	"";
		String strSuccess		=	"true";
		String strLogSuccess	=	"true";
		String nUserID			=	"";
		String nUserPWD			=	"";
		
		Connection conn = null;
		Statement stmt = null;
		PreparedStatement stmt2 = null;
		ResultSet rs = null;

	    JSONObject returnObject = new JSONObject(); // 리턴
		JSONArray itemList = new JSONArray();
		
		try {	
			
		    response.setContentType("application/json; charset=UTF-8");
			request.setCharacterEncoding("UTF-8");
			
			// JSON 요청 파싱
			StringBuilder sb = new StringBuilder();
			BufferedReader reader = request.getReader();
			String line;
			while ((line = reader.readLine()) != null) {
				sb.append(line);
			}
			
			JSONParser parser = new JSONParser();
			JSONObject requestJson = (JSONObject) parser.parse(sb.toString());
			
			nUserID = requestJson.get("USERID").toString().replace("'", "''");
			nUserPWD = requestJson.get("USERPASS").toString().replace("'", "''");

			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 
					sc.getInitParameter("username"),	
					sc.getInitParameter("password"));	
			stmt = conn.createStatement();

			AesUtil util = new AesUtil(KEY_SIZE, ITERATION_COUNT);

			String sql = "EXEC SP_WEB_LOGIN '" + nUserID + "','" + util.decrypt(SALT, IV, PASSPHRASE, nUserPWD) + "'";
			
			log.info(sql);

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}
			
			if (itemList.size() > 0) {
				sql = "EXEC SP_LOG_OPEN_FORM_IUD " 
				+ "0"
				+ ",'LOGIN'"
				+ ",N'로그인 체크'"
				+ ",'LOGIN'"
				+ ",N'로그인 체크'"
				+ ",N'로그인 체크'"
				+ ",'00'"
				+ ",'1'"
				+ ",'" + getLocalServerIp(request)					+	"'"
				+ ",'" + getBrowserInfo(request)					+	"'"
				+ ",'" + nUserID									+	"'"
				+ ",'IU'";
											
				stmt2 = conn.prepareStatement(sql);
				stmt2.execute();
			} else {
				sql = "EXEC SP_LOG_OPEN_FORM_IUD " 
				+ "0"
				+ ",'LOGIN FAIL'"
				+ ",N'로그인 실패'"
				+ ",'LOGIN FAIL'"
				+ ",N'로그인 실패'"
				+ ",N'로그인 실패'"
				+ ",'99'"
				+ ",'1'"
				+ ",'" + getLocalServerIp(request)					+	"'"
				+ ",'" + getBrowserInfo(request)					+	"'"
				+ ",'" + nUserID									+	"'"
				+ ",'IU'";
											
				stmt2 = conn.prepareStatement(sql);
				stmt2.execute();
				
				strLogSuccess = "false";
				strMsg = "로그인 오류";
			}
			
			if (itemList.size() > 0) {
				HttpSession session = request.getSession();
				if (session.isNew() || session.getAttribute("isLogOn") == null) {
					session.setAttribute("isLogOn", true);		//세션에 isLogOn이라는 이름으로 true를 저장
					session.setAttribute("userId", nUserID);	//id와 pw를 세션에 저장.
					
					if (session.isNew()) {
						log.info("Session생성 후, 로그인 완료");
					} else {
						log.info("로그인을 완료하였습니다.");
					}
				} else {
					log.info("현재 로그인 상태입니다.");
				}
				
				log.info(session);
			}
		} catch (Exception e) {
            log.error("Error occurred: ", e);
            
			strLogSuccess = "false";
			strSuccess = "false";
			strMsg =  e.toString();
			
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmt2 != null){stmt2.close();}} catch (Exception exStmt2) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		LinkedHashMap<String, String> map = new LinkedHashMap<>();
		map.put("systemName", 		"SRM");
		map.put("serverIP",			getLocalServerIp(request));
		map.put("loginId",			nUserID);
		map.put("serviceId",		"SRM_0002");
		map.put("messageType",		"User");
		map.put("severity",			strLogSuccess.equals("true") ? "info" : "Error");
		map.put("messageCode",		strLogSuccess.equals("true") ? "200" : "500");
		map.put("shortMessage",		strLogSuccess.equals("true") ? "사용자 로그인 기록" : "사용자 로그인 기록 에러");
		map.put("fullMessage",		strLogSuccess.equals("true") ? "사용자 로그인 기록 요청" : "사용자 로그인 기록 요청 에러 : " + strMsg);
		map.put("extraAttributes",	"");
		
		Info_log log_save = new Info_log();
		log_save.loginfo(map);

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
	}
	
	// 사용자 브라우저 구하기
	protected String getBrowserInfo(HttpServletRequest req) {
		String browser = "";
		try {
			String userAgent = req.getHeader("User-Agent"); // 사용자 User-Agent 값 얻기
			if(userAgent.indexOf("Trident") > -1) { // IE
				browser = "ie";
			} else if(userAgent.indexOf("Edge") > -1 || userAgent.indexOf("Edg") > -1) { // Edge
				browser = "edge";
			} else if(userAgent.indexOf("Whale") > -1) { // Naver Whale
				browser = "whale";
			} else if(userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) { // Opera
				browser = "opera";
			} else if(userAgent.indexOf("Firefox") > -1) { // Firefox
				browser = "firefox";
			} else if(userAgent.indexOf("Safari") > -1 && userAgent.indexOf("Chrome") == -1 ) { // Safari
				browser = "safari";
			} else if(userAgent.indexOf("Chrome") > -1) { // Chrome
				browser = "chrome";
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return browser;
	}
	
	// 사용자 IP 구하기
	protected String getLocalServerIp(HttpServletRequest request) {
		String reg_ip = "";
		try {
			reg_ip = request.getHeader("X-Forwarded-For");

		    if (reg_ip == null) {
		    	reg_ip = request.getHeader("Proxy-Client-IP");
		    }
		    if (reg_ip == null) {
		    	reg_ip = request.getHeader("WL-Proxy-Client-IP");
		    }
		    if (reg_ip == null) {
		    	reg_ip = request.getHeader("HTTP_CLIENT_IP");
		    }
		    if (reg_ip == null) {
		    	reg_ip = request.getHeader("HTTP_X_FORWARDED_FOR");
		    }
		    if (reg_ip == null) {
		    	reg_ip = request.getRemoteAddr();
		    }
		} catch (Exception e) {

		}
		return reg_ip;
	}
}