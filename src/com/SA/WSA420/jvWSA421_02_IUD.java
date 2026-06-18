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
@WebServlet("/com/SA/WSA420/jvWSA421_02_IUD")
public class jvWSA421_02_IUD extends HttpServlet {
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
					
					String REMARK = ""; 
					if (jsonobj.get("REMARK") != null) {
						REMARK = (String)jsonobj.get("REMARK").toString().trim().replace("'", "''");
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
					+ "\r\n"  + "@FACTORY_CODE='" 		  	+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")			+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String) jsonobj.get("SHIP_ORDER_NO").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_SEQNO='" 		+ (String) jsonobj.get("SHIP_ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@REMARK='" 				+ REMARK 																			+ "'," 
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
					
					int BOX_QTY = 0;
					if (jsonobj.get("BOX_QTY") != null) {
						BOX_QTY = Integer.parseInt((String)jsonobj.get("BOX_QTY").toString().trim().replace("'", "''"));
					}
					
					String QTY = "0";
					if (jsonobj.get("QTY") != null) {
						QTY =  (String)jsonobj.get("QTY").toString().trim().replace("'", "''");
					}
					
					float NET_WEIGHT = 0;
					if (jsonobj.get("NET_WEIGHT") != null) {
						NET_WEIGHT = Float.parseFloat((String)jsonobj.get("NET_WEIGHT").toString().trim().replace("'", "''"));
					}
					
					float GROSS_WEIGHT = 0;
					if (jsonobj.get("GROSS_WEIGHT") != null) {
						GROSS_WEIGHT = Float.parseFloat((String)jsonobj.get("GROSS_WEIGHT").toString().trim().replace("'", "''"));
					}
					
					String MEASUREMENT = ""; 
					if (jsonobj.get("MEASUREMENT") != null) {
						MEASUREMENT = (String)jsonobj.get("MEASUREMENT").toString().trim().replace("'", "''");
					}
					
					String SHIP_PACKING_SEQNO = ""; 
					if (jsonobj.get("SHIP_PACKING_SEQNO") != null) {
						SHIP_PACKING_SEQNO = (String)jsonobj.get("SHIP_PACKING_SEQNO").toString().trim().replace("'", "''");
					}

					String SHIPPLAN_SEQ = ""; 
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''");
					}

					String BOX_SIZE = ""; 
					if (jsonobj.get("BOX_SIZE") != null) {
						BOX_SIZE = (String)jsonobj.get("BOX_SIZE").toString().trim().replace("'", "''");
					}
					String PACKING_QTY = "0";
					if (jsonobj.get("PACKING_QTY") != null) {
						PACKING_QTY = (String)jsonobj.get("PACKING_QTY").toString().trim().replace("'", "''");
						//BOX_QTY = Integer.parseInt((String)jsonobj.get("BOX_QTY").toString().trim().replace("'", "''"));
					}

					
					String sql  = "EXEC SP_WSA421_03_IUD" 
					+ "\r\n"  + "@FACTORY_CODE='" 		  	+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")			+ "'," 
					+ "\r\n"  + "@SHIP_ORDER_NO='" 			+ (String) jsonobj.get("SHIP_ORDER_NO").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@SHIPPLAN_SEQ='" 			+ SHIPPLAN_SEQ																		+ "'," 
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
//					+ "\r\n"  + "@QTY='" 					+ QTY 																				+ "',"
					+ "\r\n"  + "@BOX_SIZE='" 				+ BOX_SIZE 																			+ "',"  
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