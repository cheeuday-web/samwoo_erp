package com.MA.WMA200;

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
import java.text.DecimalFormat;
import java.math.BigDecimal;
@Log4j2
@WebServlet("/com/MA/WMA200/jvWMA202_IUD")
public class jvWMA202_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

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
					sc.getInitParameter("url"), // JDBC URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			if (request.getParameter("TMA107VO") != null) {
				String TMA107VO = (String) request.getParameter("TMA107VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA107VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String IRU = "";
				if (jsonObject.get("IRU") != null) {
					IRU = (String)jsonObject.get("IRU");
				}
				
				String sql = "EXEC SP_WMA202_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 					+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_NO='" 					+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUSTOMER_CODE='" 					+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_DATE='" 					+ (String)jsonObject.get("ORDER_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_EMP_CODE='" 					+ (String)jsonObject.get("ORDER_EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_DEPT_CODE='" 				+ (String)jsonObject.get("ORDER_DEPT_CODE").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@SHIPPING_METHOD='" 				+ (String)jsonObject.get("SHIPPING_METHOD").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@ORDER_PRT_DATE='" 					+ (String)jsonObject.get("ORDER_PRT_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@SETTLE_COND_CODE='" 					+ (String)jsonObject.get("SETTLE_COND_CODE").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@ADV_PAY='" 					+ (String)jsonObject.get("ADV_PAY").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@ADV_REM_PAY='" 					+ (String)jsonObject.get("ADV_REM_PAY").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OUTGO_NO='" 					+ (String)jsonObject.get("OUTGO_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REPRESENT_DATE='" 					+ (String)jsonObject.get("REPRESENT_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REFERENCE='" 					+ (String)jsonObject.get("REFERENCE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_DEPT_FLAG='" 					+ (String)jsonObject.get("ORDER_DEPT_FLAG").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@CUST_CHARGE='" 				+ (String)jsonObject.get("CUST_CHARGE").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@GETSPOT='" 					+ (String)jsonObject.get("GETSPOT").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@GETADD='" 					+ (String)jsonObject.get("GETADD").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@ORDER_MGB='" 					+ (String)jsonObject.get("ORDER_MGB").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_MEND='" 					+ (String)jsonObject.get("ORDER_MEND").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OUTORDER='" 					+ (String)jsonObject.get("OUTORDER").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUST_SEQ='" 					+ (String)jsonObject.get("CUST_SEQ").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUST_CHARGE_NAME='" 					+ (String)jsonObject.get("CUST_CHARGE_NAME").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUST_CHARGE_GRADENAME='" 					+ (String)jsonObject.get("CUST_CHARGE_GRADENAME").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUST_TEL='" 				+ (String)jsonObject.get("CUST_TEL").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@CUST_FAX='" 				+ (String)jsonObject.get("CUST_FAX").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@CUST_CHARGE_HP='" 					+ (String)jsonObject.get("CUST_CHARGE_HP").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PRINT_FLAG='" 					+ (String)jsonObject.get("PRINT_FLAG").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@STATUS_GBN='" 					+ (String)jsonObject.get("STATUS_GBN").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CNFRM_NEED_FLAG='" 					+ (String)jsonObject.get("CNFRM_NEED_FLAG").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CF_FLAG='" 					+ (String)jsonObject.get("CF_FLAG").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CF_DEPT='" 					+ (String)jsonObject.get("CF_DEPT").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CF_CHARGE='" 					+ (String)jsonObject.get("CF_CHARGE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CF_DATE='" 					+ (String)jsonObject.get("CF_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@NEGO_CHARGE='" 				+ (String)jsonObject.get("NEGO_CHARGE").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@CUST_EMAIL='" 				+ (String)jsonObject.get("CUST_EMAIL").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@CURRENCY_CODE='" 					+ (String)jsonObject.get("CURRENCY_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CURRENCY_RATE='" 					+ (String)jsonObject.get("CURRENCY_RATE").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@ORDER_CAUSE='" 					+ (String)jsonObject.get("ORDER_CAUSE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@BIOCONTRACT='" 					+ (String)jsonObject.get("BIOCONTRACT").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@RCVER_NO='" 					+ (String)jsonObject.get("RCVER_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@RCV_TIME='" 					+ (String)jsonObject.get("RCV_TIME").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_GBN_CODE	='" + (String)jsonObject.get("ORDER_GBN_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@TAX_FLAG			='" + (String)jsonObject.get("TAX_FLAG").toString().trim().replace("'", "''") 				+ "',"
				
				+ "\r\n"  + "@IMPORT_FLAG	='"		+ (String)jsonObject.get("IMPORT_FLAG").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@SLIP_NO			='"		+ (String)jsonObject.get("SLIP_NO").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@SLIP_DATE		='"		+ (String)jsonObject.get("SLIP_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@SLIP_OPMAN_CODE	='"	 + (String)jsonObject.get("SLIP_OPMAN_CODE").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@SLIP_OPTIME	='"		+ (String)jsonObject.get("SLIP_OPTIME").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@IRU					='"		+ IRU + "',"
				+ "\r\n"  + "@VAT_FLAG			='"		+ (String)jsonObject.get("VAT_GBN").toString().trim().replace("'", "''") + "'"
				;
				
				System.out.println(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("ORDER_NO", rs.getString("ORDER_NO"));
				}
				
			}

			//2.디테일 
			if (request.getParameter("TMA108VO") != null) {
				String TMA108VO = (String) request.getParameter("TMA108VO");
				
				System.out.println("TMA108VO");
				System.out.println(request.getParameter("TMA108VO"));
				
				JSONArray array = null;
				
				if (TMA108VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA108VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA108VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA108VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
				   JSONObject jsonobj = (JSONObject) iterator.next();

				   
				   String CLOSING_FLAG = "0";
	               if ((String)jsonobj.get("CLOSING_FLAG").toString().replace("'", "''") == "true"){
	            	   CLOSING_FLAG = "1";
	               }
		           
	               String INSPECTFLAG = "0";
	               if ((String)jsonobj.get("INSPECTFLAG").toString().replace("'", "''") == "true"){
	            	   INSPECTFLAG = "1";
	               }
	               
	              String ORDER_NO = (String) returnObject.get("ORDER_NO");
	              
	              DecimalFormat df = new DecimalFormat("###0.00");

	              Number orderAmtNum = (Number) jsonobj.get("ORDER_AMOUNT");
	              double order_amt = orderAmtNum.doubleValue();
	              BigDecimal ORDER_AMOUNT = BigDecimal.valueOf(order_amt);

	               String sql = "EXEC SP_WMA202_02_IUD " 	
	            			+ "\r\n"  + "@FACTORY_CODE='" 				+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
	    					+ "\r\n"  + "@ORDER_NO='" 					+  ORDER_NO																		+ "',"
	    					+ "\r\n"  + "@ORDER_SEQNO ='" 			+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@MATERIAL_CODE ='" 			+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@DELIVERY_DATE ='" 					+ (String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@UNIT_QTY='" 				+ (String) jsonobj.get("UNIT_QTY").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@ORDER_QTY='" 					+ (String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@ORDER_UPRICE='" 					+ (String) jsonobj.get("ORDER_UPRICE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@WAREHOUSE_CODE ='" 			+ (String) jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@CLOSING_FLAG ='" 					+ CLOSING_FLAG 				+ "',"
	    					+ "\r\n"  + "@CF_FLAG='" 							+ "1" 				+ "'," 
	    					+ "\r\n"  + "@CF_DEPT='" 					+ (String) jsonobj.get("CF_DEPT").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@CF_CHARGE='" 					+ (String) jsonobj.get("CF_CHARGE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@CF_DATE ='" 			+ (String) jsonobj.get("CF_DATE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@OPMAN_CODE ='" 					+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@USE_CODE='" 				+ (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@REQ_EMP_CODE='" 					+ (String) jsonobj.get("REQ_EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@REQ_DEPT_CODE='" 					+ (String) jsonobj.get("REQ_DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@REMARK ='" 			+ (String) jsonobj.get("REMARK").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@ORDERAUTO_GBN ='" 					+ (String) jsonobj.get("ORDERAUTO_GBN").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@T_ORDER_NO='" 				+ (String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@T_ORDER_HISTNO='" 					+ (String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@T_ORDER_SEQNO='" 					+ (String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@T_ITEM_CODE ='" 			+ (String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@DEFAULT_CUSTOMER_CODE ='" 					+ (String) jsonobj.get("DEFAULT_CUSTOMER_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@DEFAULT_CUSTOMER_NAME='" 				+ (String) jsonobj.get("DEFAULT_CUSTOMER_NAME").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@DEFAULT_UPRICE='" 					+ (String) jsonobj.get("DEFAULT_UPRICE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@TARGET_UPRICE='" 					+ (String) jsonobj.get("TARGET_UPRICE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@MIN_PRICE ='" 			+ (String) jsonobj.get("MIN_PRICE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@MAX_PRICE ='" 					+ (String) jsonobj.get("MAX_PRICE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@ESTIMATE_UPRICE='" 					+ (String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@DRAWING_NO='" 					+ (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@ESTIMATE_COMPANY ='" 			+ (String) jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@PLANT_CODE ='" 					+ (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@MIN_UPRICE_3YEAR='" 				+ (String) jsonobj.get("MIN_UPRICE_3YEAR").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@MIN_UPRICE_1YEAR='" 					+ (String) jsonobj.get("MIN_UPRICE_1YEAR").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@PURCHASE_REQ_NO='" 					+ (String) jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@PURCHASE_SEQNO ='" 			+ (String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@INSPECTFLAG ='" 					+ INSPECTFLAG 				+ "',"	    					
	    					+ "\r\n"  + "@PAY_PLAN_DATE='" 					+ (String) jsonobj.get("PAY_PLAN_DATE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@CURRENCY_CODE='" 					+ (String) jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@ORDER_FUPRICE ='" 			+ (String) jsonobj.get("ORDER_FUPRICE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@ORDER_FAMT ='" 					+ (String) jsonobj.get("ORDER_FAMT").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@FIRST_ARTICLE='" 				+ (String) jsonobj.get("FIRST_ARTICLE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@DELIVERY_DATE1='" 					+ (String) jsonobj.get("DELIVERY_DATE1").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@DELIVERY_DATE2='" 					+ (String) jsonobj.get("DELIVERY_DATE2").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@EA_EXE_ID ='" 			+ (String) jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@SAMPLE_FLAG ='" 					+ (String) jsonobj.get("SAMPLE_FLAG").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@REMARK2='" 				+ (String) jsonobj.get("REMARK2").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@ROHS_FLAG='" 					+ (String) jsonobj.get("ROHS_FLAG").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@BF_MATERIAL_CODE='" 					+ (String) jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@OUTPUT_REQ_NO ='" 			+ (String) jsonobj.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@MAT_SEQ ='" 					+ (String) jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@ORDER_AMT='" 					+ df.format(ORDER_AMOUNT) + "'," 
	    					+ "\r\n"  + "@ORDER_VAT_AMT='" 					+  (String)jsonobj.get("ORDER_VAT_AMT").toString().trim().replace("'", "''")				+ "'," 
	    					+ "\r\n"  + "@ORDER_GBN_CODE='" 					+ (String) jsonobj.get("ORDER_GBN_CODE").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@T_ORDER_ORIGIN_FLAG ='" 			+ (String) jsonobj.get("T_ORDER_ORIGIN_FLAG").toString().trim().replace("'", "''") 				+ "',"
							+ "\r\n"  + "@VAT_DFLAG='" 					+ (String) jsonobj.get("VAT_DFLAG").toString().trim().replace("'", "''") 				+ "'," 
							+ "\r\n"  + "@VAT_DGBN ='" 			+ (String) jsonobj.get("VAT_DGBN").toString().trim().replace("'", "''") 				+ "',"
							+ "\r\n"  + "@IRU='" 					    + (String) jsonobj.get("IRU").toString().trim().replace("'", "''")	+ "'"
	    					;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			conn.commit(); 

		} catch (Exception e) {
//			  throw new ServletException(e);
//			try {if(conn != null){conn.rollback();}} 
//			catch (Exception exConn) {}
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//			
//			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
				try {
					if(conn != null){
						conn.rollback();
					}
				} 
				catch (Exception exConn) {
				}
				
				
				strSuccess = "false";
				strMsg =  e.toString() ;
				if(strMsg.contains(":") == true){
					String string[] = strMsg.split(":");
					strMsg = string[1];
				}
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
