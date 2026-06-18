/***************************************************************************
 * 프로그램명 : 기준정보>작업표준서관리>품목별 작업표준서 등록 
 * 파  일  명 : jvWCO501_04_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.31
 * 수정이력 
 *    1. 2018.10.31
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 배합비를 저장하는 SP 실행
 ***************************************************************************/
package com.MA.WMA360;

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
@WebServlet("/com/MA/WMA360/jvWMA363_IUD")
public class jvWMA363_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			//매입마감메인
			if (request.getParameter("TMA601VO") != null) {
				
				String data = (String) request.getParameter("TMA601VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("INPUT_VC_NO").toString().replace("'", "''") );
				log.info((String)jsonObject.get("ACCOUNT_DATE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("EXPDT_DATE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("ACNT_DEPT_FLAG").toString().replace("'", "''") );
				log.info((String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("DEPT_CODE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") );
				log.info((String)jsonObject.get("IRU").toString().replace("'", "''") );
				
				String sql = "EXEC SP_WMA363_MAIN_IUD "
				+ "\r\n" + " @FACTORY_CODE = '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@INPUT_VC_NO = '" + (String)jsonObject.get("INPUT_VC_NO").toString().replace("'", "''")  	+ 	"'"
				+ "\r\n" + ",@ACCOUNT_DATE = '" + (String)jsonObject.get("ACCOUNT_DATE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@EXPDT_DATE = '" + (String)jsonObject.get("EXPDT_DATE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@ACNT_DEPT_FLAG = '" + (String)jsonObject.get("ACNT_DEPT_FLAG").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@CUSTOMER_CODE = '" + (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@DEPT_CODE = '" + (String)jsonObject.get("DEPT_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@OPMAN_CODE = '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",@IRU = '" + (String)jsonObject.get("IRU").toString().replace("'", "''") 	+	"'"
				; 
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("INPUT_VC_NO", rs.getString("INPUT_VC_NO"));
				}
			}
			
			//매입마감상세 등록
			if (request.getParameter("TMA602VO") != null) {
				
				String data = (String) request.getParameter("TMA602VO");	
				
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
						
						log.info("***************TMA602 상세***************" );
						log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") );
						log.info(returnObject.get("INPUT_VC_NO"));
						log.info((String)jsonObject.get("INPUT_NO").toString().replace("'", "''") );
						log.info(jsonObject.get("INPUT_SEQNO"));
						log.info((String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") );
						log.info(jsonObject.get("INPUT_UPRICE"));
						log.info(jsonObject.get("SETTLE_QTY"));
						log.info(jsonObject.get("SETTLE_UNIT_QTY"));
						log.info(jsonObject.get("VAT_PRICE"));
						log.info((String)jsonObject.get("USE_CODE").toString().replace("'", "''") );
						log.info(jsonObject.get("SETTLE_VAT_PRICE"));
						log.info((String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") );
						log.info((String)jsonObject.get("BIGO").toString().replace("'", "''") );
						log.info((String)jsonObject.get("DRAWING_NO").toString().replace("'", "''") );
						log.info((String)jsonObject.get("ORDER_NO").toString().replace("'", "''") );
						log.info((String)jsonObject.get("DRAWING_NO").toString().replace("'", "''") );
						log.info(jsonObject.get("ORDER_SEQNO"));
						log.info((String)jsonObject.get("INPUT_GBN").toString().replace("'", "''") );
						log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") );
						log.info("***************TMA602 끝***************" );

//						log.info("settle_unit_qty : " + jsonObject.get("INPUT_QTY"));
//						log.info("***************1001***************" );
//						log.info("input_qty : " +  jsonObject.get("SETTLE_UNIT_QTY"));
//						log.info("***************1002***************" );
//						log.info("sum_qty : " +  jsonObject.get("SUM_QTY"));

//						double input_qty =(double) jsonObject.get("INPUT_QTY");
//						double  settle_unit_qty =(double ) jsonObject.get("SETTLE_UNIT_QTY");
//						double sum_qty = (double) jsonObject.get("SUM_QTY");
						
						double input_qty = 0 ;
						double settle_unit_qty =0;
						double sum_qty =0;
						log.info("*UNIT :" + jsonObject.get("UNIT") );
						if ("002".equals(jsonObject.get("UNIT"))) {
							log.info("***************10051***************" );
							input_qty =((Number) jsonObject.get("INPUT_UNIT_QTY")).doubleValue();
							settle_unit_qty =((Number) jsonObject.get("SETTLE_UNIT_QTY")).doubleValue();
							sum_qty =((Number) jsonObject.get("SUM_QTY")).doubleValue();							
						}else {
							log.info("***************10052***************" );
							input_qty =((Number) jsonObject.get("INPUT_QTY")).doubleValue();
							settle_unit_qty =((Number) jsonObject.get("SETTLE_QTY")).doubleValue();
							sum_qty =((Number) jsonObject.get("SUM_QTY")).doubleValue();
						}

						log.info("***************1006***************" );
						log.info("*settle_unit_qty " + settle_unit_qty);
						log.info("***************1007***************" );
						log.info("*input_qty " + input_qty);
						log.info("***************1008***************" );
						log.info("*sum_qty  " + sum_qty);
						log.info("***************1009***************" );
						
						String closing_flag ="";
						if( settle_unit_qty + sum_qty >= input_qty) {
							closing_flag = "1";
						}else {
							closing_flag = "0";
						}
						log.info("*closing_flag  " + closing_flag);
						String sql = " EXEC SP_WMA363_DETAIL_IUD "

							+ "\r\n" + "  @FACTORY_CODE	   = '" +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_VC_NO      = '"  +  returnObject.get("INPUT_VC_NO")+ "'" 
						    + "\r\n" + ", @INPUT_VC_SEQNO   = "  + jsonObject.get("INPUT_VC_SEQNO") 
						    + "\r\n" + ", @INPUT_NO         = '"  +  (String)jsonObject.get("INPUT_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_SEQNO      = "  +  (String)jsonObject.get("INPUT_SEQNO").toString().replace("'", "''")
						    + "\r\n" + ", @MATERIAL_CODE    = '"  +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_UPRICE     = "  +  jsonObject.get("INPUT_UPRICE")
						    + "\r\n" + ", @SETTLE_QTY       = "  +  jsonObject.get("SETTLE_QTY")
						    + "\r\n" + ", @SETTLE_UNIT_QTY  = "  +  jsonObject.get("SETTLE_UNIT_QTY")
						    + "\r\n" + ", @SETTLE_PRICE     = "  +  jsonObject.get("SETTLE_PRICE")
						    + "\r\n" + ", @OUTPUT_QTY       = 0"
						    + "\r\n" + ", @CLOSING_FLAG     = '" + closing_flag + "'" 
						    + "\r\n" + ", @OUTPUT_FLAG      = '0'" 
						    + "\r\n" + ", @USE_CODE         = '"  +  (String)jsonObject.get("USE_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @SETTLE_VAT_PRICE ="   +  jsonObject.get("VAT_PRICE")
						    + "\r\n" + ", @WAREHOUSE_CODE   = '"  +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @BIGO             = '"  +  (String)jsonObject.get("BIGO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @DRAWING_NO       = '"  +  (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @ORDER_NO         = '"  +  (String)jsonObject.get("ORDER_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @ORDER_SEQNO      = "  +  jsonObject.get("ORDER_SEQNO")
						    + "\r\n" + ", @INPUT_GBN        = '"  +  (String)jsonObject.get("INPUT_GBN").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @OPMAN_CODE		   = '" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @IRU				   = 'IU'" 
	
							;	
						
						log.info(sql); 
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}		

			}
			
			//매입마감상세 삭제
			if (request.getParameter("TAM602DEL") != null) {
				
				log.info( request.getParameter("TAM602DEL"));
				
				String data = (String) request.getParameter("TAM602DEL");	
				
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

						String sql = " EXEC SP_WMA363_DETAIL_IUD "

							+ "\r\n" + "  @FACTORY_CODE	   = '" +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_VC_NO      = '"  +  (String)jsonObject.get("INPUT_VC_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_VC_SEQNO   = " + jsonObject.get("INPUT_VC_SEQNO")  
						    + "\r\n" + ", @INPUT_NO         = '"  +  (String)jsonObject.get("INPUT_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_SEQNO      = "  +  (String)jsonObject.get("INPUT_SEQNO").toString().replace("'", "''")
						    + "\r\n" + ", @MATERIAL_CODE    = '"  +  (String)jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @INPUT_UPRICE     = "  +  jsonObject.get("INPUT_UPRICE")
						    + "\r\n" + ", @SETTLE_QTY       = "  +  jsonObject.get("SETTLE_QTY")
						    + "\r\n" + ", @SETTLE_UNIT_QTY  = "  +  jsonObject.get("SETTLE_UNIT_QTY")
						    + "\r\n" + ", @SETTLE_PRICE     = "  +  jsonObject.get("SETTLE_PRICE")
						    + "\r\n" + ", @OUTPUT_QTY       = 0"
						    + "\r\n" + ", @CLOSING_FLAG     = '0'" 
						    + "\r\n" + ", @OUTPUT_FLAG      = '0'" 
						    + "\r\n" + ", @USE_CODE         = '"  +  (String)jsonObject.get("USE_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @SETTLE_VAT_PRICE ="   +  jsonObject.get("VAT_PRICE")
						    + "\r\n" + ", @WAREHOUSE_CODE   = '"  +  (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @BIGO             = '"  +  (String)jsonObject.get("BIGO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @DRAWING_NO       = '"  +  (String)jsonObject.get("DRAWING_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @ORDER_NO         = '"  +  (String)jsonObject.get("ORDER_NO").toString().replace("'", "''") + "'" 
						    + "\r\n" + ", @ORDER_SEQNO      = "  +  jsonObject.get("ORDER_SEQNO")
						    + "\r\n" + ", @INPUT_GBN        = '"  +  (String)jsonObject.get("INPUT_GBN").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @OPMAN_CODE		   = '" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @IRU				   = 'D'" 
						;
						log.info(sql); 
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}		

			}
			
			conn.commit(); 
			
		} catch (Exception e) {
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
