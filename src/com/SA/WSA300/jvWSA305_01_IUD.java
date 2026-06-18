package com.SA.WSA300;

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

import com.PR.WPR600.jvWPR601_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA305_01_IUD")
public class jvWSA305_01_IUD extends HttpServlet {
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
			
			if (request.getParameter("TSA301VO") != null) {
	
				String TSA301VO = (String) request.getParameter("TSA301VO");
	
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA301VO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				String ESTIMATE_HISTNO = "1"; 
				
				String RECEIVE_COMMENT = "";
				if (jsonObject.get("RECEIVE_COMMENT") != null) {
					RECEIVE_COMMENT = (String)jsonObject.get("RECEIVE_COMMENT").toString().trim().replace("'", "''");
				}
				String REMARK_COMMENT = "";
				if (jsonObject.get("REMARK_COMMENT") != null) {
					REMARK_COMMENT = (String)jsonObject.get("REMARK_COMMENT").toString().trim().replace("'", "''");
				}		
				String SPECIAL_COMMENT = "";
				if (jsonObject.get("SPECIAL_COMMENT") != null) {
					SPECIAL_COMMENT = (String)jsonObject.get("SPECIAL_COMMENT").toString().trim().replace("'", "''");
				}
				String ESTIMATE_AMT = "";
				if (jsonObject.get("ESTIMATE_AMT") != null) {
					ESTIMATE_AMT = (String)jsonObject.get("ESTIMATE_AMT").toString().trim().replace("'", "''");
				}
				String TOTAL_AMT = "";
				if (jsonObject.get("TOTAL_AMT") != null) {
					TOTAL_AMT = (String)jsonObject.get("TOTAL_AMT").toString().trim().replace("'", "''");
				}
				String VAT_AMT = "";
				if (jsonObject.get("VAT_AMT") != null) {
					VAT_AMT = (String)jsonObject.get("VAT_AMT").toString().trim().replace("'", "''");
				}
				String INCOTERMS = "";
				if (jsonObject.get("INCOTERMS") != null) {
					INCOTERMS = (String)jsonObject.get("INCOTERMS").toString().trim().replace("'", "''");
				}
				String CURRENCY_CODE = "";
				if (jsonObject.get("CURRENCY_CODE") != null) {
					CURRENCY_CODE = (String)jsonObject.get("CURRENCY_CODE").toString().trim().replace("'", "''");
				}
				
				String POINT = "";
				if (jsonObject.get("POINT") != null) {
					POINT = (String)jsonObject.get("POINT").toString().trim().replace("'", "''");
				}

				String FOR_FLAG = "";
				if (jsonObject.get("FOR_FLAG") != null) {
					FOR_FLAG = (String)jsonObject.get("FOR_FLAG").toString().trim().replace("'", "''");
				}
				
				String sql = "EXEC SP_WSA305_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@PLANT_CODE='" 		+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@ESTIMATE_NO='" 		+ (String)jsonObject.get("ESTIMATE_NO").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@ESTIMATE_HISTNO='" 	+ (String)jsonObject.get("ESTIMATE_HISTNO").toString().trim().replace("'", "''") 	+ "',"   
				+ "\r\n"  + "@ESTIMATE_DATE='" 		+ (String)jsonObject.get("ESTIMATE_DATE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@EST_APP_DATE='" 		+ (String)jsonObject.get("EST_APP_DATE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@SALE_CHARGE='" 		+  (String)jsonObject.get("SALE_CHARGE").toString().trim().replace("'", "''")		+ "',"
				+ "\r\n"  + "@SALE_CHARGE_HP='" 	+ (String)jsonObject.get("SALE_CHARGE_HP").toString().trim().replace("'", "''")  	+ "',"
				+ "\r\n"  + "@E_MAIL='" 			+ (String)jsonObject.get("E_MAIL").toString().trim().replace("'", "''")  			+ "',"
				+ "\r\n"  + "@VALID_TERM='" 		+ (String)jsonObject.get("VALID_TERM").toString().trim().replace("'", "''") 		+ "',"   
				+ "\r\n"  + "@CUSTOMER_CODE='" 		+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "',"  
				+ "\r\n"  + "@CUST_CHARGE='" 		+ (String)jsonObject.get("CUST_CHARGE").toString().trim().replace("'", "''") 		+ "',"   
				+ "\r\n"  + "@CUSTOMER_NAME='" 		+ (String)jsonObject.get("CUSTOMER_NAME").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@RECEIVE_COMMENT='" 	+ RECEIVE_COMMENT																	+ "',"     
				+ "\r\n"  + "@CURRENCY_CODE='" 		+ CURRENCY_CODE																		+ "',"     
				+ "\r\n"  + "@REMARK_COMMENT='" 	+ REMARK_COMMENT																	+ "',"
				+ "\r\n"  + "@SPECIAL_COMMENT='" 	+ SPECIAL_COMMENT																	+ "',"
				+ "\r\n"  + "@ESTIMATE_AMT='" 		+ ESTIMATE_AMT																		+ "',"
				+ "\r\n"  + "@VAT_AMT='" 			+ VAT_AMT																			+ "',"
				+ "\r\n"  + "@TOTAL_AMT='" 			+ TOTAL_AMT																			+ "',"
				+ "\r\n"  + "@INCOTERMS='" 			+ INCOTERMS																			+ "',"
				+ "\r\n"  + "@POINT='" 				+ POINT																				+ "',"
				+ "\r\n"  + "@FOR_FLAG='" 			+ FOR_FLAG			+ "',"
				+ "\r\n"  + "@ENG_VERSION='" 		+ (String)jsonObject.get("ENG_VERSION").toString().trim().replace("'", "''")		+ "',"
				+ "\r\n"  + "@VAT_INC_FLAG='" 		+ (String)jsonObject.get("VAT_INC_FLAG").toString().trim().replace("'", "''")		+ "',"   
				+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@PAY_METHOD='" 		+ (String)jsonObject.get("PAY_METHOD").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@BIGO='" 				+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@IUD='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'"   
				;
	
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("ESTIMATE_NO", rs.getString("ESTIMATE_NO"));
					returnObject.put("ESTIMATE_HISTNO", rs.getString("ESTIMATE_HISTNO"));
				}
			}
			
			if (request.getParameter("TSA302VO") != null) {
				String TSA302VO = (String) request.getParameter("TSA302VO");
				JSONArray array = null;
				if (TSA302VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA302VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA302VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA302VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					

					String ESTIMATE_SEQNO = "";
					if (jsonobj.get("ESTIMATE_SEQNO") != null) {
						ESTIMATE_SEQNO = (String)jsonobj.get("ESTIMATE_SEQNO").toString().trim().replace("'", "''");
					}

					String ITEM_QUOTE = "";
					if (jsonobj.get("ITEM_QUOTE") != null) {
						ITEM_QUOTE = (String)jsonobj.get("ITEM_QUOTE").toString().trim().replace("'", "''");
					}

					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
						BIGO = (String)jsonobj.get("BIGO").toString().trim().replace("'", "''");
					}
					
					String sql  = "EXEC SP_WSA305_02_IUD" 
					+ "\r\n"  + "@FACTORY_CODE ='" 		+ (String) returnObject.get("FACTORY_CODE") 									+ "'," 
					+ "\r\n"  + "@ESTIMATE_NO ='" 		+ (String) returnObject.get("ESTIMATE_NO") 										+ "'," 
					+ "\r\n"  + "@ESTIMATE_HISTNO ='" 	+ (String) returnObject.get("ESTIMATE_HISTNO") 									+ "'," 
					+ "\r\n"  + "@ESTIMATE_SEQNO='" 	+ ESTIMATE_SEQNO															 	+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 			+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ITEM_UNIT='" 			+ (String) jsonobj.get("ITEM_UNIT").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ITEM_GBN='" 			+ (String) jsonobj.get("ITEM_GBN").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ITEM_NAME='" 			+ (String) jsonobj.get("ITEM_NAME").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ITEM_QUOTE='" 		+ ITEM_QUOTE															 		+ "'," 
					+ "\r\n"  + "@ITEM_SPEC='" 			+ (String) jsonobj.get("ITEM_SPEC").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ESTIMATE_QTY='" 		+ (String) jsonobj.get("ESTIMATE_QTY").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ESTIMATE_UPRICE='" 	+ (String) jsonobj.get("ESTIMATE_UPRICE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ESTIMATE_AMOUNT='" 	+ (String) jsonobj.get("ESTIMATE_AMOUNT").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@BIGO='" 				+ BIGO																 			+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@IUD='" 				+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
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