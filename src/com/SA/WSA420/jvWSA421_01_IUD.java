package  com.SA.WSA420;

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
@WebServlet("/com/SA/WSA420/jvWSA421_01_IUD")
public class jvWSA421_01_IUD extends HttpServlet {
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
			
			if (request.getParameter("TSA405VO") != null) {

				String TSA405VO = (String) request.getParameter("TSA405VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA405VO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				
				String CUST_ORDER_NO = ""; // 고객발주번호(PO/NO)
				if (jsonObject.get("CUST_ORDER_NO") != null) {
					CUST_ORDER_NO = (String)jsonObject.get("CUST_ORDER_NO").toString().trim().replace("'", "''");
				}
				
				String VAT_AMOUNT = ""; // 부가세구분
				if (jsonObject.get("VAT_AMOUNT") != null) {
					VAT_AMOUNT = (String)jsonObject.get("VAT_AMOUNT").toString().trim().replace("'", "''");
				}
				
				String CUSTOMER_CHARGE = ""; // 거래처담당자
				if (jsonObject.get("CUSTOMER_CHARGE") != null) {
					CUSTOMER_CHARGE = (String)jsonObject.get("CUSTOMER_CHARGE").toString().trim().replace("'", "''");
				}
				
				String CUSTOMER_TEL = ""; // 담당자연락처
				if (jsonObject.get("CUSTOMER_TEL") != null) {
					CUSTOMER_TEL = (String)jsonObject.get("CUSTOMER_TEL").toString().trim().replace("'", "''");
				}
				
				String SHIP_AMOUNT = ""; 
				if (jsonObject.get("SHIP_AMOUNT") != null) {
					SHIP_AMOUNT = (String)jsonObject.get("SHIP_AMOUNT").toString().trim().replace("'", "''");
				}
				
				String TOTAL_AMOUNT = ""; // 부가세
				if (jsonObject.get("TOTAL_AMOUNT") != null) {
					TOTAL_AMOUNT = (String)jsonObject.get("TOTAL_AMOUNT").toString().trim().replace("'", "''");
				}
				
				String DELIVERY_LOCATION = ""; // 납품장소
				if (jsonObject.get("DELIVERY_LOCATION") != null) {
					DELIVERY_LOCATION = (String)jsonObject.get("DELIVERY_LOCATION").toString().trim().replace("'", "''");
				}
				
				String DELIVERY_CONDITION = ""; // 납품조건
				if (jsonObject.get("DELIVERY_CONDITION") != null) {
					DELIVERY_CONDITION = (String)jsonObject.get("DELIVERY_CONDITION").toString().trim().replace("'", "''");
				}
				
				String APP_METHOD = ""; 
				if (jsonObject.get("APP_METHOD") != null) {
					APP_METHOD = (String)jsonObject.get("APP_METHOD").toString().trim().replace("'", "''");
				}
				
				String BIGO = "";  //  비고
				if (jsonObject.get("BIGO") != null) {
					BIGO = (String)jsonObject.get("BIGO").toString().trim().replace("'", "''");
				}
				
				String CUSTOMER_ENG_ADDRESS = ""; 
				if (jsonObject.get("CUSTOMER_ENG_ADDRESS") != null) {
					CUSTOMER_ENG_ADDRESS = (String)jsonObject.get("CUSTOMER_ENG_ADDRESS").toString().trim().replace("'", "''");
				}
				
				String CUSTOMER_ENG_NAME = ""; 
				if (jsonObject.get("CUSTOMER_ENG_NAME") != null) {
					CUSTOMER_ENG_NAME = (String)jsonObject.get("CUSTOMER_ENG_NAME").toString().trim().replace("'", "''");
				}
				
				String CONSIGNEE_ENG_ADDRESS = ""; 
				if (jsonObject.get("CONSIGNEE_ENG_ADDRESS") != null) {
					CONSIGNEE_ENG_ADDRESS = (String)jsonObject.get("CONSIGNEE_ENG_ADDRESS").toString().trim().replace("'", "''");
				}
				
				String CONSIGNEE_ENG_NAME = ""; 
				if (jsonObject.get("CONSIGNEE_ENG_NAME") != null) {
					CONSIGNEE_ENG_NAME = (String)jsonObject.get("CONSIGNEE_ENG_NAME").toString().trim().replace("'", "''");
				}
				
				String CONSIGNEE_CHARGE = ""; 
				if (jsonObject.get("CONSIGNEE_CHARGE") != null) {
					CONSIGNEE_CHARGE = (String)jsonObject.get("CONSIGNEE_CHARGE").toString().trim().replace("'", "''");
				}
				
				String CONSIGNEE_TEL = ""; 
				if (jsonObject.get("CONSIGNEE_TEL") != null) {
					CONSIGNEE_TEL = (String)jsonObject.get("CONSIGNEE_TEL").toString().trim().replace("'", "''");
				}
				
				String PAYMENT1 = ""; 
				if (jsonObject.get("PAYMENT1") != null) {
					PAYMENT1 = (String)jsonObject.get("PAYMENT1").toString().trim().replace("'", "''");
				}
				
				String PAYMENT2 = ""; 
				if (jsonObject.get("PAYMENT2") != null) {
					PAYMENT2 = (String)jsonObject.get("PAYMENT2").toString().trim().replace("'", "''");
				}
				
				String PAYMENT_MEMO = ""; 
				if (jsonObject.get("PAYMENT_MEMO") != null) {
					PAYMENT_MEMO = (String)jsonObject.get("PAYMENT_MEMO").toString().trim().replace("'", "''");
				}
				
				String LOADING = ""; 
				if (jsonObject.get("LOADING") != null) {
					LOADING = (String)jsonObject.get("LOADING").toString().trim().replace("'", "''");
				}
				
				String DESTINATION = ""; 
				if (jsonObject.get("DESTINATION") != null) {
					DESTINATION = (String)jsonObject.get("DESTINATION").toString().trim().replace("'", "''");
				}
				
				String PRESIDENT_ITEM = ""; 
				if (jsonObject.get("PRESIDENT_ITEM") != null) {
					PRESIDENT_ITEM = (String)jsonObject.get("PRESIDENT_ITEM").toString().trim().replace("'", "''");
				}
				
				String CURRENCY_CODE = ""; 
				if (jsonObject.get("CURRENCY_CODE") != null) {
					CURRENCY_CODE = (String)jsonObject.get("CURRENCY_CODE").toString().trim().replace("'", "''");
				}
				
				String CURRENCY_RATE = ""; 
				if (jsonObject.get("CURRENCY_RATE") != null) {
					CURRENCY_RATE = (String)jsonObject.get("CURRENCY_RATE").toString().trim().replace("'", "''");
				}
				
				String CURRENCY_CODE2 = ""; 
				if (jsonObject.get("CURRENCY_CODE2") != null) {
					CURRENCY_CODE2 = (String)jsonObject.get("CURRENCY_CODE2").toString().trim().replace("'", "''");
				}
				
				String CURRENCY_RATE2 = ""; 
				if (jsonObject.get("CURRENCY_RATE2") != null) {
					CURRENCY_RATE2 = (String)jsonObject.get("CURRENCY_RATE2").toString().trim().replace("'", "''");
				}
				
				String PATIALSHIP = ""; 
				if (jsonObject.get("PATIALSHIP") != null) {
					PATIALSHIP = (String)jsonObject.get("PATIALSHIP").toString().trim().replace("'", "''");
				}
				
				String TRANSHIP = ""; 
				if (jsonObject.get("TRANSHIP") != null) {
					TRANSHIP = (String)jsonObject.get("TRANSHIP").toString().trim().replace("'", "''");
				}
				
				String TRAN_METHOD = ""; 
				if (jsonObject.get("TRAN_METHOD") != null) {
					TRAN_METHOD = (String)jsonObject.get("TRAN_METHOD").toString().trim().replace("'", "''");
				}
				String CARRIAGE_ITEM = ""; 
				if (jsonObject.get("CARRIAGE_ITEM") != null) {
					CARRIAGE_ITEM = (String)jsonObject.get("CARRIAGE_ITEM").toString().trim().replace("'", "''");
				}
				
				String CARRIAGE_CHARGE = ""; 
				if (jsonObject.get("CARRIAGE_CHARGE") != null) {
					CARRIAGE_CHARGE = (String)jsonObject.get("CARRIAGE_CHARGE").toString().trim().replace("'", "''");
				}
				
				String CI_NO = ""; 
				if (jsonObject.get("CI_NO") != null) {
					CI_NO = (String)jsonObject.get("CI_NO").toString().trim().replace("'", "''");
				}
				
				String CI_NO_CONSIGNEE = ""; 
				if (jsonObject.get("CI_NO_CONSIGNEE") != null) {
					CI_NO_CONSIGNEE = (String)jsonObject.get("CI_NO_CONSIGNEE").toString().trim().replace("'", "''");
				}
				
				String SHIP_ORDER_DATE = ""; 
				if (jsonObject.get("SHIP_ORDER_DATE") != null) {
					SHIP_ORDER_DATE = (String)jsonObject.get("SHIP_ORDER_DATE").toString().trim().replace("'", "''");
				}
				
				String SHIPPING_MARK = ""; 
				if (jsonObject.get("SHIPPING_MARK") != null) {
					SHIPPING_MARK = (String)jsonObject.get("SHIPPING_MARK").toString().trim().replace("'", "''");
				}
				
				String CONSIGNEE_ORDER_NO = ""; 
				if (jsonObject.get("CONSIGNEE_ORDER_NO") != null) {
					CONSIGNEE_ORDER_NO = (String)jsonObject.get("CONSIGNEE_ORDER_NO").toString().trim().replace("'", "''");
				}
				
				String BANK = ""; 
				if (jsonObject.get("BANK") != null) {
					BANK = (String)jsonObject.get("BANK").toString().trim().replace("'", "''");
				}
				
				String sql = "EXEC SP_WSA421_01_IUD " 	
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String)jsonObject.get("SHIP_ORDER_NO").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@CUST_ORDER_NO='" 			+ CUST_ORDER_NO 																+ "',"   // 고객발주번호(PO/NO)
				+ "\r\n"  + "@CONSIGNEE_ORDER_NO='" 	+ CONSIGNEE_ORDER_NO 															+ "',"   //  CONSIGENN 고객발주번호(PO/NO)
				+ "\r\n"  + "@SHIP_ORDER_DATE='" 		+ SHIP_ORDER_DATE 																+ "',"
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''")  + "',"
				+ "\r\n"  + "@SHIP_AMOUNT='" 			+ SHIP_AMOUNT 																	+ "'," 
				+ "\r\n"  + "@TOTAL_AMOUNT='" 			+ TOTAL_AMOUNT 																	+ "',"
				+ "\r\n"  + "@DELIVERY_LOCATION='" 		+ DELIVERY_LOCATION 															+ "',"
				+ "\r\n"  + "@DELIVERY_CONDITION='" 	+ DELIVERY_CONDITION 															+ "',"
				+ "\r\n"  + "@APP_METHOD='" 		 	+ APP_METHOD																	+ "',"   
				+ "\r\n"  + "@BIGO='" 					+ BIGO 																			+ "',"   
				+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "',"
				+ "\r\n"  + "@CUSTOMER_CHARGE='" 		+ CUSTOMER_CHARGE 																+ "'," 
				+ "\r\n"  + "@CUSTOMER_TEL='" 			+ CUSTOMER_TEL 																	+ "',"     
				+ "\r\n"  + "@CUSTOMER_ENG_ADDRESS='" 	+ CUSTOMER_ENG_ADDRESS 															+ "'," 
				+ "\r\n"  + "@CUSTOMER_ENG_NAME='" 		+ CUSTOMER_ENG_NAME 															+ "',"     
				+ "\r\n"  + "@CONSIGNEE_CODE='" 		+ (String)jsonObject.get("CONSIGNEE_CODE").toString().trim().replace("'", "''")	+ "',"
				+ "\r\n"  + "@CONSIGNEE_ENG_NAME='" 	+ CONSIGNEE_ENG_NAME 															+ "',"
				+ "\r\n"  + "@CONSIGNEE_ENG_ADDRESS='"  + CONSIGNEE_ENG_ADDRESS 														+ "',"
				+ "\r\n"  + "@CONSIGNEE_CHARGE='" 		+ CONSIGNEE_CHARGE 																+ "',"
				+ "\r\n"  + "@CONSIGNEE_TEL='" 			+ CONSIGNEE_TEL 																+ "',"
				+ "\r\n"  + "@INCOTERMS='" 		 		+ (String)jsonObject.get("INCOTERMS").toString().trim().replace("'", "''") 		+ "',"   
				+ "\r\n"  + "@PAYMENT1='" 				+ PAYMENT1 																		+ "',"   
				+ "\r\n"  + "@PAYMENT2='" 				+ PAYMENT2																		+ "'," 
				+ "\r\n"  + "@PAYMENT_MEMO='" 			+ PAYMENT_MEMO 																	+ "',"     
				+ "\r\n"  + "@LOADING='" 				+ LOADING 																		+ "',"
				+ "\r\n"  + "@DESTINATION='" 			+ DESTINATION 																	+ "',"
				+ "\r\n"  + "@PRESIDENT_ITEM='" 		+ PRESIDENT_ITEM 																+ "',"
				+ "\r\n"  + "@CURRENCY_CODE='" 			+ CURRENCY_CODE 																+ "',"
				+ "\r\n"  + "@CURRENCY_RATE='" 			+ CURRENCY_RATE 																+ "',"
				+ "\r\n"  + "@CURRENCY_CODE2='" 		+ CURRENCY_CODE2																+ "',"   
				+ "\r\n"  + "@CURRENCY_RATE2='" 		+ CURRENCY_RATE2																+ "',"   
				+ "\r\n"  + "@TRAN_METHOD='" 			+ TRAN_METHOD																	+ "',"
				+ "\r\n"  + "@CARRIAGE_ITEM='" 			+ CARRIAGE_ITEM 																+ "',"
				+ "\r\n"  + "@CARRIAGE_CHARGE='" 		+ CARRIAGE_CHARGE 																+ "',"
				+ "\r\n"  + "@CI_NO	='" 		 		+ CI_NO																			+ "',"   
				+ "\r\n"  + "@CI_NO_CONSIGNEE='" 		+ CI_NO_CONSIGNEE																+ "',"   
				+ "\r\n"  + "@VAT_AMOUNT='" 			+ VAT_AMOUNT																	+ "',"
				+ "\r\n"  + "@SHIPPING_MARK='" 			+ SHIPPING_MARK																	+ "',"
				+ "\r\n"  + "@PATIALSHIP='" 			+ PATIALSHIP																	+ "',"
				+ "\r\n"  + "@TRANSHIP='" 				+ TRANSHIP																		+ "',"
				+ "\r\n"  + "@BANK='" 					+ BANK																		+ "',"
				+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
				;
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("SHIP_ORDER_NO", rs.getString("SHIP_ORDER_NO"));
				}
			}
			
			if (request.getParameter("TSA406VO") != null) {
				String TSA406VO = (String) request.getParameter("TSA406VO");
				JSONArray array = null;
				if (TSA406VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA406VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA406VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA406VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String REMARK2 = ""; 
					if (jsonobj.get("REMARK2") != null) {
						REMARK2 = (String)jsonobj.get("REMARK2").toString().trim().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = ""; 
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''");
					}
					
					String DESC1 = ""; 
					if (jsonobj.get("DESC1") != null) {
						DESC1 = (String)jsonobj.get("DESC1").toString().trim().replace("'", "''");
					}
					
					String DESC2 = ""; 
					if (jsonobj.get("DESC2") != null) {
						DESC2 = (String)jsonobj.get("DESC2").toString().trim().replace("'", "''");
					}
					
					String F_UPRICE = ""; 
					if (jsonobj.get("F_UPRICE") != null) {
						F_UPRICE = (String)jsonobj.get("F_UPRICE").toString().trim().replace("'", "''");
					}
					
					String F_UPRICE2 = ""; 
					if (jsonobj.get("F_UPRICE2") != null) {
						F_UPRICE2 = (String)jsonobj.get("F_UPRICE2").toString().trim().replace("'", "''");
					}
					
					String INSPECT_REQ_FLAG = "0"; 
					if (jsonobj.get("INSPECT_REQ_FLAG").equals(true)) {
						INSPECT_REQ_FLAG = "1";
					}
					
					String CUST_ORDER_NO = ""; 
					if (jsonobj.get("CUST_ORDER_NO") != null) {
						CUST_ORDER_NO = (String)jsonobj.get("CUST_ORDER_NO").toString().trim().replace("'", "''");
					}
					
					String CONSIGNEE_ORDER_NO = ""; 
					if (jsonobj.get("CONSIGNEE_ORDER_NO") != null) {
						CONSIGNEE_ORDER_NO = (String)jsonobj.get("CONSIGNEE_ORDER_NO").toString().trim().replace("'", "''");
					}
					

					String CLOSING_FLAG = "0"; 
					if (jsonobj.get("CLOSING_FLAG").equals(true)) {
						CLOSING_FLAG = "1";
					}
					
					String PACKING_NO = ""; 
					if (jsonobj.get("PACKING_NO") != null) {
						PACKING_NO = (String)jsonobj.get("PACKING_NO").toString().trim().replace("'", "''");
					}
					
					String PACKING_SEQNO = ""; 
					if (jsonobj.get("PACKING_SEQNO") != null) {
						PACKING_SEQNO = (String)jsonobj.get("PACKING_SEQNO").toString().trim().replace("'", "''");
					}
					
					String SHIPPLAN_SEQ = ""; 
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WSA421_02_IUD" 
					+ "\r\n"  + "@FACTORY_CODE='" 		  	+ (String) returnObject.get("FACTORY_CODE")											+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String) returnObject.get("SHIP_ORDER_NO")										+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_SEQNO='" 		+ (String) jsonobj.get("SHIP_ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@REMARK='" 				+ REMARK2 																			+ "'," 
					+ "\r\n"  + "@ORDER_PRICE='" 			+  (String) jsonobj.get("ORDER_PRICE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ WAREHOUSE_CODE 																	+ "'," 
					+ "\r\n"  + "@SHIPPING_QTY='" 			+ (String) jsonobj.get("SHIPPING_QTY").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@DESC1='" 					+ (String) jsonobj.get("DESC1").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@DESC2='" 					+ (String) jsonobj.get("DESC2").toString().trim().replace("'", "''")				+ "'," 
					+ "\r\n"  + "@F_UPRICE='" 				+ F_UPRICE																			+ "'," 
					+ "\r\n"  + "@F_UPRICE2='" 				+ F_UPRICE2 																		+ "'," 
					+ "\r\n"  + "@CUST_ORDER_NO='" 			+ CUST_ORDER_NO 																	+ "'," 
					+ "\r\n"  + "@CONSIGNEE_ORDER_NO='" 	+ CONSIGNEE_ORDER_NO 																+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 				+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SHIP_REQ_DATE='" 			+ (String) jsonobj.get("SHIP_REQ_DATE2").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_QTY='" 		+ (String) jsonobj.get("SHIP_ORDER_QTY").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@INSPECT_REQ_FLAG='" 		+ INSPECT_REQ_FLAG																	+ "'," 
					+ "\r\n"  + "@CLOSING_FLAG='" 			+ CLOSING_FLAG 																		+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PACKING_NO='" 			+ PACKING_NO 			+ "'," 
					+ "\r\n"  + "@PACKING_SEQNO='" 			+ PACKING_SEQNO 		+ "'," 
					+ "\r\n"  + "@SHIPPLAN_SEQ='" 			+ SHIPPLAN_SEQ 			+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			
			if (request.getParameter("TSA406PVO") != null) {
				String TSA406PVO = (String) request.getParameter("TSA406PVO");
				JSONArray array = null;
				if (TSA406PVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA406PVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA406PVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA406PVO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String DESC1 = ""; 
					if (jsonobj.get("DESC1") != null) {
						DESC1 = (String)jsonobj.get("DESC1").toString().trim().replace("'", "''");
					}
					
					String DESC2 = ""; 
					if (jsonobj.get("DESC2") != null) {
						DESC2 = (String)jsonobj.get("DESC2").toString().trim().replace("'", "''");
					}
					
					String CT_NO = ""; 
					if (jsonobj.get("CT_NO") != null) {
						CT_NO = (String)jsonobj.get("CT_NO").toString().trim().replace("'", "''");
					}
					
					String PACKING_QTY = "0";
					if (jsonobj.get("PACKING_QTY") != null) {
						PACKING_QTY = (String)jsonobj.get("PACKING_QTY").toString().trim().replace("'", "''");
						//BOX_QTY = Integer.parseInt((String)jsonobj.get("BOX_QTY").toString().trim().replace("'", "''"));
					}
					
					
					String BOX_QTY = "0";
					if (jsonobj.get("BOX_QTY") != null) {
						BOX_QTY = (String)jsonobj.get("BOX_QTY").toString().trim().replace("'", "''");
						//BOX_QTY = Integer.parseInt((String)jsonobj.get("BOX_QTY").toString().trim().replace("'", "''"));
					}
					
					String QTY = "0";
					if (jsonobj.get("QTY") != null) {
						QTY =  (String)jsonobj.get("QTY").toString().trim().replace("'", "''");
					}
					
					float NET_WEIGHT = 0f;

					Object netWeightObj = jsonobj.get("NET_WEIGHT");
					if (netWeightObj != null) {
					    try {
					        String netWeightStr = netWeightObj.toString().trim()
					                                             .replace(",", "");

					        if (!netWeightStr.isEmpty()) {
					            NET_WEIGHT = Float.parseFloat(netWeightStr);
					        }
					    } catch (NumberFormatException e) {
					        // 로그만 남기고 기본값 유지
					        System.out.println("NET_WEIGHT 파싱 실패: " + netWeightObj);
					    }
					}

//					String NET_WEIGHT = "";
//					if (jsonobj.get("NET_WEIGHT") != null) {
//						NET_WEIGHT = (String)jsonobj.get("NET_WEIGHT").toString().trim().replace("'", "''");
//					}
//					
//					String GROSS_WEIGHT = "0.0";
//					if (jsonobj.get("GROSS_WEIGHT") != null) {
//						GROSS_WEIGHT = (String)jsonobj.get("GROSS_WEIGHT").toString().trim().replace("'", "''");
//					}
					
					float GROSS_WEIGHT = 0;
					if (jsonobj.get("GROSS_WEIGHT") != null) {
						if (!jsonobj.get("GROSS_WEIGHT").toString().trim().replace("'", "''").isEmpty()) {
							GROSS_WEIGHT = Float.parseFloat(jsonobj.get("GROSS_WEIGHT").toString().trim().replace("'", "''"));
					    }
					}
					
					String MEASUREMENT = ""; 
					if (jsonobj.get("MEASUREMENT") != null) {
						MEASUREMENT = (String)jsonobj.get("MEASUREMENT").toString().trim().replace("'", "''");
					}
					
					String SHIP_PACKING_SEQNO = ""; 
					if (jsonobj.get("SHIP_PACKING_SEQNO") != null) {
						SHIP_PACKING_SEQNO = (String)jsonobj.get("SHIP_PACKING_SEQNO").toString().trim().replace("'", "''");
					}

					String BOX_SIZE = ""; 
					if (jsonobj.get("BOX_SIZE") != null) {
						BOX_SIZE = (String)jsonobj.get("BOX_SIZE").toString().trim().replace("'", "''");
					}

					String SHIPPLAN_SEQ = ""; 
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''");
					}
					 
					
					String sql  = "EXEC SP_WSA421_03_IUD" 
					+ "\r\n"  + "@FACTORY_CODE='" 		  	+ (String) returnObject.get("FACTORY_CODE")											+ "'," 
					+ "\r\n"  + "@SHIPPLAN_SEQ='" 			+ SHIPPLAN_SEQ																		+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String) returnObject.get("SHIP_ORDER_NO")										+ "'," 
					+ "\r\n"  + "@SHIP_PACKING_SEQNO='" 	+ SHIP_PACKING_SEQNO															 	+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@DESC1='" 					+ DESC1 																			+ "'," 
					+ "\r\n"  + "@DESC2='" 					+ DESC2																				+ "',"  
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@ORDER_NO='" 				+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PACKING_QTY='" 			+ PACKING_QTY																 				+ "'," 
					+ "\r\n"  + "@CT_NO='" 					+ CT_NO																 				+ "'," 
					+ "\r\n"  + "@BOX_QTY='" 				+ BOX_QTY 																			+ "',"
					+ "\r\n"  + "@BOX_SIZE='" 				+ BOX_SIZE 																			+ "'," 
//					+ "\r\n"  + "@QTY='" 					+ QTY 																				+ "'," 
					+ "\r\n"  + "@NET_WEIGHT='" 			+ NET_WEIGHT 																		+ "'," 
					+ "\r\n"  + "@GROSS_WEIGHT='" 			+ GROSS_WEIGHT 																		+ "'," 
					+ "\r\n"  + "@MEASUREMENT='" 			+ MEASUREMENT																		+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			
			// Invoice C/I No 생성 관련
			if (request.getParameter("TSA405CIVO") != null) {

				String TSA405CIVO = (String) request.getParameter("TSA405CIVO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA405CIVO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				
				String sql = "EXEC SP_WSA421_04_IUD " 	
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String)jsonObject.get("SHIP_ORDER_NO").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@CI_NO='" 					+ (String)jsonObject.get("CI_NO").toString().trim().replace("'", "''") 			+ "',"     
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@CONSIGNEE_CODE='" 		+ (String)jsonObject.get("CONSIGNEE_CODE").toString().trim().replace("'", "''") + "',"     
				+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
				;
				
				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}
			
			// Invoice P/I No 생성 관련
			if (request.getParameter("TSA405PIVO") != null) {
	
				String TSA405PIVO = (String) request.getParameter("TSA405PIVO");
	
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA405PIVO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				
				String sql = "EXEC SP_WSA421_05_IUD " 	
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String)jsonObject.get("SHIP_ORDER_NO").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@CI_NO='" 					+ (String)jsonObject.get("CI_NO").toString().trim().replace("'", "''") 			+ "',"     
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@CONSIGNEE_CODE='" 		+ (String)jsonObject.get("CONSIGNEE_CODE").toString().trim().replace("'", "''") + "',"     
				+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
				;
				
				log.info(sql);
	
				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}
						
			
			conn.commit(); 
			
		} catch (Exception e) {
            log.error("Error occurred: ", e);
			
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