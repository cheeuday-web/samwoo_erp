package kr.co.youiwe.lmsservice;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser; 

@WebServlet("/kr/co/youiwe/lmsservice/jvSendlms")
public class jvSendlms extends GenericServlet {

	private static final long serialVersionUID = 1L;
	
	String lmsID = "dongbanglms";	
	String hashValue = "";
	String sendCode;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
	
			JSONArray itemList = new JSONArray();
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
				
			ServiceLMSSoapProxy sendsms = new ServiceLMSSoapProxy();
			
			Iterator<JSONObject> iterator = array.iterator();			
			while (iterator.hasNext())
			{
				
				JSONObject jsonobj = (JSONObject) iterator.next();	
				
				String senderPhone= (String)jsonobj.get("senderPhone");
				String receivePhone= (String)jsonobj.get("receivePhone");
				String smsContent= (String)jsonobj.get("smsContent");
				
				System.out.println(senderPhone);
				System.out.println(receivePhone);
				System.out.println(smsContent);
				
				String test = (lmsID+hashValue+receivePhone);
				CEncrypt encrypt = new CEncrypt("MD5", test);
				sendCode = sendsms.sendLMS(lmsID,encrypt.getEncryptData(), senderPhone, receivePhone, "제목없음", smsContent);
				
				if (sendCode.equals("1")) {
					sendCode = "문자를 발송했습니다.";
				} else if (sendCode.equals("0")) {
					sendCode = "문자 발송 가능량이 부족합니다.";
				} else if (sendCode.equals("-1")) {
					sendCode = "ID/비밀번호 이상";
				} else if (sendCode.equals("-2")) {
					sendCode = "ID를 입력하세요.";
				} else if (sendCode.equals("-3")) {
					sendCode = "문자 발송에 실패하였습니다.(수신번호이상)";
				} else if (sendCode.equals("-4")) {
					sendCode = "해쉬공백";
				} else if (sendCode.equals("-5")) {
					sendCode = "해쉬이상";
				} else if (sendCode.equals("-6")) {
					sendCode = "수신자 번호를 입력하세요.";
				} else if (sendCode.equals("-8")) {
					sendCode = "발신자 번호를 입력하세요.";
				} else if (sendCode.equals("-9")) {
					sendCode = "전송내용을 입력하세요.";
				} else if (sendCode.equals("-10")) {
					sendCode = "예약 날짜 이상이 발생 되었습니다.";
				} else if (sendCode.equals("-11")) {
					sendCode = "예약 시간 이상이 발생 되었습니다.";
				} else if (sendCode.equals("-12")) {
					sendCode = "예약 가능시간 지났습니다.";
				} else if (sendCode.equals("-13")) {
					sendCode = "동의서가 접수되지 않았습니다.";
				} else if (sendCode.equals("-14")) {
					sendCode = "LMS / MMS 사용신청이 되지 않았습니다.";
				} else if (sendCode.equals("-15")) {
					sendCode = "서버에 이미지 파일 업로드 실패 하였습니다.";
				} else if (sendCode.equals("-16")) {
					sendCode = "지원하지 않는 파일 확장자(MMS인 경우)";
				} else if (sendCode.equals("-21")) {
					sendCode = "데이터베이스 연결실패 하였습니다.";
				} else if (sendCode.equals("-23")) {
					sendCode = "허용하지 않는 IP인 경우(IP허용 제한설정 확인)";
				} else if (sendCode.equals("-25")) {
					sendCode = "주간 총 발송량 초과 되었습니다.";
				} else if (sendCode.equals("-26")) {
					sendCode = "주간 URL 발송량 초과 되었습니다.";
				} else if (sendCode.equals("-27")) {
					sendCode = "수/발신자 번호 동일 합니다.";
				} else if (sendCode.equals("-28")) {
					sendCode = "메세지에 발송제한 키워드 존재";
				} else if (sendCode.equals("-30")) {
					sendCode = "등록되지 않은 발신번호 입니다.";
				} else if (sendCode.equals("-31")) {
					sendCode = "잘못된 발신번호 입니다.";
				} else if (sendCode.equals("-40")) {
					sendCode = "스팸 발송 차단 되었습니다.";
				} else if (sendCode.equals("-50")) {
					sendCode = "잘못된 전화번호 입니다.";
				} else {
					sendCode =  sendCode + "건에 대해 문자를 발송했습니다.";
				}
			}
		}
			
		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			response.setContentType("text/html;charset=utf-8");
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("message", sendCode);
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();

	}
}
