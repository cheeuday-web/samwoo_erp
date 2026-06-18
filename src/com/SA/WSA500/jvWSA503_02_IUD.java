package com.SA.WSA500;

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

import com.SA.WSA300.jvWSA312_02_D;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA500/jvWSA503_02_IUD")
public class jvWSA503_02_IUD extends HttpServlet {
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
			
			String data = (String) request.getParameter("data");
			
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

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					
					String SALES_DATE = "";
					if (jsonobj.get("SALES_DATE") != null) {
						SALES_DATE = (String)jsonobj.get("SALES_DATE2").toString().replace("'", "''");
					}
					String CURRENCY_APPLY_DATE = "";
					if (jsonobj.get("CURRENCY_APPLY_DATE") != null) {
						CURRENCY_APPLY_DATE = (String)jsonobj.get("CURRENCY_APPLY_DATE2").toString().replace("'", "''");
					}
					String SALES_CUSTOMER_CODE = "";
					if (jsonobj.get("SALES_CUSTOMER_CODE") != null) {
						SALES_CUSTOMER_CODE = (String)jsonobj.get("SALES_CUSTOMER_CODE").toString().replace("'", "''");
					}
									
					String sql = "EXEC SP_WSA503_02_IUD"
					+ "\r\n"  + "@FACTORY_CODE ='" 		  	+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIPPING_NO ='" 			+ (String) jsonobj.get("SHIPPING_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SHIPPING_SEQNO ='" 		+ (String) jsonobj.get("SHIPPING_SEQNO").toString().trim().replace("'", "''")  		+ "'," 
					+ "\r\n"  + "@ORDER_NO ='" 				+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO ='" 			+ (String) jsonobj.get("ORDER_HISTNO").toString().trim().replace("'", "''")  		+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SALES_SEQ ='" 		  	+ (String) jsonobj.get("SALES_SEQ").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SALES_CUSTOMER_CODE ='" 	+ SALES_CUSTOMER_CODE															 	+ "'," 
					+ "\r\n"  + "@SALES_UNIT ='" 			+ (String) jsonobj.get("SALES_UNIT").toString().trim().replace("'", "''")  			+ "'," 
					+ "\r\n"  + "@SALES_QTY='" 				+ (String) jsonobj.get("SALES_QTY").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SALES_UNIT_UPRICE ='" 	+ (String) jsonobj.get("SALES_UNIT_UPRICE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_SUP_AMOUNT ='" 		+ (String) jsonobj.get("SALES_SUP_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@VAT_GBN ='" 				+ (String) jsonobj.get("VAT_GBN").toString().trim().replace("'", "''")  			+ "'," 
					+ "\r\n"  + "@VAT_FLAG='" 				+ (String) jsonobj.get("VAT_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SALES_VAT_AMOUNT='" 		+ (String) jsonobj.get("SALES_VAT_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_TOTAL_AMOUNT ='" 	+ (String) jsonobj.get("SALES_TOTAL_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_DATE ='" 			+ SALES_DATE 																		+ "'," 
					+ "\r\n"  + "@SALES_MEMO ='" 			+ (String) jsonobj.get("SALES_MEMO").toString().trim().replace("'", "''")  			+ "'," 
					//환율 정보 컬럼 추가
					+ "\r\n"  + "@CURRENCY_APPLY_DATE ='" 	+ CURRENCY_APPLY_DATE 																+ "'," 
					+ "\r\n"  + "@SALES_CURRENCY_CODE ='" 	+ (String) jsonobj.get("SALES_CURRENCY_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_CURRENCY_RATE ='" 	+ (String) jsonobj.get("SALES_CURRENCY_RATE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_FOR_PRICE ='" 		+ (String) jsonobj.get("SALES_FOR_PRICE").toString().trim().replace("'", "''")  	+ "'," 
					+ "\r\n"  + "@SALES_FOR_AMOUNT='" 		+ (String) jsonobj.get("SALES_FOR_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@IRU ='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'" 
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
