package com.MA.WMA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Iterator;
import java.sql.SQLWarning;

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
@WebServlet("/com/MA/WMA300/jvWMA321_02_IUD")
public class jvWMA321_02_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";
		Integer numIndex = 1;

	    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			//입고메인정보등록
			if (request.getParameter("TMA205VO") != null) {
				
				String TMA205VO = (String) request.getParameter("TMA205VO");

				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA205VO);
				JSONObject jsonObject = (JSONObject) object;
				

				
				String sql = "EXEC SP_WMA321_02_IUD "
				+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("INPUT_NO").toString().replace("'", "''")  	+ 	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("INPUT_TYPE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("INPUT_DATE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("SELECT_CUSTOMER").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("INPUT_EMP_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("INPUT_DEPT_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("REMARK").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("ANY_FLAG").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") 	+	"'"
				; 
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("INPUT_NO", rs.getString("INPUT_NO"));
				}
			}
			
			//입고상세정보 등록
			if (request.getParameter("TMA206VO") != null) {
				
				log.info( request.getParameter("TMA206VO"));
				
				String data = (String) request.getParameter("TMA206VO");	
				numIndex = 1;
				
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
						JSONObject jsonObject = (JSONObject) iterator.next();

						
						String INPUT_VC_FLAG = "0";
						if ((String)jsonObject.get("INPUT_VC_FLAG").toString().replace("'", "''") == "true"){
							INPUT_VC_FLAG = "1";
						}
						String MANUFACTURE_DATE = "";
						if(jsonObject.get("MANUFACTURE_DATE") != null ){
							MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("'", "''");
						}
						String EXPIRE_DATE = "";
						if(jsonObject.get("EXPIRE_DATE") != null){
							EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("'", "''");
						}
						String VIEW_LOT_NO = "";
						if(jsonObject.get("VIEW_LOT_NO") != null){
							EXPIRE_DATE = (String)jsonObject.get("VIEW_LOT_NO").toString().replace("'", "''");
						}
						
						String REMARK = "";
						if(jsonObject.get("REMARK") != null){
							REMARK = (String)jsonObject.get("REMARK").toString().replace("'", "''");
						}
//						log.info("**3333**");
//						log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_NO").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_DATE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_QTY").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_UPRICE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("USE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("PLANT_CODE").toString().replace("'", "''"));
//						
//						log.info((String)jsonObject.get("ORDER_NO").toString().replace("'", "''"));
//						
//						log.info(jsonObject.get("ORDER_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INSPECT_NO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INSPECT_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//						log.info("**4444**");
//						log.info((String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("FAKE_INPUT_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("WL_CODE").toString().replace("'", "''"));
//						log.info("**5555**");
//						log.info(jsonObject.get("INPUT_AMOUNT").toString().replace("'", "''"));
//						log.info(jsonObject.get("VALUE_ADDED_TAX").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_TOTAL_AMT").toString().replace("'", "''"));
//						log.info("**6666**");
//						log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("IUD").toString().replace("'", "''"));
//						log.info("**7777**");
						
						String sql = " EXEC SP_WMA321_03_IUD "
								
							+ "\r\n" + "'" +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  returnObject.get("INPUT_NO") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("INPUT_DATE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_QTY").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_UPRICE").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  INPUT_VC_FLAG + "'"
							+ "\r\n" + ",'" +  REMARK + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("USE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'0'" 	// CLOSING_FLAG
							+ "\r\n" + " ,0"	// SAVE_TIME_STOCK
							+ "\r\n" + ",''"	// T_ORDER_NO
							+ "\r\n" + ",''"	// T_ORDER_HISTNO
							+ "\r\n" + " ,0"	// T_ORDER_SEQNO
							+ "\r\n" + ",''"	// T_ITEM_CODE
							+ "\r\n" + ",''"	// @WONGA_CNFRM_YYMM
							+ "\r\n" + ",''"	// @DRAWING_NO
							+ "\r\n" + ",0"		// @NONOK_QTY
							+ "\r\n" + ",'" +  (String)jsonObject.get("PLANT_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonObject.get("ORDER_NO").toString().replace("'", "''") + "'"							
							+ "\r\n" + ",'" +  jsonObject.get("ORDER_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("INSPECT_NO").toString().replace("'", "''") + "'" 	// INSPECT_NO
							+ "\r\n" + "," + jsonObject.get("INSPECT_SEQNO").toString().replace(",", "") + "" 	// INSPECT_SEQNO
							+ "\r\n" + ",''" 	// FIRST_ARTICLE
							+ "\r\n" + "," + jsonObject.get("INPUT_UNIT_QTY").toString().replace(",", "") 	// INPUT_UNIT_QTY
							+ "\r\n" + ",'" + EXPIRE_DATE + "'"
							+ "\r\n" + ",'" + MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + VIEW_LOT_NO + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + jsonObject.get("FAKE_INPUT_SEQNO").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + (String)jsonObject.get("WL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_AMOUNT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("VALUE_ADDED_TAX").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_TOTAL_AMT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("MANUFACTORY_CUSTOMER_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("OLD_INPUT_QTY").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + numIndex + ""
							;	
						
						log.info(sql); 
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
						
						numIndex++;
					}
				}		

			}
			
			//삭제
			if (request.getParameter("TMA206DELETE") != null) {
				
				numIndex = 1;
				
				String data = (String) request.getParameter("TMA206DELETE");	
				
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
						JSONObject jsonObject = (JSONObject) iterator.next();

						
						String INPUT_VC_FLAG = "0";
						if ((String)jsonObject.get("INPUT_VC_FLAG").toString().replace("'", "''") == "true"){
							INPUT_VC_FLAG = "1";
						}
						String MANUFACTURE_DATE = "";
						if(jsonObject.get("MANUFACTURE_DATE") != null ){
							MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("'", "''");
						}
						String EXPIRE_DATE = "";
						if(jsonObject.get("EXPIRE_DATE") != null){
							EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("'", "''");
						}
						String VIEW_LOT_NO = "";
						if(jsonObject.get("VIEW_LOT_NO") != null){
							EXPIRE_DATE = (String)jsonObject.get("VIEW_LOT_NO").toString().replace("'", "''");
						}
						
						String REMARK = "";
						if(jsonObject.get("REMARK") != null){
							REMARK = (String)jsonObject.get("REMARK").toString().replace("'", "''");
						}
//						log.info("---삭제 시작");
//						log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_NO").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INPUT_DATE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_QTY").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_UPRICE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("USE_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("PLANT_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("ORDER_NO").toString().replace("'", "''"));
//						log.info(jsonObject.get("ORDER_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("INSPECT_NO").toString().replace("'", "''"));
//						log.info(jsonObject.get("INSPECT_SEQNO").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_UNIT_QTY").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''"));
//						log.info(jsonObject.get("FAKE_INPUT_SEQNO").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("WL_CODE").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_AMOUNT").toString().replace("'", "''"));
//						log.info(jsonObject.get("VALUE_ADDED_TAX").toString().replace("'", "''"));
//						log.info(jsonObject.get("INPUT_TOTAL_AMT").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("IUD").toString().replace("'", "''"));
//						log.info((String)jsonObject.get("MANUFACTORY_CUSTOMER_CODE").toString().replace("'", "''"));
//						log.info("---삭제 끝");
						
						String sql = " EXEC SP_WMA321_03_IUD "
								
							+ "\r\n" + "'" +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonObject.get("INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("INPUT_DATE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_QTY").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_UPRICE").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  INPUT_VC_FLAG + "'"
							+ "\r\n" + ",'" +  REMARK + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("USE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'0'" 	// CLOSING_FLAG
							+ "\r\n" + " ,0"	// SAVE_TIME_STOCK
							+ "\r\n" + ",''"		// T_ORDER_NO
							+ "\r\n" + ",''"		// T_ORDER_HISTNO
							+ "\r\n" + " ,0"	// T_ORDER_SEQNO
							+ "\r\n" + ",''"		// T_ITEM_CODE
							+ "\r\n" + ",''"		// @WONGA_CNFRM_YYMM
							+ "\r\n" + ",''"		// @DRAWING_NO
							+ "\r\n" + ",0"		// @NONOK_QTY
							+ "\r\n" + ",'" +  (String)jsonObject.get("PLANT_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonObject.get("ORDER_NO").toString().replace("'", "''") + "'"							
							+ "\r\n" + ",'" +  jsonObject.get("ORDER_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("INSPECT_NO").toString().replace("'", "''") + "'" 	// INSPECT_NO
							+ "\r\n" + "," + jsonObject.get("INSPECT_SEQNO").toString().replace(",", "") + "" 	// INSPECT_SEQNO
							+ "\r\n" + ",''" 	// FIRST_ARTICLE
							+ "\r\n" + "," + jsonObject.get("INPUT_UNIT_QTY").toString().replace(",", "") 	// INPUT_UNIT_QTY
							+ "\r\n" + ",'" + EXPIRE_DATE + "'"
							+ "\r\n" + ",'" + MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + VIEW_LOT_NO + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + jsonObject.get("FAKE_INPUT_SEQNO").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + (String)jsonObject.get("WL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_AMOUNT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("VALUE_ADDED_TAX").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonObject.get("INPUT_TOTAL_AMT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonObject.get("MANUFACTORY_CUSTOMER_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + numIndex + ""
							;	
						
						log.info(sql); 
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
						
						//SQL RAISERROR 메세지 출력.
						SQLWarning warning = stmt.getWarnings();
						while (warning != null) {
						    System.out.println("SQL Warning: " + warning.getMessage());
						    warning = warning.getNextWarning();
						}
						stmt.clearWarnings();
						
						numIndex++;
					}
				}		

			}
			
			conn.commit(); 
			
		} 
		catch (SQLException e) {
			
			/*여기에 오류처리내용 코딩*/			
		    strSuccess = "false";
		    strMsg = e.getMessage();   // ⭐ RAISERROR 메시지
		    
			try {
				if(conn != null) {
					conn.rollback();
				}
			}catch(Exception exConn){
				exConn.printStackTrace();
			}
			
		    System.err.println("에러 메시지: " + e.getMessage());
		    System.err.println("에러 코드: " + e.getErrorCode());
		    System.err.println("SQL 상태: " + e.getSQLState());

		}
		catch (Exception e) {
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


