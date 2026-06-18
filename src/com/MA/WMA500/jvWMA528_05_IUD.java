/***************************************************************************
 * �봽濡쒓렇�옩紐� : 湲곗��젙蹂�>�옉�뾽�몴以��꽌愿�由�>�뭹紐⑸퀎 �옉�뾽�몴以��꽌 �벑濡� 
 * �뙆  �씪  紐� : jvWCO501_04_IUD.java
 * �옉  �꽦  �옄 : 源�湲고삎
 * �옉  �꽦  �씪 : 2018.10.31
 * �닔�젙�씠�젰 
 *    1. 2018.10.31
 *       - �닔�젙�옄   : 源�湲고삎
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : 諛고빀鍮꾨�� ���옣�븯�뒗 SP �떎�뻾
 ***************************************************************************/
package com.MA.WMA500;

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

@WebServlet("/com/MA/WMA500/jvWMA528_05_IUD")
public class jvWMA528_05_IUD extends HttpServlet {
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
					sc.getInitParameter("username"), // DBMS 
					sc.getInitParameter("password")); // DBMS 
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 
			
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
					
//					System.out.println( (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("OUTPUT_NO").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("OUTPUT_DATE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("OUTPUT_EMPCD").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("OUTPUT_DEPTCD").toString().replace("'", "''"));
//					System.out.println( jsonobj.get("OUTPUT_SEQNO").toString().replace(",", ""));
//					System.out.println( (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''"));
//					System.out.println("1.=============================");
//					System.out.println( (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println("2.=============================");
//					System.out.println( (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("LOT_INFO").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("REMARK").toString().replace("'", "''"));
//					System.out.println( (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''"));
//					System.out.println( jsonobj.get("T_ORDER_SEQNO").toString().replace(",", ""));
//					System.out.println( (String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
//					System.out.println( jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace(",", ""));
//					System.out.println( jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", ""));
//					System.out.println( jsonobj.get("MAT_SEQ").toString().replace(",", ""));
//					System.out.println( jsonobj.get("ORDER_QTY").toString().replace(",", ""));
//					System.out.println("3.=============================");
//					System.out.println( (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println("4.=============================");
//					System.out.println( (String)jsonobj.get("IUD").toString().replace("'", "''"));
//					System.out.println("5.=============================");
//					System.out.println("====qerasdfzxcv=========================");

					query = " EXEC SP_WMA528_01_IUD "
		                     + "\r\n" + "'"  + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_NO").toString().replace("'", "''") 		+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DATE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_EMPCD").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + "," + jsonobj.get("OUTPUT_SEQNO").toString().replace(",", "") 			+ "" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + "," + (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''") 	+ "" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") 		+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("REMARK").toString().replace("'", "''") 		+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ","  + jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") 			+ ""
		                     + "\r\n" + ",'" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''") 		+ "'"
		                     + "\r\n" + "," + jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace(",", "") 		+ ""
		                     + "\r\n" + ",'" + jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", "") 			+ "'"
		                     + "\r\n" + ","  + jsonobj.get("MAT_SEQ").toString().replace(",", "") 					+ ""
		                     + "\r\n" + ","  + jsonobj.get("ORDER_QTY").toString().replace(",", "") 				+ ""
		                     + "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'" 
		                     + "\r\n" + ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''") 			+ "'"
		                     
//							+ "\r\n" + ",'" +  (String)jsonobj.get("TCS152_REPAIR_NO").toString().replace("'", "''") 	+ "'"
//							+ "\r\n" + ",'" +  (String)jsonobj.get("TCS152_MAT_SEQ").toString().replace("'", "''")		+ "'"
//							+ "\r\n" + ",'" +  (String)jsonobj.get("TCS152_EMPLOYEE_NO").toString().replace("'", "''")		+ "'"
		                     ;
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			throw new ServletException(e);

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
