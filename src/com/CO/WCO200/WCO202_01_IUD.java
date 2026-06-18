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
@WebServlet("/com/CO/WCO200/WCO202_01_IUD")
public class WCO202_01_IUD extends HttpServlet {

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
			
			//거래처정보 등록
			if (request.getParameter("TCO601VO") != null) {
				
				String TCO601VO = (String) request.getParameter("TCO601VO");

				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TCO601VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WCO202_01_IU" 
				+ "\r\n" + "@CUSTOMER_CODE = '" + (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @CUSTOMER_NAME = '" + (String)jsonObject.get("CUSTOMER_NAME").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @CUST_NAME_ENG = '" + (String)jsonObject.get("CUST_NAME_ENG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @CUST_NAME_ABBR = '" + (String)jsonObject.get("CUST_NAME_ABBR").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BUSINESS_NO = '" + (String)jsonObject.get("BUSINESS_NO").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @JURID_NO = '" + (String)jsonObject.get("JURID_NO").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @PRESIDENT_NAME = '" + (String)jsonObject.get("PRESIDENT_NAME").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @PRESIDENT_NAME_ENG = '" + (String)jsonObject.get("PRESIDENT_NAME_ENG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @CURRENCY_UNIT = ''" //CURRENCY_UNIT
				+ "\r\n" + ", @APP_METHOD1 = '" + (String)jsonObject.get("APP_METHOD1").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @APP_METHOD2 = '" + (String)jsonObject.get("APP_METHOD2").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BUSINESS_STATUS_1 = '" + (String)jsonObject.get("BUSINESS_STATUS_1").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BUSINESS_ITEM_1 = '" + (String)jsonObject.get("BUSINESS_ITEM_1").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @COUNTRY_CODE = '" + (String)jsonObject.get("COUNTRY_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @POST_CODE = '" + (String)jsonObject.get("POST_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @ADDRESS = '" + (String)jsonObject.get("ADDRESS").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @ADDRESS_ENG = '" + (String)jsonObject.get("ADDRESS_ENG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @TELEPHONE_NO = '" + (String)jsonObject.get("TELEPHONE_NO").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @TELEPHONE_NO_ENG = '" + (String)jsonObject.get("TELEPHONE_NO_ENG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @FACSIMILE_NO = '" + (String)jsonObject.get("FACSIMILE_NO").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @FACSIMILE_NO_ENG = '" + (String)jsonObject.get("FACSIMILE_NO_ENG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BUSINESS_KIND1 = '" + (String)jsonObject.get("BUSINESS_KIND1").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BUSINESS_KIND2 = '" + (String)jsonObject.get("BUSINESS_KIND2").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @EMAIL_ADDRESS = '" + (String)jsonObject.get("EMAIL_ADDRESS").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @HOMEPAGE = '" + (String)jsonObject.get("HOMEPAGE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @ESTABLISHMENT_DATE = '" + (String)jsonObject.get("ESTABLISHMENT_DATE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @FOLDER_TYPE_CODE = '" + (String)jsonObject.get("FOLDER_TYPE_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @EVALUE_FLAG = '" + (String)jsonObject.get("EVALUE_FLAG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @LEVEL_NAME = '" + (String)jsonObject.get("LEVEL_NAME").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @BIOCONTRACT = '" + (String)jsonObject.get("BIOCONTRACT").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @QMS_FLAG = '" + (String)jsonObject.get("QMS_FLAG").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @QMS_CODE = '" + (String)jsonObject.get("QMS_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @QMS_NAME = '" + (String)jsonObject.get("QMS_NAME").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @PAYMENT_TERMS = '" + (String)jsonObject.get("PAYMENT_TERMS").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @OPMAN_CODE = '"  + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") 			+ 	"'" 
				+ "\r\n" + ", @IRU = '" + (String)jsonObject.get("IRU").toString().replace("'", "''") 			+ 	"'"
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("CUSTOMER_CODE", rs.getString("CUSTOMER_CODE"));
				}
			}
			log.info("**계좌등록 시작**");
			//계좌등록
			if (request.getParameter("TCO604VO") != null) {

				String data = (String) request.getParameter("TCO604VO");	
				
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
	
						String BANK_DEFAULT = "0";
						if ((String)jsonObject.get("BANK_DEFAULT").toString().replace("'", "''") == "true"){
							BANK_DEFAULT = "1";
						}
						
						String sql = " EXEC SP_WCO202_03_IUD"
								+ "\r\n" + "'" + returnObject.get("CUSTOMER_CODE") + "'"
//								+ "\r\n" + "'" +  (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("SEQ").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + BANK_DEFAULT + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("BANK_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("ACCOUNT_NO").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("ACCOUNT_NAME").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("JIRO").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("BIZ_REMARK").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") + "'" 
						;
						
						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}		

			}
			
			log.info("**거래처 담당자 등록 시작**");			
			log.info(returnObject.get("CUSTOMER_CODE"));
			//거래처 담당자 등록
			if (request.getParameter("TCO606VO") != null) {
				String data = (String) request.getParameter("TCO606VO");
				log.info("** request.getParameter(\"TCO606VO\") != null **");
				if (data != null) {
					log.info("** data != null **");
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
					
					while(iterator.hasNext()) {
						JSONObject jsonObject = (JSONObject)iterator.next();

						String MESSENGER_DEFAULT = "0";
						
						String CUST_DEFAULT = "0";
						if ((String)jsonObject.get("CUST_DEFAULT").toString().replace("'", "''") == "true"){
							CUST_DEFAULT = "1";
						}
						

						
						String sql = " EXEC SP_WCO202_05_IUD "
						+ "\r\n" + "  @CUSTOMER_CODE = '" +  returnObject.get("CUSTOMER_CODE") + "'" 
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
						+ "\r\n" + ", @IRU = '" +  (String)jsonObject.get("IUD").toString().replace("'", "''") + "'" ;
						 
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
