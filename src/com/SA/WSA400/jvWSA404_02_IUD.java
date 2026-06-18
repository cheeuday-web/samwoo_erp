package com.SA.WSA400;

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
@WebServlet("/com/SA/WSA400/jvWSA404_02_IUD")
public class jvWSA404_02_IUD extends HttpServlet {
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
					
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					String WL_CODE = "";
					if (jsonobj.get("WL_CODE") != null) {
						WL_CODE = (String)jsonobj.get("WL_CODE").toString().replace("'", "''");
					}
					String M_ORDER_GBN = "";
					if (jsonobj.get("M_ORDER_GBN") != null) {
						M_ORDER_GBN = (String)jsonobj.get("M_ORDER_GBN").toString().replace("'", "''");
					}
					String SERIAL_SEQNO = "";
					if (jsonobj.get("SERIAL_SEQNO") != null) {
						SERIAL_SEQNO = (String)jsonobj.get("SERIAL_SEQNO").toString().replace("'", "''");
					}
					
					String VAT_GBN = "";
					if (jsonobj.get("VAT_GBN") != null) {
						M_ORDER_GBN = (String)jsonobj.get("VAT_GBN").toString().replace("'", "''");
					}
					String VAT_FLAG = "";
					if (jsonobj.get("VAT_FLAG") != null) {
						VAT_FLAG = (String)jsonobj.get("VAT_FLAG").toString().replace("'", "''");
					}
					
					String SHIPPING_UPRICE = "";
					if (jsonobj.get("SHIPPING_UPRICE") != null) {
						SHIPPING_UPRICE = (String)jsonobj.get("SHIPPING_UPRICE").toString().replace("'", "''");
					}
					String SHIPPING_AMOUNT = "";
					if (jsonobj.get("SHIPPING_AMOUNT") != null) {
						SHIPPING_AMOUNT = (String)jsonobj.get("SHIPPING_AMOUNT").toString().replace("'", "''");
					}
					
					String SHIPPING_TAX_AMOUNT = "";
					if (jsonobj.get("SHIPPING_TAX_AMOUNT") != null) {
						SHIPPING_TAX_AMOUNT = (String)jsonobj.get("SHIPPING_TAX_AMOUNT").toString().replace("'", "''");
					}
					
					String SHIPPLAN_SEQ = "";
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().replace("'", "''");
					}
					
					String CS_NO = "";
					if (jsonobj.get("CS_NO") != null) {
						CS_NO = (String)jsonobj.get("CS_NO").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WSA404_02_IUD "
					+ "\r\n"  + "@FACTORY_CODE ='" 		+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")			+ "'," 
					+ "\r\n"  + "@SHIPPING_NO ='" 		+ (String) jsonobj.get("SHIPPING_NO").toString().trim().replace("'", "''")			+ "'," 
					+ "\r\n"  + "@SHIPPING_SEQNO='" 	+ (String) jsonobj.get("SHIPPING_SEQNO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 			+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIP_UNIT='" 			+ (String) jsonobj.get("UNIT").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@SHIP_UNIT_QTY='" 		+ (String) jsonobj.get("SHIP_UNIT_QTY").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CURRENCY_CODE='" 		+ (String) jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_PRICE='" 		+ (String) jsonobj.get("ORDER_PRICE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_FOR_PRICE='" 	+ (String) jsonobj.get("ORDER_FOR_PRICE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIPPING_UPRICE='" 	+ SHIPPING_UPRICE																	+ "'," 
					+ "\r\n"  + "@SHIPPING_AMOUNT='" 	+ SHIPPING_AMOUNT 																	+ "'," 
					+ "\r\n"  + "@SHIPPING_TAX_AMOUNT='" + SHIPPING_TAX_AMOUNT 																+ "'," 
					
					+ "\r\n"  + "@ORDER_FOR_AMOUNT='" 	+ (String) jsonobj.get("ORDER_FOR_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 			+ (String) jsonobj.get("M_ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 		+ (String) jsonobj.get("ORDER_HISTNO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 		+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SHIPPLAN_SEQ='" 		+ SHIPPLAN_SEQ																 		+ "'," 
					+ "\r\n"  + "@SHIP_SUP_AMOUNT='" 	+ (String) jsonobj.get("ORDER_AMOUNT").toString().trim().replace("'", "''") 		+ "'," 
					
					+ "\r\n"  + "@SHIP_VAT_AMOUNT='" 	+ (String) jsonobj.get("VAT_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SHIP_TOTAL_AMOUNT='" 	+ (String) jsonobj.get("TOTAL_AMOUNT").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIP_MEMO='" 			+ (String) jsonobj.get("SHIP_DESC").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SERIAL_SEQNO='" 		+ SERIAL_SEQNO																		+ "'," 
					+ "\r\n"  + "@SERIAL_NO='" 			+ (String) jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PRODUCT_SERIALNO='" 	+ (String) jsonobj.get("PRODUCT_SERIAL_NO").toString().trim().replace("'", "''") 	+ "'," 
					
					+ "\r\n"  + "@CUSTOMER_CODE='" 		+ (String) jsonobj.get("M_CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@VAT_GBN='" 			+ VAT_GBN 																			+ "'," 
					+ "\r\n"  + "@VAT_FLAG='" 			+ VAT_FLAG 																			+ "'," 
					+ "\r\n"  + "@CS_NO='" 				+ CS_NO																 				+ "'," 
					+ "\r\n"  + "@SHIPPING_DATE='" 		+ (String)jsonobj.get("SHIPPING_DATE2").toString().replace("'", "''")				+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 	+ WAREHOUSE_CODE																	+ "'," 
					+ "\r\n"  + "@SHIPPING_QTY='" 		+ (String) jsonobj.get("SHIPPING_QTY").toString().trim().replace("'", "''") 		+ "'," 
					
					+ "\r\n"  + "@LOCATION_CODE='" 		+ WL_CODE																			+ "'," 
					+ "\r\n"  + "@ORDER_GBN='" 			+ M_ORDER_GBN 																		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@IRU='" 				+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'" 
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
