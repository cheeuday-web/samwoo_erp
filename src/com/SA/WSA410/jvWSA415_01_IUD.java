package com.SA.WSA410;

import java.io.IOException; 
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.ArrayList;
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
@WebServlet("/com/SA/WSA400/jvWSA415_01_IUD")
public class jvWSA415_01_IUD extends HttpServlet {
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
			
			JSONObject boxNoObj = new JSONObject(); //Packing 테이블 저장은 TSA409, TSA409C 테이블에 여러개를 한번에 저장하는 구조여서 boxNoList를 선언해서 사용한다.
			JSONObject inspecObj = new JSONObject(); //Packing 테이블 저장은 TSA409, TSA409C 테이블에 여러개를 한번에 저장하는 구조여서 boxNoList를 선언해서 사용한다.
					
			String TSA409VO = (String) request.getParameter("TSA409VO");// 메인 테이블
			
			if (TSA409VO != null) {
				JSONArray array = null;
				if (TSA409VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA409VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA409VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA409VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				  
				while (iterator.hasNext()) {
					JSONObject jsonObject = (JSONObject) iterator.next();
		            
		            int boxNumber = Integer.parseInt((String) jsonObject.get("BOX_NO").toString().trim().replace("'", "''")); 
		             
		            // 박스번호가 다르거나 초기 세팅일 경우
		            if(boxNoObj.get(boxNumber) == null ) { 
		            	
	            		String sql = "EXEC SP_WSA415_01_IUD"
						+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
						+ "\r\n"  + "@BOX_NO='" 			+ (String)jsonObject.get("BOX_NO").toString().trim().replace("'", "''") 			+ "'," 
						+ "\r\n"  + "@PACKING_NO='" 		+ (String)jsonObject.get("PACKING_NO").toString().trim().replace("'", "''") 		+ "',"
						+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"     
						+ "\r\n"  + "@CUSTOMER_CODE='" 		+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "',"    
    					+ "\r\n"  + "@PACKING_DATE='" 		+ (String)jsonObject.get("PACKING_DATE2").toString().trim().replace("'", "''") 		+ "',"    
    					+ "\r\n"  + "@IUD='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
    					;	
    						
    					log.info(sql);
    					stmtRead = conn.createStatement();
    					rs = stmtRead.executeQuery(sql);
    					
    					ResultSetMetaData rm = rs.getMetaData();
    					
    					while(rs.next())
    					{
    						returnObject.put("PACKING_NO", rs.getString("PACKING_NO"));
    						returnObject.put("INSPECT_NO", rs.getString("INSPECT_NO"));
    						
    						boxNoObj.put(boxNumber, rs.getString("PACKING_NO")); // 디테일 (TSA409CVO) 사용됨.
    						inspecObj.put(boxNumber, rs.getString("INSPECT_NO")); // 디테일 (TSA409CVO) 사용됨.
    					}
    				
		            }
				}

			}	
			
			 String TSA409CVO = (String) request.getParameter("TSA409CVO"); // 디테일 테이블
	         
	         if (TSA409CVO != null) {
	            JSONArray array = null;
	            if (TSA409CVO.substring(0, 1).equals("{")) {
	               JSONParser parser = new JSONParser();
	               Object object = parser.parse(TSA409CVO);
	               JSONObject jsonObject = (JSONObject) object;
	               array = new JSONArray();
	               array.add(jsonObject);
	            } else if (TSA409CVO.substring(0, 1).equals("[")) {
	               Object obj = JSONValue.parse(TSA409CVO);
	               array = (JSONArray) obj;
	            }

	            Iterator<JSONObject> iterator = array.iterator();
	            
	            while (iterator.hasNext()) {
	               JSONObject jsonObject = (JSONObject) iterator.next();
	               
	               int boxNumber = Integer.parseInt((String) jsonObject.get("BOX_NO").toString().trim().replace("'", "''")); 
	               
	               String CT_NO = ""; 
	               if (jsonObject.get("CT_NO") != null) {
	                  CT_NO = (String)jsonObject.get("CT_NO").toString().trim().replace("'", "''");
	               }
	               String BOX_SIZE = ""; 
	               if (jsonObject.get("BOX_SIZE") != null) {
	                  BOX_SIZE = (String)jsonObject.get("BOX_SIZE").toString().trim().replace("'", "''");
	               }
	               String BOX_WEIGHT = ""; 
	               if (jsonObject.get("BOX_WEIGHT") != null) {
	                  BOX_WEIGHT = (String)jsonObject.get("BOX_WEIGHT").toString().trim().replace("'", "''");
	               }
	               String REMARK = ""; 
	               if (jsonObject.get("REMARK") != null) {
	                  REMARK = (String)jsonObject.get("REMARK").toString().trim().replace("'", "''");
	               }
	               String BIGO = ""; 
	               if (jsonObject.get("BIGO") != null) {
	                  BIGO = (String)jsonObject.get("BIGO").toString().trim().replace("'", "''");
	               }
	               String SHIP_ORDER_NO = ""; 
	               if (jsonObject.get("SHIP_ORDER_NO") != null) {
	            	   SHIP_ORDER_NO = (String)jsonObject.get("SHIP_ORDER_NO").toString().trim().replace("'", "''");
	               }
	               String SHIP_ORDER_SEQNO = ""; 
	               if (jsonObject.get("SHIP_ORDER_SEQNO") != null) {
	            	   SHIP_ORDER_SEQNO = (String)jsonObject.get("SHIP_ORDER_SEQNO").toString().trim().replace("'", "''");
	               }
	                  
	               String sql = "EXEC SP_WSA415_02_IUD"
                   + "\r\n"  + "@FACTORY_CODE='"     + (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''")       	+ "'," 
                   + "\r\n"  + "@INSPECT_NO='"       + (String)inspecObj.get(boxNumber)         											+ "'," 
                   + "\r\n"  + "@BOX_NO='"           + (String)jsonObject.get("BOX_NO").toString().trim().replace("'", "''")          		+ "'," 
                   + "\r\n"  + "@PACKING_NO='"       + (String)boxNoObj.get(boxNumber)                         								+ "',"
                   + "\r\n"  + "@PACKING_SEQNO='"    + (String)jsonObject.get("PACKING_SEQNO").toString().trim().replace("'", "''")       	+ "'," 
                   + "\r\n"  + "@SHIPPLAN_SEQ='"     + (String)jsonObject.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''")       	+ "'," 
                   + "\r\n"  + "@SHIP_ORDER_NO='"    + SHIP_ORDER_NO																       	+ "'," 
                   + "\r\n"  + "@SHIP_ORDER_SEQNO='" + SHIP_ORDER_SEQNO																    	+ "',"     
                   + "\r\n"  + "@ORDER_NO='"         + (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''")          	+ "'," 
                   + "\r\n"  + "@ORDER_HISTNO='"     + (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''")       	+ "',"     
                   + "\r\n"  + "@ORDER_SEQNO='"      + (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''")       	+ "'," 
                   + "\r\n"  + "@ITEM_CODE='"        + (String)jsonObject.get("ITEM_CODE").toString().trim().replace("'", "''")          	+ "'," 
                   + "\r\n"  + "@PACKING_QTY='"      + (String)jsonObject.get("PACKING_QTY2").toString().trim().replace("'", "''")       	+ "',"   
                   + "\r\n"  + "@OPMAN_CODE='"       + (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")      	 	+ "'," 
                   + "\r\n"  + "@BOX_QTY='"          + (String)jsonObject.get("BOX_QTY2").toString().trim().replace("'", "''")          	+ "',"     
                   + "\r\n"  + "@CT_NO='"            + CT_NO                                                          						+ "'," 
                   + "\r\n"  + "@BOX_SIZE='"         + BOX_SIZE                                                          					+ "'," 
                   + "\r\n"  + "@BOX_WEIGHT='"       + BOX_WEIGHT                                                      	 					+ "',"   
                   + "\r\n"  + "@REMARK='"           + REMARK                                                          						+ "'," 
                   + "\r\n"  + "@BIGO='"             + BIGO                                                             					+ "'," 
                   + "\r\n"  + "@CUSTOMER_CODE='"    + (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''")   		+ "',"    
                   + "\r\n"  + "@PACKING_DATE='"     + (String)jsonObject.get("PACKING_DATE2").toString().trim().replace("'", "''")   		+ "',"    
                   + "\r\n"  + "@IUD='"              + (String)jsonObject.get("IUD").toString().trim().replace("'", "''")             		+ "'" 
                   ;   
                      
                   log.info(sql);
                   
                   stmt = conn.prepareStatement(sql);
                   stmt.executeUpdate();
	            }
	         }
	            
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e)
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