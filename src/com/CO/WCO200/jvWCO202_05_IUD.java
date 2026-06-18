/***************************************************************************
 * 사용 프로그램명 : 기준정보>거래처관리>거래처분류등록 
 * 파  일  명 : jvWCO201_01_IUD.java
 * 작  성  자 : 김영식
 * 작  성  일 : 2018.10.16
 * 수정이력 
 *    1. 2018.10.15
 *       - 수정자   : 김영식
 *       - 수정내역 : 

 * 설      명 : 거래처 소분류를 저장하는 SP 실행
 ***************************************************************************/
package com.CO.WCO200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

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
@WebServlet("/com/CO/WCO200/jvWCO202_05_IUD")
public class jvWCO202_05_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴

		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			if (request.getParameter("TCO606VO") != null) {

				String data = (String) request.getParameter("TCO606VO");	
				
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
	
						String MESSENGER_DEFAULT = "0";

						
						String CUST_DEFAULT = "0";
						if ((String)jsonObject.get("CUST_DEFAULT").toString().replace("'", "''") == "true"){
							CUST_DEFAULT = "1";
						}

						String sql = " EXEC SP_WCO202_05_IUD "
						+ "\r\n" + "  @CUSTOMER_CODE = '" +  (String)jsonObject.get("CUSTOMER_CODE") + "'" 
						+ "\r\n" + ", @SEQ = '" +  (String)jsonObject.get("SEQ").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @MESSENGER_DEFAULT = '" +  MESSENGER_DEFAULT + "'" 
						+ "\r\n" + ", @CUST_DEFAULT = '" +  CUST_DEFAULT + "'" 
						+ "\r\n" + ", @CHARGE_NAME = '" +  (String)jsonObject.get("CHARGE_NAME").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @CHARGE_GBN = ''" 
						+ "\r\n" + ", @DEPT = ''" 
						+ "\r\n" + ", @GRADE = '" +  (String)jsonObject.get("GRADE").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @DUTY = '" +  (String)jsonObject.get("DUTY").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @TEL1 = '" +  (String)jsonObject.get("TEL1").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @TEL2 = '" +  (String)jsonObject.get("TEL2").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @HP_TEL = '" +  (String)jsonObject.get("HP_TEL").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @EMAIL = '" +  (String)jsonObject.get("EMAIL").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @BIRTH_DAY = ''" 
						+ "\r\n" + ", @ENTERING_DATE = ''" 
						+ "\r\n" + ", @REMARK = '" +  (String)jsonObject.get("REMARK").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @FAX = '" +  (String)jsonObject.get("FAX").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @USER_ID = ''" 
						+ "\r\n" + ", @USER_PW = ''" 
						+ "\r\n" + ", @DEVICE_TOKEN = ''" 
						+ "\r\n" + ", @USER_LOGIN_ID = ''" 
						+ "\r\n" + ", @JIKHAM = '" +  (String)jsonObject.get("JIKHAM").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @SEX_FLAG = '" +  (String)jsonObject.get("SEX_FLAG").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @LEVEL_FLAG = ''" 
						+ "\r\n" + ", @NATIONALITY_CODE = ''" 
						+ "\r\n" + ", @OPMAN_CODE = '" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
						+ "\r\n" + ", @IRU = '" +  (String)jsonObject.get("IUD").toString().replace("'", "''") + "'"
						;
						
						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}		

			}
			conn.commit(); 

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
