/***************************************************************************
 * 프로그램명 : 영업관리>기초정보>품목별 판매단가등록
 * 파  일  명 : jvWCO305_02_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.07.15
 * 수정이력 
 *    1. 2019.07.15
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 품목별 판매단가등록의 판매단가를 저장하는 SP 실행
 ***************************************************************************/
package com.CO.WCO300;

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
@WebServlet("/com/CO/WCO300/jvWCO305_02_IUD")
public class jvWCO305_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String data; 
			
			String strMsg		=	"";
			String strSuccess	=	"true";
	
			JSONArray itemList = new JSONArray();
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
			
			data = (String) request.getParameter("items");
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
					
					
					String DEFAULT_CUST = "0";
					if ((String)jsonObject.get("DEFAULT_CUST").toString().replace("'", "''") == "true"){
						DEFAULT_CUST = "1";
		            }
					
					String INPUT_UPRICE = "0";
					if (jsonObject.get("INPUT_UPRICE") != ""){
						INPUT_UPRICE = jsonObject.get("INPUT_UPRICE").toString().replace(",", "");
		            }
					
					String FOR_UPRICE = "0";
					if (jsonObject.get("FOR_UPRICE") != ""){
						FOR_UPRICE = jsonObject.get("FOR_UPRICE").toString().replace(",", "");
		            }
							
					String sql = "EXEC SP_WCO305_02_IUD"
					+ "\r\n"  + "@MATERIAL_CODE='" 		+ (String)jsonObject.get("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CUSTOMER_CODE='" 		+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@DEFAULT_CUST='" 		+ DEFAULT_CUST																		+ "',"
					+ "\r\n"  + "@VAT_FLAG='" 			+ (String)jsonObject.get("VAT_FLAG").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@VAT_IN_FLAG='" 		+ (String)jsonObject.get("VAT_IN_FLAG").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@INPUT_UPRICE='" 		+ INPUT_UPRICE 																		+ "',"
					+ "\r\n"  + "@FOR_UPRICE='" 		+ FOR_UPRICE 																		+ "',"
					+ "\r\n"  + "@CURRENCY_CODE='" 		+ (String)jsonObject.get("CURRENCY_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@UPRICE_UNIT='" 		+ (String)jsonObject.get("UPRICE_UNIT").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@APPLY_DATE='" 		+ (String)jsonObject.get("APPLY_DATE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"
					+ "\r\n"  + "@IUD='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'"
					;
					
					log.info(sql);
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		}catch (Exception e) {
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
		out.close();
	}
}