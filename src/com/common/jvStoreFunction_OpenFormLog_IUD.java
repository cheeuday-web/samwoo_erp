package com.common;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;
import java.util.LinkedHashMap;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.Info_log;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/common/jvStoreFunction_OpenFormLog_IUD")
public class jvStoreFunction_OpenFormLog_IUD extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
	    JSONObject returnObject = new JSONObject(); // 리턴

		response.setContentType("text/html; charset=UTF-8");
		
		String strMsg		=	"";
		String strSuccess	=	"true";
		String loginId		=	"";
		String Pname		=	"";

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		String query = "";
		String data;
		
		JSONArray itemList = new JSONArray();

		HttpServletRequest req = (HttpServletRequest) request;
		
		try {	
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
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
				while (iterator.hasNext())
				{
					
					JSONObject jsonobj = (JSONObject) iterator.next();		
					
					loginId = (String)jsonobj.get("OPMAN_CODE");
					Pname = (String)jsonobj.get("PNAME");
					
					query = "EXEC SP_LOG_OPEN_FORM_IUD " 
					+ "" +   jsonobj.get("REG_SEQ")						+	""
	  				+ ",'" + (String)jsonobj.get("MOCODE") 				+ 	"'"
					+ ",N'" + (String)jsonobj.get("MONAME")				+	"'"
					+ ",'" + (String)jsonobj.get("MYCODE")				+	"'"
					+ ",N'" + (String)jsonobj.get("PNAME")				+	"'"
					+ ",N'" + (String)jsonobj.get("FORMNAME")			+	"'"
					+ ",'" + (String)jsonobj.get("OPEN_FLAG")			+	"'"
					+ ",'" + (String)jsonobj.get("VIEW_FLAG")			+	"'"
					+ ",'" + getLocalServerIp(req)						+	"'"
					+ ",'" + getBrowserInfo(req)						+	"'"
					+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
					+ ",'" + (String)jsonobj.get("IUD")					+	"'";
									
					System.out.println(query);					
					stmt = conn.prepareStatement(query);
					stmt.execute();
				}
			}
		} catch (Exception e) {
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		LinkedHashMap<String, String> map = new LinkedHashMap<>();
		map.put("systemName", 		"SRM");
		map.put("serverIP",			getLocalServerIp(req));
		map.put("loginId",			loginId);
		map.put("serviceId",		"SRM_0001");
		map.put("messageType",		"User");
		map.put("severity",			strSuccess == "true" ? "info" : "Error");
		map.put("messageCode",		strSuccess == "true" ? "200" : "500");
		map.put("shortMessage",		strSuccess == "true" ? "사용자 화면 접근 기록" : "사용자 화면 접근 기록 에러");
		map.put("fullMessage",		strSuccess == "true" ? "사용자 화면 접근 기록 요청: " + Pname : "사용자 화면 접근 기록 에러 : " + strMsg);
		map.put("extraAttributes",	"");
		
		Info_log log_save = new Info_log();
		log_save.loginfo(map);
		
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);
		
		PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
		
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
