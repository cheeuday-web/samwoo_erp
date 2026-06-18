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
package com.MA.WMA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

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

@WebServlet("/com/MA/WMA300/jvWMA321_01_IUD")
public class jvWMA321_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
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
					
					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_DEPT_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_EMP_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_SEQNO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ANY_FLAG").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_DATE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ORDER_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''"));
					
					String OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString();
					String INPUT_DEPT_CODE = (String) jsonobj.get("INPUT_DEPT_CODE").toString();
					String INPUT_EMP_CODE = (String) jsonobj.get("INPUT_EMP_CODE").toString();
					String INPUT_SEQ = (String) jsonobj.get("INPUT_SEQNO").toString();
					String INPUT_TYPE = "0";
					String ANY_FLAG = (String)jsonobj.get("ANY_FLAG").toString();
					String IRU = (String) jsonobj.get("IRU").toString();
					String SAVE_TIME_STOCK_QTY = "0";
					String INPUT_DATE = (String)jsonobj.get("INPUT_DATE").toString();
					String ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					String ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					
					String MANUFACTURE_DATE = "";
					if(jsonobj.get("MANUFACTURE_DATE") != null ){
						MANUFACTURE_DATE = (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''");
					}
					String EXPIRE_DATE = "";
					if(jsonobj.get("EXPIRE_DATE") != null){
						EXPIRE_DATE = (String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''");
					}
					String INPUT_VC_FLAG = "0";
					if ((String)jsonobj.get("INPUT_VC_FLAG").toString().replace("'", "''") == "true"){
						INPUT_VC_FLAG = "1";
					}      
					
					System.out.println("=======WMA321_01_IUD Start=======");
					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_NO").toString().replace("'", "''"));
					System.out.println(INPUT_SEQ);
					System.out.println(INPUT_TYPE);
					System.out.println(INPUT_DATE);
					System.out.println((String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''"));
					System.out.println(INPUT_EMP_CODE);
					System.out.println(INPUT_DEPT_CODE);
					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
					System.out.println(ANY_FLAG);
					System.out.println("======= 10 line=======");
					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_QTY").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_UPRICE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
					System.out.println(INPUT_VC_FLAG);
					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
					System.out.println(SAVE_TIME_STOCK_QTY);
					System.out.println(ORDER_NO);
					System.out.println(ORDER_SEQNO);
					System.out.println("======= 20 line=======");
					System.out.println((String)jsonobj.get("INSPECT_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INSPECT_SEQNO").toString().replace("'", "''"));
					System.out.println(EXPIRE_DATE);
					System.out.println(MANUFACTURE_DATE);
					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("FAKE_INPUT_SEQNO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("WL_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_AMOUNT").toString().replace("'", "''"));
					System.out.println("======= 30 line=======");
					System.out.println((String)jsonobj.get("VALUE_ADDED_TAX").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("INPUT_TOTAL_AMT").toString().replace("'", "''"));
					System.out.println(OPMAN_CODE);
					System.out.println(IRU);
					System.out.println("=======WMA321_01_IUD End=======");
					
					query = " EXEC SP_WMA321_01_IUD "
							
							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + " ," + INPUT_SEQ + ""
							+ "\r\n" + ",'" +  INPUT_TYPE + "'"	
							+ "\r\n" + ",'" +  INPUT_DATE + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  INPUT_EMP_CODE + "'"
							+ "\r\n" + ",'" +  INPUT_DEPT_CODE + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  ANY_FLAG + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + " ," + jsonobj.get("INPUT_QTY").toString().replace(",", "") + ""
							+ "\r\n" + " ," + jsonobj.get("INPUT_UPRICE").toString().replace(",", "") + ""
							+ "\r\n" + ",'" +  (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  INPUT_VC_FLAG + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("USE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'0'" 	//CLOSING_FLAG
							+ "\r\n" + " ," + SAVE_TIME_STOCK_QTY + ""
							+ "\r\n" + ",''"
							+ "\r\n" + ",''"
							+ "\r\n" + " ,0"
							+ "\r\n" + ",''"	
							+ "\r\n" + ",''"
							+ "\r\n" + ",''"
							+ "\r\n" + ",''"
							+ "\r\n" + ",''" 	//PLANT_CODE
							+ "\r\n" + ",'" + ORDER_NO + "'"
							+ "\r\n" + "," + ORDER_SEQNO + ""
							+ "\r\n" + ",'" + (String)jsonobj.get("INSPECT_NO").toString().replace("'", "''") + "'" 	// INSPECT_NO
							+ "\r\n" + "," + jsonobj.get("INSPECT_SEQNO").toString().replace(",", "") + "" 	// INSPECT_SEQNO
							+ "\r\n" + ",''" 	// FIRST_ARTICLE
							+ "\r\n" + ",'0'" 	// INPUT_UNIT_QTY
							+ "\r\n" + ",'" + EXPIRE_DATE + "'"
							+ "\r\n" + ",'" + MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + jsonobj.get("FAKE_INPUT_SEQNO").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + (String)jsonobj.get("WL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + jsonobj.get("INPUT_AMOUNT").toString().replace(",", "") + ""
							+ "\r\n" + "," + jsonobj.get("VALUE_ADDED_TAX").toString().replace(",", "") + ""
							+ "\r\n" + "," + jsonobj.get("INPUT_TOTAL_AMT").toString().replace(",", "") + ""

							+ "\r\n" + ",'" +  OPMAN_CODE + "'"
							+ "\r\n" + ",'" +  IRU + "'"
							
							
							;	
					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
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
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
