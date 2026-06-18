package com.api;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.Date;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.json.simple.JSONArray;

import java.io.BufferedReader;
import java.io.DataOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.io.PrintWriter;
import java.io.UnsupportedEncodingException;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/api/jvSendLog")
public class jvSendLog extends GenericServlet {
	private static final long serialVersionUID = 1L;
	String recptnRsltCd = "";
    
	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			getBody(request, response);
	}
	
	private String getDataString(HashMap<String, String> params) throws UnsupportedEncodingException{
	    StringBuilder result = new StringBuilder();
	    boolean first = true;
	    for(Map.Entry<String, String> entry : params.entrySet()){
	        if (first)
	            first = false;
	        else
	        	result.append("&");    
	        result.append(entry.getKey());
	        result.append("=");
	        result.append(entry.getValue());
	    }    
	    return result.toString();
	}
	
	//로그 정보(952 테이블) 조회 후 전송할 JSON data 담기
	public void getBody(ServletRequest request, ServletResponse response) throws ServletException {
		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;
	      
		try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 
			
			String requestUrl = "https://log.smart-factory.kr/apisvc/sendLogData.json";
			String[] fromToDate = getDateParamToStr();
			
//			String sql = "SELECT TOP 1 * \r\n"
//					+ "\r\n FROM TCO952 "
//					+ "\r\n WHERE LEFT(OPTIME, 12) BETWEEN '"+fromToDate[0]+"' " + "AND '" + fromToDate[1] + "'"
//					+ "\r\n AND ISNULL(REG_FLAG, '0') = '0'"
//					+ "\r\n AND ISNULL(IP_INFO, '') <> ''"
//					+ "\r\n AND ISNULL(IP_INFO, '') <> '0:0:0:0:0:0:0:1'"
//					+ "\r\n ORDER BY CASE WHEN ISNULL(IP_INFO, '') <> '' THEN (CASE WHEN ISNULL(IP_INFO, '') <> '0:0:0:0:0:0:0:1' THEN 0 ELSE 1 END) ELSE 2 END";
			
			String sql = "EXEC SP_LOG_SEND_INFO "
					+ " '" + fromToDate[0]	+	"'"
	  				+ ",'" + fromToDate[1] 	+ 	"'";
			
			System.out.println(sql);
			rs = stmt.executeQuery(sql);

			ResultSetMetaData rm = rs.getMetaData();
			while(rs.next())
			{ 
				HashMap<String, String> transferData = new HashMap<>();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					String columnName = rm.getColumnName(nCount);
					if(columnName.equals("EMPLOYEE_NO")) {
						transferData.put("sysUser", rs.getString(columnName));//시스템 사용자
					} else if(columnName.equals("IP_INFO")) {
						transferData.put("conectIp", rs.getString(columnName));//접속 ip
					} else if(columnName.equals("OPTIME")) {
						//로그 일시
						transferData.put("logDt", formatStrToDateStr(rs.getString(columnName)));
					}
				}

				transferData.put("dataUsgqty", "0");//데이터 사용량
				transferData.put("useSe", "login");//사용 구분
				//인증키
				transferData.put("crtfcKey", "$5$API$soP/VCdTsg9fI7PmfqS2HpWKsT/gy6nafjEdBYr3uX9");

				sendPostRequest(requestUrl, getDataString(transferData), request, response, transferData.get("sysUser"));
			}
		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
	}
	
	public void sendPostRequest(String sendUrl, String strData, ServletRequest request, ServletResponse response, String sysUser) throws IllegalStateException, ServletException, IOException {
		byte[] postData = strData.getBytes(StandardCharsets.UTF_8);//encoding String to byte code
		String inputLine = null;
		StringBuilder sb = new StringBuilder();
	
		JSONObject jsonObj = new JSONObject();
	  
		HttpURLConnection conn = null;
	  
		try {
			URL url = new URL(sendUrl);
			conn = (HttpURLConnection) url.openConnection();
			//데이터 요청 방식 설정
			conn.setDoOutput(true);
			conn.setDoInput(true);
			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
			conn.setRequestProperty("Accept", "application/json");
			try(DataOutputStream wr = new DataOutputStream(conn.getOutputStream())) {
				wr.write( postData );
			}
	
			int HttpResult = conn.getResponseCode();//요청 전송
			if (HttpResult == HttpURLConnection.HTTP_OK) {
				// 리턴된 결과 읽기
				BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"));
				while ((inputLine = br.readLine()) != null) {
					sb.append(inputLine + "\n");
				}
				br.close();
	         
				JSONParser parser = new JSONParser();
				jsonObj = (JSONObject) parser.parse(sb.toString());
			} else {
				System.out.println(conn.getResponseMessage());
			}
		} catch (Exception e) {
			throw new ServletException(e);
	
		} finally {
			conn.disconnect();
		}
		JSONObject resultObj = (JSONObject) jsonObj.get("result");
		
		if (resultObj.get("recptnRsltCd") != null || resultObj.get("recptnRsltCd") != "") {
			recptnRsltCd = (String)resultObj.get("recptnRsltCd");
		}
		System.out.println("recptnRsltCd : " + recptnRsltCd);
		if(recptnRsltCd.equals("AP1002")) {//AP1002: 데이터 이관 완료
			setRegFlag(request, response, sysUser);
		} else {
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");

			JSONObject tempJson = new JSONObject();
//			tempJson.put("statusText", recptnRsltCd);
			tempJson.put("responseText", recptnRsltCd);
			out.println(tempJson.toString());
			out.close();
		}
	}
	//로그 저장 유무 기록
	public void setRegFlag(ServletRequest request, ServletResponse response, String sysUser) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
	      
		try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 
			
			String sql = "UPDATE	TCO952\n" + 
					"	SET		REG_FLAG = '1'\n" + 
					"	WHERE	EMPLOYEE_NO = '" + sysUser + "'";

			System.out.println(sql);
			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");

			JSONObject tempJson = new JSONObject();
//			tempJson.put("statusText", recptnRsltCd);
			tempJson.put("responseText", recptnRsltCd);
			out.println(tempJson.toString());
			out.close();
		}
	}
	
	private String formatStrToDateStr(String str) {
		str = str.substring(0, 4) + "-" +  str.substring(4, 6)+ "-" + str.substring(6, 8)
		+" " + str.substring(8, 10)+ ":" + str.substring(10, 12)+ ":" + str.substring(12, 14)+ ".000";
		return str;
	}
	
	private String[] getDateParamToStr() {
		String[] dateStrArr = new String[2];
		LocalDateTime fromDate = LocalDateTime.now().minusMinutes(30);
		LocalDateTime toDate = LocalDateTime.now();
		DateTimeFormatter dtFomatter = DateTimeFormatter.ofPattern("yyyyMMddHHmm");
		dateStrArr[0] = fromDate.format(dtFomatter);
		dateStrArr[1] = toDate.format(dtFomatter);
		return dateStrArr;
	}
}
