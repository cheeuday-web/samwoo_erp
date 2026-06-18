package  com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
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
@WebServlet("/com/SA/WSA300/jvWSA312_01_IUD")
public class jvWSA312_01_IUD extends HttpServlet {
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
			
			if (request.getParameter("TSA307VO") != null) {

				String TSA307VO = (String) request.getParameter("TSA307VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA307VO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				String ORDER_HISTNO 		= "1";  // 수주이력번호

				String ORDER_AMOUNT = "0";// 수주금액
				if (jsonObject.get("ORDER_AMOUNT") != null) {
					ORDER_AMOUNT = new BigDecimal(
							jsonObject.get("ORDER_AMOUNT").toString()
					).toPlainString();
				}

				String sql = "EXEC SP_WSA312_01_IUD " 	
				+ "\r\n"  + "@FACTORY_CODE='" 			+ getJsonString(jsonObject.get("FACTORY_CODE")) 	+ "',"
				+ "\r\n"  + "@ORDER_NO='" 				+ getJsonString(jsonObject.get("ORDER_NO")) 		+ "',"
				+ "\r\n"  + "@ORDER_HISTNO='" 			+ ORDER_HISTNO 										+ "',"
				+ "\r\n"  + "@CUST_ORDER_NO='" 			+ getJsonString(jsonObject.get("CUST_ORDER_NO"))	+ "',"   // 고객발주번호(PO/NO)
				+ "\r\n"  + "@ORDER_DATE='" 			+ getJsonString(jsonObject.get("ORDER_DATE"))	 	+ "',"
				+ "\r\n"  + "@VAT_FLAG='" 				+ getJsonString(jsonObject.get("VAT_FLAG"))			+ "',"
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ getJsonString(jsonObject.get("CUSTOMER_CODE"))  	+ "',"
				+ "\r\n"  + "@CUST_CHARGE='" 		 	+ getJsonString(jsonObject.get("CUST_CHARGE"))		+ "',"
				+ "\r\n"  + "@CUST_TEL='" 				+ getJsonString(jsonObject.get("CUST_TEL"))			+ "',"
				+ "\r\n"  + "@ORDER_AMOUNT='" 			+ ORDER_AMOUNT 										+ "',"
				+ "\r\n"  + "@ORDER_TAX_AMOUNT='" 		+ getJsonString(jsonObject.get("ORDER_TAX_AMOUNT"))	+ "',"
				+ "\r\n"  + "@ORDER_TOTAL_AMOUNT='" 	+ getJsonString(jsonObject.get("ORDER_TOTAL_AMOUNT"))+ "',"
				+ "\r\n"  + "@SALE_MAN_CODE='" 			+ getJsonString(jsonObject.get("SALE_MAN_CODE")) 	+ "',"
				+ "\r\n"  + "@SALE_DEPT_CODE='" 		+ getJsonString(jsonObject.get("SALE_DEPT_CODE")) 	+ "',"
				+ "\r\n"  + "@DELIVERY_LOCATION='" 		+ getJsonString(jsonObject.get("DELIVERY_LOCATION"))+ "',"
				+ "\r\n"  + "@DELIVERY_CONDITION='" 	+ getJsonString(jsonObject.get("DELIVERY_CONDITION"))+ "',"
				+ "\r\n"  + "@APP_METHOD='" 		 	+ getJsonString(jsonObject.get("APP_METHOD"))		+ "',"
				+ "\r\n"  + "@ORDER_GBN='" 				+ getJsonString(jsonObject.get("ORDER_GBN"))		+ "',"
				+ "\r\n"  + "@STATUS_GBN='" 			+ getJsonString(jsonObject.get("STATUS_GBN")) 		+ "',"
				+ "\r\n"  + "@BIGO='" 					+ getJsonString(jsonObject.get("BIGO"))				+ "',"
				+ "\r\n"  + "@ORDER_GEN_GBN='" 			+ getJsonString(jsonObject.get("ORDER_GEN_GBN"))	+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 			+ getJsonString(jsonObject.get("OPMAN_CODE")) 		+ "',"
				+ "\r\n"  + "@PLANT_CODE='" 			+ getJsonString(jsonObject.get("PLANT_CODE")) 		+ "',"
				+ "\r\n"  + "@TWF_FLAG='" 		 		+ getJsonString(jsonObject.get("TWF_FLAG"))			+ "',"
				+ "\r\n"  + "@CUSTOMER_ENG_ADDRESS='" 	+ getJsonString(jsonObject.get("CUSTOMER_ENG_ADDRESS"))+ "',"
				+ "\r\n"  + "@CUSTOMER_ENG_NAME='" 		+ getJsonString(jsonObject.get("CUSTOMER_ENG_NAME"))+ "',"
				+ "\r\n"  + "@CONSIGNEE_CODE='" 		+ getJsonString(jsonObject.get("CONSIGNEE_CODE"))	+ "',"
				+ "\r\n"  + "@CONSIGNEE_ENG_NAME='" 	+ getJsonString(jsonObject.get("CONSIGNEE_ENG_NAME"))+ "',"
				+ "\r\n"  + "@CONSIGNEE_ENG_ADDRESS='"  + getJsonString(jsonObject.get("CONSIGNEE_ENG_ADDRESS"))+ "',"
				+ "\r\n"  + "@CONSIGNEE_CHARGE='" 		+ getJsonString(jsonObject.get("CONSIGNEE_CHARGE"))	+ "',"
				+ "\r\n"  + "@CONSIGNEE_TEL='" 			+ getJsonString(jsonObject.get("CONSIGNEE_TEL"))	+ "',"
				+ "\r\n"  + "@INCOTERMS='" 		 		+ getJsonString(jsonObject.get("INCOTERMS"))		+ "',"
				+ "\r\n"  + "@PAYMENT1='" 				+ getJsonString(jsonObject.get("PAYMENT1"))			+ "',"
				+ "\r\n"  + "@PAYMENT2='" 				+ getJsonString(jsonObject.get("PAYMENT2"))			+ "',"
				+ "\r\n"  + "@PAYMENT_MEMO='" 			+ getJsonString(jsonObject.get("PAYMENT_MEMO"))		+ "',"
				+ "\r\n"  + "@LOADING='" 				+ getJsonString(jsonObject.get("LOADING"))			+ "',"
				+ "\r\n"  + "@DESTINATION='" 			+ getJsonString(jsonObject.get("DESTINATION"))		+ "',"
				+ "\r\n"  + "@PRESIDENT_ITEM='" 		+ getJsonString(jsonObject.get("PRESIDENT_ITEM"))	+ "',"
				+ "\r\n"  + "@CURRENCY_CODE='" 			+ getJsonString(jsonObject.get("CURRENCY_CODE"))	+ "',"
				+ "\r\n"  + "@CURRENCY_RATE='" 			+ getJsonString(jsonObject.get("CURRENCY_RATE"))	+ "',"
				+ "\r\n"  + "@CURRENCY_CODE2='" 		+ getJsonString(jsonObject.get("CURRENCY_CODE2"))	+ "',"
				+ "\r\n"  + "@CURRENCY_RATE2='" 		+ getJsonString(jsonObject.get("CURRENCY_RATE2"))	+ "',"
				+ "\r\n"  + "@F_AMOUNT='" 				+ getJsonString(jsonObject.get("F_AMOUNT"))			+ "',"
				+ "\r\n"  + "@F_AMOUNT2='" 				+ getJsonString(jsonObject.get("F_AMOUNT2"))		+ "',"
				+ "\r\n"  + "@PATIALSHIP='" 			+ getJsonString(jsonObject.get("PATIALSHIP"))		+ "',"
				+ "\r\n"  + "@TRANSHIP='" 				+ getJsonString(jsonObject.get("TRANSHIP"))			+ "',"
				+ "\r\n"  + "@TRAN_METHOD='" 			+ getJsonString(jsonObject.get("TRAN_METHOD"))		+ "',"
				+ "\r\n"  + "@CARRIAGE_ITEM='" 			+ getJsonString(jsonObject.get("CARRIAGE_ITEM"))	+ "',"
				+ "\r\n"  + "@CARRIAGE_CHARGE='" 		+ getJsonString(jsonObject.get("CARRIAGE_CHARGE"))	+ "',"
				+ "\r\n"  + "@PI_NO	='" 		 		+ getJsonString(jsonObject.get("PI_NO"))			+ "',"
				+ "\r\n"  + "@CUST_ITEM_CODE='" 		+ getJsonString(jsonObject.get("CUST_ITEM_CODE"))	+ "',"
				+ "\r\n"  + "@IUD='" 					+ getJsonString(jsonObject.get("IUD"))				+ "'"
				;
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("ORDER_NO", rs.getString("ORDER_NO"));
					returnObject.put("ORDER_HISTNO", rs.getString("ORDER_HISTNO"));
					returnObject.put("F_CURRENCY_RATE", rs.getString("F_CURRENCY_RATE"));
					returnObject.put("F_CURRENCY_RATE2", rs.getString("F_CURRENCY_RATE2"));
				}
			}
			
			if (request.getParameter("TSA308VO") != null) {
				String TSA308VO = (String) request.getParameter("TSA308VO");
				JSONArray array = null;
				if (TSA308VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA308VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA308VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA308VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();


					String ORDER_AMOUNT = "0";
					if (jsonobj.get("ORDER_AMOUNT") != null) {
						ORDER_AMOUNT = new BigDecimal(
								jsonobj.get("ORDER_AMOUNT").toString()
						).toPlainString();
					}
					
					String DELETE_FLAG = "0"; 

					
					String DIVIDED = "0";
					if (jsonobj.get("DIVIDED") != null) {
						Object v = jsonobj.get("DIVIDED");
						if (v instanceof Boolean) {
							DIVIDED = ((Boolean) v) ? "1" : "0";
						} else {
							// "true" / "false" 문자열 대응
							DIVIDED = Boolean.parseBoolean(v.toString()) ? "1" : "0";
						}
					}

					String PROD_END_FLAG = "0";
					
					String sql  = "EXEC SP_WSA312_02_IUD"
					+ "\r\n"  + "@FACTORY_CODE ='" 		  	+ (String) returnObject.get("FACTORY_CODE")								+ "',"
					+ "\r\n"  + "@ORDER_NO ='" 				+ (String) returnObject.get("ORDER_NO")									+ "',"
					+ "\r\n"  + "@ORDER_HISTNO ='" 			+ (String) returnObject.get("ORDER_HISTNO") 							+ "',"
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ getJsonString(jsonobj.get("ORDER_SEQNO"), "0") 			+ "',"
					+ "\r\n"  + "@ITEM_CODE='" 				+ getJsonString(jsonobj.get("MATERIAL_CODE"))							+ "',"
					+ "\r\n"  + "@REMARK='" 				+ getJsonString(jsonobj.get("REMARK"))									+ "',"
					+ "\r\n"  + "@ORDER_QTY='" 				+ getJsonString(jsonobj.get("ORDER_QTY"))								+ "',"
					+ "\r\n"  + "@DELIVERY_DATE='" 			+ getJsonString(jsonobj.get("DELIVERY_DATE2"))							+ "',"
					+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ getJsonString(jsonobj.get("WAREHOUSE_CODE"))							+ "',"
					+ "\r\n"  + "@PROD_DEPT='" 				+ getJsonString(jsonobj.get("PROD_DEPT"))								+ "',"
					+ "\r\n"  + "@DIVIDED='" 				+ DIVIDED 			 													+ "',"
					+ "\r\n"  + "@BOX_METHOD='" 			+ getJsonString(jsonobj.get("BOX_METHOD"))								+ "',"
					+ "\r\n"  + "@PROD_END_FLAG='" 			+ PROD_END_FLAG 														+ "',"
					+ "\r\n"  + "@DELETE_FLAG='" 			+ DELETE_FLAG 															+ "',"
					+ "\r\n"  + "@DESC1='" 					+ getJsonString(jsonobj.get("DESC1"))									+ "',"
					+ "\r\n"  + "@DESC2='" 					+ getJsonString(jsonobj.get("DESC2"))									+ "',"
					+ "\r\n"  + "@F_UPRICE='" 				+ getJsonString(jsonobj.get("F_UPRICE")) 								+ "',"
					+ "\r\n"  + "@F_AMOUNT='" 				+ getJsonString(jsonobj.get("F_AMOUNT"))  								+ "',"
					+ "\r\n"  + "@F_UPRICE2='" 				+ getJsonString(jsonobj.get("F_UPRICE2"))   							+ "',"
					+ "\r\n"  + "@F_AMOUNT2='" 				+ getJsonString(jsonobj.get("F_AMOUNT2"))   							+ "',"
					+ "\r\n"  + "@F_CURRENCY_RATE='" 		+ (String) returnObject.get("F_CURRENCY_RATE")							+ "',"
					+ "\r\n"  + "@F_CURRENCY_RATE2='"		+ (String) returnObject.get("F_CURRENCY_RATE2")							+ "',"
					+ "\r\n"  + "@CUST_ORDER_NO='" 			+ getJsonString(jsonobj.get("CUST_ORDER_NO"))							+ "',"
					+ "\r\n"  + "@CONSIGNEE_ORDER_NO='" 	+ getJsonString(jsonobj.get("CONSIGNEE_ORDER_NO"))					 	+ "',"
					+ "\r\n"  + "@PARENT_ITEM_CODE='" 		+ getJsonString(jsonobj.get("PARENT_ITEM_CODE"))				 		+ "',"
					+ "\r\n"  + "@BOM_QTY='" 				+ getJsonString(jsonobj.get("BOM_QTY")) 								+ "',"
					+ "\r\n"  + "@PARENT_ORDER_SEQNO='" 	+ getJsonString(jsonobj.get("PARENT_ORDER_SEQNO"), "0")		+ "',"
					+ "\r\n"  + "@PLANT_CODE='" 			+ getJsonString(jsonobj.get("PLANT_CODE")) 								+ "',"
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ getJsonString(jsonobj.get("SAVE_TIME_STOCK_QTY"), "0")		+ "',"
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY2='" 	+ getJsonString(jsonobj.get("SAVE_TIME_STOCK_QTY2"), "0")	+ "',"
					+ "\r\n"  + "@ORDER_PRICE='" 			+ getJsonString(jsonobj.get("ORDER_PRICE")) 							+ "',"
					+ "\r\n"  + "@ORDER_TAX_AMOUNT='" 		+ getJsonString(jsonobj.get("ORDER_TAX_AMOUNT"))						+ "',"
					+ "\r\n"  + "@ORDER_AMOUNT='" 			+ ORDER_AMOUNT															+ "',"
					+ "\r\n"  + "@IUD='" 					+ getJsonString(jsonobj.get("IUD"))										+ "',"
					+ "\r\n"  + "@OPMAN_CODE='" 			+ getJsonString(jsonobj.get("OPMAN_CODE"))								+ "'"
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



	private String getJsonString(Object jsonValue) {
		if (jsonValue == null) {
			return "";
		}

		return jsonValue.toString()
				.trim()
				.replace("'", "''");
	}

	private String getJsonString(Object jsonValue, String defaultValue) {
		if (jsonValue == null) {
			return defaultValue;
		}

		String value = jsonValue.toString().trim();

		if (value.isEmpty()) {
			return defaultValue;
		}

		return value.replace("'", "''");
	}
}