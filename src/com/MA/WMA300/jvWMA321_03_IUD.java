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
@WebServlet("/com/MA/WMA300/jvWMA321_03_IUD")
public class jvWMA321_03_IUD extends HttpServlet {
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
							

//					System.out.println("=======================start=======================");
//					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INPUT_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INPUT_SEQNO").toString().replace("'", "''"));
//					System.out.println("=======================11=======================");
//					System.out.println((String)jsonobj.get("INPUT_DATE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println("=======================5=======================");
//					System.out.println((String)jsonobj.get("INPUT_QTY").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INPUT_UPRICE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("PLANT_CODE").toString().replace("'", "''"));
//					System.out.println("=======================10=======================");
//					System.out.println((String)jsonobj.get("ORDER_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INSPECT_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INSPECT_SEQNO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//					System.out.println("=======================15=======================");
//					System.out.println((String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("FAKE_INPUT_SEQNO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INPUT_AMOUNT").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("VALUE_ADDED_TAX").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("INPUT_TOTAL_AMT").toString().replace("'", "''"));
//					System.out.println("=======================20=======================");
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IUD").toString().replace("'", "''"));
//					System.out.println("=======================end=======================");

					String INPUT_VC_FLAG = "0";
					if ((String)jsonobj.get("INPUT_VC_FLAG").toString().replace("'", "''") == "true"){
						INPUT_VC_FLAG = "1";
					}
					String MANUFACTURE_DATE = "";
					if(jsonobj.get("MANUFACTURE_DATE") != null ){
						MANUFACTURE_DATE = (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''");
					}
					String EXPIRE_DATE = "";
					if(jsonobj.get("EXPIRE_DATE") != null){
						EXPIRE_DATE = (String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''");
					}
					String VIEW_LOT_NO = "";
					if(jsonobj.get("VIEW_LOT_NO") != null){
						EXPIRE_DATE = (String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''");
					}
					
					String REMARK = "";
					if(jsonobj.get("REMARK") != null){
						REMARK = (String)jsonobj.get("REMARK").toString().replace("'", "''");
					}
					
					System.out.println(EXPIRE_DATE);
					System.out.println(MANUFACTURE_DATE);
					System.out.println(VIEW_LOT_NO);
					
					System.out.println("=======================================");
					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_NO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_SEQNO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_DATE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_QTY").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_UPRICE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") );
					System.out.println("=======================================");
					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("PLANT_CODE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("ORDER_NO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INSPECT_NO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INSPECT_SEQNO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") );
					System.out.println("=======================================");
					System.out.println((String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("FAKE_INPUT_SEQNO").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("WL_CODE").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("INPUT_AMOUNT").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("VALUE_ADDED_TAX").toString().replace("'", "''") );
					System.out.println("=======================================");
					System.out.println((String)jsonobj.get("INPUT_TOTAL_AMT").toString().replace("'", "''") );
					System.out.println("222=======================================");
					System.out.println((String)jsonobj.get("IUD").toString().replace("'", "''") );
					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") );
					System.out.println("333=======================================");
					
					query = " EXEC SP_WMA321_03_IUD "
							
							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonobj.get("INPUT_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_DATE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonobj.get("INPUT_QTY").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  jsonobj.get("INPUT_UPRICE").toString().replace(",", "")  + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  INPUT_VC_FLAG + "'"
							+ "\r\n" + ",'" +  REMARK + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("USE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'0'" 	// CLOSING_FLAG
							+ "\r\n" + " ,0"	// SAVE_TIME_STOCK
							+ "\r\n" + ",''"	// T_ORDER_NO
							+ "\r\n" + ",''"	// T_ORDER_HISTNO
							+ "\r\n" + " ,0"	// T_ORDER_SEQNO
							+ "\r\n" + ",''"	// T_ITEM_CODE
							+ "\r\n" + ",''"	// @WONGA_CNFRM_YYMM
							+ "\r\n" + ",''"	// @DRAWING_NO
							+ "\r\n" + ",0"		// @NONOK_QTY
							+ "\r\n" + ",'" +  (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("ORDER_NO").toString().replace("'", "''") + "'"							
							+ "\r\n" + ",'" +  jsonobj.get("ORDER_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("INSPECT_NO").toString().replace("'", "''") + "'" 	// INSPECT_NO
							+ "\r\n" + "," + jsonobj.get("INSPECT_SEQNO").toString().replace(",", "") + "" 	// INSPECT_SEQNO
							+ "\r\n" + ",''" 	// FIRST_ARTICLE
							+ "\r\n" + ",'0'" 	// INPUT_UNIT_QTY
							+ "\r\n" + ",'" + EXPIRE_DATE + "'"
							+ "\r\n" + ",'" + MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + VIEW_LOT_NO + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + "," + jsonobj.get("FAKE_INPUT_SEQNO").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + (String)jsonobj.get("WL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonobj.get("INPUT_AMOUNT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonobj.get("VALUE_ADDED_TAX").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  jsonobj.get("INPUT_TOTAL_AMT").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''") + "'"							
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
