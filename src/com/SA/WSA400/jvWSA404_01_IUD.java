package com.SA.WSA400;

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
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA400/jvWSA404_01_IUD")
public class jvWSA404_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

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

			if (request.getParameter("TSA402VO") != null) {
				String TSA402VO = (String) request.getParameter("TSA402VO");
				JSONArray array = null;
				if (TSA402VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA402VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA402VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA402VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();


				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

				String sql = "EXEC SP_WSA404_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@SHIPPING_NO='" 		+ (String)jsonObject.get("SHIPPING_NO").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@CUSTOMER_CODE='" 		+ (String)jsonObject.get("M_CUSTOMER_CODE").toString().trim().replace("'", "''") 	+ "',"
				+ "\r\n"  + "@SHIPPING_DATE='" 		+ (String)jsonObject.get("SHIPPING_DATE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@LEAVE_DATE='" 		+ (String)jsonObject.get("LEAVE_DATE2").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@IRU='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
//				stmtRead = conn.createStatement();
//				rs = stmtRead.executeQuery(sql);
//
//				ResultSetMetaData rm = rs.getMetaData();

//				while(rs.next())
//				{
//					returnObject.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("SHIPPING_NO"));
//					returnObject.put("FACTORY_CODE", rs.getObject("FACTORY_CODE"));
//					returnObject.put("SHIPPING_NO", rs.getObject("SHIPPING_NO"));
//				}
				}
			}
			
			if (request.getParameter("TSA403VO") != null) {
				String TSA403VO = (String) request.getParameter("TSA403VO");
				JSONArray array = null;
				if (TSA403VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA403VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA403VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA403VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();


					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					String SHIPPING_NO = "";
					if (jsonobj.get("SHIPPING_NO") != null) {
						SHIPPING_NO = (String)jsonobj.get("SHIPPING_NO").toString().replace("'", "''");
					}
					String SHIPPING_SEQNO = "";
					if (jsonobj.get("SHIPPING_SEQNO") != null) {
						SHIPPING_SEQNO = (String)jsonobj.get("SHIPPING_SEQNO").toString().replace("'", "''");
					}
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					}
					String UNIT = "";
					if (jsonobj.get("UNIT") != null) {
						UNIT = (String)jsonobj.get("UNIT").toString().replace("'", "''");
					}
					String SHIP_UNIT_QTY = "0";
					if (jsonobj.get("SHIP_UNIT_QTY") != null) {
						SHIP_UNIT_QTY = (String)jsonobj.get("SHIP_UNIT_QTY").toString().replace("'", "''");
					}
					String CURRENCY_CODE = "";
					if (jsonobj.get("CURRENCY_CODE") != null) {
						CURRENCY_CODE = (String)jsonobj.get("CURRENCY_CODE").toString().replace("'", "''");
					}
					String ORDER_PRICE = "";
					if (jsonobj.get("ORDER_PRICE") != null) {
						ORDER_PRICE = (String)jsonobj.get("ORDER_PRICE").toString().replace("'", "''");
					}
					String ORDER_FOR_PRICE = "0";
					if (jsonobj.get("ORDER_FOR_PRICE") != null) {
						ORDER_FOR_PRICE = (String)jsonobj.get("ORDER_FOR_PRICE").toString().replace("'", "''");
					}
					String ORDER_FOR_AMOUNT = "0";
					if (jsonobj.get("ORDER_FOR_AMOUNT") != null) {
						ORDER_FOR_AMOUNT = (String)jsonobj.get("ORDER_FOR_AMOUNT").toString().replace("'", "''");
					}
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
						ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}
					String ORDER_SEQNO = "";
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}
					String SHIPPLAN_SEQ = "";
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().replace("'", "''");
					}
					String ORDER_AMOUNT = "";
					if (jsonobj.get("ORDER_AMOUNT") != null) {
						ORDER_AMOUNT = (String)jsonobj.get("ORDER_AMOUNT").toString().replace("'", "''");
					}
					String SHIP_VAT_AMOUNT = "0";
					if (jsonobj.get("SHIP_VAT_AMOUNT") != null) {
						SHIP_VAT_AMOUNT = (String)jsonobj.get("SHIP_VAT_AMOUNT").toString().replace("'", "''");
					}
					String SHIP_TOTAL_AMOUNT = "0";
					if (jsonobj.get("SHIP_TOTAL_AMOUNT") != null) {
						SHIP_TOTAL_AMOUNT = (String)jsonobj.get("SHIP_TOTAL_AMOUNT").toString().replace("'", "''");
					}
					String SHIP_DESC = "";
					if (jsonobj.get("SHIP_DESC") != null) {
						SHIP_DESC = (String)jsonobj.get("SHIP_DESC").toString().replace("'", "''");
					}
					String SERIAL_SEQNO = "";
					if (jsonobj.get("SERIAL_SEQNO") != null) {
						SERIAL_SEQNO = (String)jsonobj.get("SERIAL_SEQNO").toString().replace("'", "''");
					}
					String SERIAL_NO = "";
					if (jsonobj.get("SERIAL_NO") != null) {
						SERIAL_NO = (String)jsonobj.get("SERIAL_NO").toString().replace("'", "''");
					}
					String PRODUCT_SERIAL_NO = "";
					if (jsonobj.get("PRODUCT_SERIAL_NO") != null) {
						PRODUCT_SERIAL_NO = (String)jsonobj.get("PRODUCT_SERIAL_NO").toString().replace("'", "''");
					}
					String M_CUSTOMER_CODE = "";
					if (jsonobj.get("M_CUSTOMER_CODE") != null) {
						M_CUSTOMER_CODE = (String)jsonobj.get("M_CUSTOMER_CODE").toString().replace("'", "''");
					}
					String VAT_GBN = "";
					if (jsonobj.get("VAT_GBN") != null) {
						VAT_GBN = (String)jsonobj.get("VAT_GBN").toString().replace("'", "''");
					}
					String VAT_FLAG = "";
					if (jsonobj.get("VAT_FLAG") != null) {
						VAT_FLAG = (String)jsonobj.get("VAT_FLAG").toString().replace("'", "''");
					}
					String CS_NO = "";
					if (jsonobj.get("CS_NO") != null) {
						CS_NO = (String)jsonobj.get("CS_NO").toString().replace("'", "''");
					}
					String SHIPPING_DATE2 = "";
					if (jsonobj.get("SHIPPING_DATE2") != null) {
						SHIPPING_DATE2 = (String)jsonobj.get("SHIPPING_DATE2").toString().replace("'", "''");
					}
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					String SHIPPING_QTY = "";
					if (jsonobj.get("SHIPPING_QTY") != null) {
						SHIPPING_QTY = (String)jsonobj.get("SHIPPING_QTY").toString().replace("'", "''");
					}
					String WL_CODE = "";
					if (jsonobj.get("WL_CODE") != null) {
						WL_CODE = (String)jsonobj.get("WL_CODE").toString().replace("'", "''");
					}
					String M_ORDER_GBN = "";
					if (jsonobj.get("M_ORDER_GBN") != null) {
						M_ORDER_GBN = (String)jsonobj.get("M_ORDER_GBN").toString().replace("'", "''");
					}
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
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
					String LEAVE_DATE2 = "";
					if (jsonobj.get("LEAVE_DATE2") != null) {
						LEAVE_DATE2 = (String)jsonobj.get("LEAVE_DATE2").toString().replace("'", "''");
					}
					String IUD = "";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WSA404_02_IUD "
					+ "\r\n"  + "	@FACTORY_CODE ='" 		+ FACTORY_CODE			+ "',"
					+ "\r\n"  + "	@SHIPPING_NO ='" 		+ SHIPPING_NO			+ "',"
					+ "\r\n"  + "	@SHIPPING_SEQNO='" 		+ SHIPPING_SEQNO		+ "',"
					+ "\r\n"  + "	@ITEM_CODE='" 			+ ITEM_CODE				+ "',"
					+ "\r\n"  + "	@SHIP_UNIT='" 			+ UNIT					+ "',"
					+ "\r\n"  + "	@SHIP_UNIT_QTY='" 		+ SHIP_UNIT_QTY			+ "',"
					+ "\r\n"  + "	@CURRENCY_CODE='" 		+ CURRENCY_CODE			+ "',"
					+ "\r\n"  + "	@ORDER_PRICE='" 		+ ORDER_PRICE 			+ "',"
					+ "\r\n"  + "	@ORDER_FOR_PRICE='" 	+ ORDER_FOR_PRICE		+ "',"
					+ "\r\n"  + "	@ORDER_FOR_AMOUNT='" 	+ ORDER_FOR_AMOUNT		+ "',"
					+ "\r\n"  + "	@ORDER_NO='" 			+ ORDER_NO 				+ "',"
					+ "\r\n"  + "	@ORDER_HISTNO='" 		+ ORDER_HISTNO			+ "',"
					+ "\r\n"  + "	@ORDER_SEQNO='" 		+ ORDER_SEQNO 			+ "',"
					+ "\r\n"  + "	@SHIPPLAN_SEQ='" 		+ SHIPPLAN_SEQ			+ "',"
					+ "\r\n"  + "	@SHIP_SUP_AMOUNT='" 	+ ORDER_AMOUNT 			+ "',"
					+ "\r\n"  + "	@SHIP_VAT_AMOUNT='" 	+ SHIP_VAT_AMOUNT		+ "',"
					+ "\r\n"  + "	@SHIP_TOTAL_AMOUNT='" 	+ SHIP_TOTAL_AMOUNT		+ "',"
					+ "\r\n"  + "	@SHIP_MEMO='" 			+ SHIP_DESC				+ "',"
					+ "\r\n"  + "	@SERIAL_SEQNO='" 		+ SERIAL_SEQNO			+ "',"
					+ "\r\n"  + "	@SERIAL_NO='" 			+ SERIAL_NO 			+ "',"
					+ "\r\n"  + "	@PRODUCT_SERIALNO='" 	+ PRODUCT_SERIAL_NO		+ "',"
					+ "\r\n"  + "	@CUSTOMER_CODE='" 		+ M_CUSTOMER_CODE 		+ "',"
					+ "\r\n"  + "	@VAT_GBN='" 			+ VAT_GBN 				+ "',"
					+ "\r\n"  + "	@VAT_FLAG='" 			+ VAT_FLAG 				+ "',"
					+ "\r\n"  + "	@CS_NO='" 				+ CS_NO					+ "',"
					+ "\r\n"  + "	@SHIPPING_DATE='" 		+ SHIPPING_DATE2		+ "',"
					+ "\r\n"  + "	@WAREHOUSE_CODE='" 		+ WAREHOUSE_CODE		+ "',"
					+ "\r\n"  + "	@SHIPPING_QTY='" 		+ SHIPPING_QTY 			+ "',"
					+ "\r\n"  + "	@LOCATION_CODE='" 		+ WL_CODE				+ "',"
					+ "\r\n"  + "	@ORDER_GBN='" 			+ M_ORDER_GBN 			+ "',"
					+ "\r\n"  + "	@OPMAN_CODE='" 			+ OPMAN_CODE 			+ "',"
					+ "\r\n"  + "	@SHIPPING_UPRICE='" 	+ SHIPPING_UPRICE 		+ "',"
					+ "\r\n"  + "	@SHIPPING_AMOUNT='" 	+ SHIPPING_AMOUNT		+ "',"
					+ "\r\n"  + "	@SHIPPING_TAX_AMOUNT='" + SHIPPING_TAX_AMOUNT	+ "',"
					+ "\r\n"  + "   @LEAVE_DATE='" 		    + LEAVE_DATE2 			+ "',"
					+ "\r\n"  + "	@IRU='" 				+ IUD 					+ "'"
					;
					
					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info("Error occurred: ", e);
			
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