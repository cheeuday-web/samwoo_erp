package com.login;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Base64;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/login/jvLogin01")
public class jvLogin01 extends GenericServlet {
	private static final long serialVersionUID = 1L;
	
	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
			String strMsg			=	"";
			String strSuccess		=	"true";
			String strLogSuccess	=	"true";
			
			Connection conn = null;
			Statement stmt = null;
			PreparedStatement stmt2 = null;
			ResultSet rs = null;

		    JSONObject returnObject = new JSONObject(); // 리턴
			JSONArray itemList = new JSONArray();
			
		try {	
			
			HttpServletRequest req = (HttpServletRequest) request;
		    HttpServletResponse res = (HttpServletResponse) response;
		    
		    HttpSession session = req.getSession(false);

			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 
					sc.getInitParameter("username"),	
					sc.getInitParameter("password"));	
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String nUserID = request.getParameter("USERID").toString().replace("'", "''");
			String nUserPWD = request.getParameter("USERPASS").toString().replace("'", "''");
		    
		    // localhost 요청 세션 체크 우회
	        String serverName = request.getServerName();
	        if (!"localhost".equals(serverName)) {
				if (session == null || session.getAttribute("isLogOn") == null) {
					response.setContentType("text/html; charset=UTF-8");
					PrintWriter out = response.getWriter();
					out.print(itemList);
					out.flush();
			        return;
				} 
	        }

			Context initContext = new InitialContext();
			byte[] decodedBytes = Base64.getDecoder().decode((String) initContext.lookup("java:comp/env/encryptionPw"));
			String decodedString = new String(decodedBytes);
			
			String sql = "EXEC SP_WEB_LOGIN '" + nUserID + "','" + decodedString + "','" + getLocalServerIp((HttpServletRequest) request) + "'";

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
				+ ",N'로그인'"
				+ ",'LOGIN'"
				+ ",N'로그인'"
				+ ",N'로그인'"
				+ ",'00'"
				+ ",'1'"
				+ ",'" + getLocalServerIp(req)						+	"'"
				+ ",'" + getBrowserInfo(req)						+	"'"
				+ ",'" + nUserID									+	"'"
				+ ",'IU'";
											
				stmt2 = conn.prepareStatement(sql);
				stmt2.execute();	
				
				session = req.getSession();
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
			strLogSuccess = "false";
			strSuccess = "false";
			strMsg =  e.toString();
			
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("resultVO", itemList);

		response.setContentType("text/html; charset=UTF-8");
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
