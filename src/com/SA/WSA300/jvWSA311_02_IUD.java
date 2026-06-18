package  com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/SA/WSA300/jvWSA311_02_IUD")
public class jvWSA311_02_IUD extends HttpServlet {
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

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String ADD_ORDER_FLAG = "0";
					
					if(jsonobj.get("ADD_ORDER_FLAG").equals(true)) {
						ADD_ORDER_FLAG = "1";
					}
					
					String DELIVERY_DATE = "";
					if (jsonobj.get("DELIVERY_DATE") != null) {
						DELIVERY_DATE = (String)jsonobj.get("DELIVERY_DATE").toString().replace("-", "");
					}

					String SERIAL_NO = "";
					if (jsonobj.get("SERIAL_NO") != null) {
						SERIAL_NO = (String)jsonobj.get("SERIAL_NO").toString().replace("'", "''");
					}

					String PRODUCT_SERIALNO = "";
					if (jsonobj.get("PRODUCT_SERIALNO") != null) {
						PRODUCT_SERIALNO = (String)jsonobj.get("PRODUCT_SERIALNO").toString().replace("'", "''");
					}

					String CS_NO = "";
					if (jsonobj.get("CS_NO") != null) {
						CS_NO = (String)jsonobj.get("CS_NO").toString().replace("'", "''");
					}

					String PR = "";
					if (jsonobj.get("PR") != null) {
						PR = (String)jsonobj.get("PR").toString().replace("'", "''");
					}

					String SERIAL_SEQNO = "";
					if (jsonobj.get("SERIAL_SEQNO") != null) {
						SERIAL_SEQNO = (String)jsonobj.get("SERIAL_SEQNO").toString().replace("'", "''");
					}
					
					String SHIP_GBN = "";
					if (jsonobj.get("SHIP_GBN") != null) {
						SHIP_GBN = (String)jsonobj.get("SHIP_GBN").toString().replace("'", "''");
					}
					
					String SAVE_TIME_STOCK_QTY = "0.0";
					if (jsonobj.get("SAVE_TIME_STOCK_QTY") != null) {
						SAVE_TIME_STOCK_QTY = (String)jsonobj.get("SAVE_TIME_STOCK_QTY").toString();
					}
					
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
						PLANT_CODE = (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''");
					}
					
					String BOX_METHOD = "";
					if (jsonobj.get("BOX_METHOD") != null) {
						BOX_METHOD = (String)jsonobj.get("BOX_METHOD").toString().replace("'", "''");
					}
					
					String CUST_ITEM_CODE = "";
					if (jsonobj.get("CUST_ITEM_CODE") != null) {
						CUST_ITEM_CODE = (String)jsonobj.get("CUST_ITEM_CODE").toString().replace("'", "''");
					}
					
					String PROD_DEPT = "";
					if (jsonobj.get("PROD_DEPT") != null) {
						PROD_DEPT = (String)jsonobj.get("PROD_DEPT").toString().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					
					String ORDER_UNIT_QTY = "";
					if (jsonobj.get("ORDER_UNIT_QTY") != null) {
						ORDER_UNIT_QTY = (String)jsonobj.get("ORDER_UNIT_QTY").toString().replace("'", "''");
					}
					
					String ORDER_UPRICE_UNIT = "";
					if (jsonobj.get("ORDER_UPRICE_UNIT") != null) {
						ORDER_UPRICE_UNIT = (String)jsonobj.get("ORDER_UPRICE_UNIT").toString().replace("'", "''");
					}
					
					String ORDER_UNIT = "";
					if (jsonobj.get("ORDER_UNIT") != null) {
						ORDER_UNIT = (String)jsonobj.get("ORDER_UNIT").toString().replace("'", "''");
					}
					
					String BOXCAN_QTY = "";
					if (jsonobj.get("BOXCAN_QTY") != null) {
						BOXCAN_QTY = (String)jsonobj.get("BOXCAN_QTY").toString().replace("'", "''");
					}
					
					String PALLETE_QTY = "";
					if (jsonobj.get("PALLETE_QTY") != null) {
						PALLETE_QTY = (String)jsonobj.get("PALLETE_QTY").toString().replace("'", "''");
					}
					
					String KG_QTY = "";
					if (jsonobj.get("KG_QTY") != null) {
						KG_QTY = (String)jsonobj.get("KG_QTY").toString().replace("'", "''");
					}
					
					String VAT_GBN = "";
					if (jsonobj.get("VAT_GBN") != null) {
						VAT_GBN = (String)jsonobj.get("VAT_GBN").toString().replace("'", "''");
					}
					
					String VAT_FLAG = "";
					if (jsonobj.get("VAT_FLAG") != null) {
						VAT_FLAG = (String)jsonobj.get("VAT_FLAG").toString().replace("'", "''");
					}
					
					String VAT_INC_FLAG = "";
					if (jsonobj.get("VAT_INC_FLAG") != null) {
						VAT_INC_FLAG = (String)jsonobj.get("VAT_INC_FLAG").toString().replace("'", "''");
					}
					
					String DELIVERY_CUSTOMER = "";
					if (jsonobj.get("DELIVERY_CUSTOMER") != null) {
						DELIVERY_CUSTOMER = (String)jsonobj.get("DELIVERY_CUSTOMER").toString().replace("'", "''");
					}
					
					String SALES_CUSTOMER_CODE = "";
					if (jsonobj.get("SALES_CUSTOMER_CODE") != null) {
						SALES_CUSTOMER_CODE = (String)jsonobj.get("SALES_CUSTOMER_CODE").toString().replace("'", "''");
					}

					String DIVIDED = "";
					if (jsonobj.get("DIVIDED") != null) {
						DIVIDED = (String)jsonobj.get("DIVIDED").toString().replace("'", "''");
					}
					
					String ORDER_SEQNO = "0";
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''");
					}

					String SAVE_TIME_STOCK_QTY1 = "0";
					if (jsonobj.get("NOW_QTY1") != null) {
						SAVE_TIME_STOCK_QTY1 =
								jsonobj.get("NOW_QTY1").toString()
										.replace(",", "")
										.trim()
										.replace("'", "''");
					}

					String SAVE_TIME_STOCK_QTY2 = "0";
					if (jsonobj.get("NOW_QTY2") != null) {
						SAVE_TIME_STOCK_QTY2 = jsonobj.get("NOW_QTY2").toString()
								.replace(",", "")
								.trim()
								.replace("'", "''");
					}

					String SAVE_TIME_STOCK_QTY3 = "0";
					if (jsonobj.get("NOW_QTY3") != null) {
						SAVE_TIME_STOCK_QTY3 = jsonobj.get("NOW_QTY3").toString()
								.replace(",", "")
								.trim()
								.replace("'", "''");
					}
					
					
					String sql = "EXEC SP_WSA311_03_IUD "
					+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 				+ (String)jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 			+ '1' 																				+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ ORDER_SEQNO 			+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String)jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@PR='" 					+ PR 																				+ "'," 
					+ "\r\n"  + "@BOX_METHOD='" 			+ BOX_METHOD 																		+ "'," 
					+ "\r\n"  + "@CUST_ITEM_CODE='" 		+ CUST_ITEM_CODE															 		+ "'," 
					
					+ "\r\n"  + "@ORDER_UNIT='" 			+ ORDER_UNIT																		+ "'," 
					+ "\r\n"  + "@ORDER_UNIT_QTY='" 		+ ORDER_UNIT_QTY															 		+ "'," 
					+ "\r\n"  + "@BOXCAN_QTY='" 			+ BOXCAN_QTY																		+ "'," 
					+ "\r\n"  + "@PALLETE_QTY='" 			+ PALLETE_QTY															 			+ "'," 

					+ "\r\n"  + "@KG_QTY='" 				+ KG_QTY																			+ "'," 
					+ "\r\n"  + "@ORDER_UPRICE_UNIT='" 		+ ORDER_UPRICE_UNIT 																+ "'," 
					+ "\r\n"  + "@ORDER_UPRICE_QTY='" 		+ (String)jsonobj.get("ORDER_UPRICE_QTY").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_PRICE='" 			+ (String)jsonobj.get("ORDER_PRICE").toString().trim().replace("'", "''") 			+ "'," 

					+ "\r\n"  + "@ORDER_AMOUNT='" 			+ (String)jsonobj.get("ORDER_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@VAT_AMOUNT='" 			+ (String)jsonobj.get("VAT_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@VAT_GBN='" 				+ VAT_GBN																			+ "'," 
					+ "\r\n"  + "@VAT_FLAG='" 				+ VAT_FLAG																			+ "'," 

					+ "\r\n"  + "@VAT_INC_FLAG='" 			+ VAT_INC_FLAG															 			+ "'," 
					+ "\r\n"  + "@TOTAL_AMOUNT='" 			+ (String)jsonobj.get("TOTAL_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@DELIVERY_DATE='" 			+ DELIVERY_DATE 																	+ "'," 
					+ "\r\n"  + "@DELIVERY_CUSTOMER='" 		+ DELIVERY_CUSTOMER																	+ "'," 
					+ "\r\n"  + "@SALES_CUSTOMER_CODE='" 	+ SALES_CUSTOMER_CODE															 	+ "'," 
					+ "\r\n"  + "@SHIP_GBN='" 				+ SHIP_GBN 																			+ "'," 
					
					+ "\r\n"  + "@REMARK='" 				+ (String)jsonobj.get("REMARK").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@CLOSING_FLAG='" 			+ '0'																				+ "'," 
					+ "\r\n"  + "@STOCK_USE_FLAG='" 		+ '0' 																				+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ISSUE_FLAG='" 																								+ "'," 
					+ "\r\n"  + "@PROD_FLAG='" 																									+ "'," 
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ SAVE_TIME_STOCK_QTY 																+ "'," 
					+ "\r\n"  + "@ADD_ORDER_FLAG='" 		+ ADD_ORDER_FLAG 																	+ "'," 
					
					
					+ "\r\n"  + "@ESTIMATE_PRICE='" 		+ (String)jsonobj.get("ESTIMATE_PRICE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@NEGO_AMOUNT='" 			+ (String)jsonobj.get("NEGO_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_FOR_PRICE='" 		+ (String)jsonobj.get("ORDER_FOR_PRICE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_FOR_AMOUNT='" 		+ (String)jsonobj.get("ORDER_FOR_AMOUNT").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SERIAL_SEQNO='" 			+ SERIAL_SEQNO 																		+ "'," 
					+ "\r\n"  + "@SERIAL_NO='" 				+ SERIAL_NO 																		+ "'," 
					+ "\r\n"  + "@PRODUCT_SERIALNO='" 		+ PRODUCT_SERIALNO 																	+ "'," 
					+ "\r\n"  + "@CS_NO='" 					+ CS_NO 																			+ "'," 
					+ "\r\n"  + "@PLANT_CODE='" 			+ PLANT_CODE 																		+ "'," 
					+ "\r\n"  + "@PROD_DEPT='" 				+ PROD_DEPT 																		+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ WAREHOUSE_CODE 																	+ "'," 
					+ "\r\n"  + "@DIVIDED='" 				+ DIVIDED 																			+ "',"
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY1=" 	+ SAVE_TIME_STOCK_QTY1 																+ ","
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY2=" 	+ SAVE_TIME_STOCK_QTY2 																+ ","
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY3=" 	+ SAVE_TIME_STOCK_QTY3 																+ ","
					+ "\r\n"  + "@IRU='" 					+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'"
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}