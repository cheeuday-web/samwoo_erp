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

@WebServlet("/com/MA/WMA300/jvWMA301_01_IUD")
public class jvWMA301_01_IUD extends HttpServlet {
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
					sc.getInitParameter("username"), // DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password")); // DBMS �궗�슜�옄 �븫�샇

			request.setCharacterEncoding("UTF-8"); // UTF-8 濡� �씤肄붾뵫�빐�꽌 媛��졇�삩�떎.
			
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
					
//					System.out.println("0.시작");
//					System.out.println((String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("DEPT_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IRU").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
					
					String FAKE_INPUT_DATE = (String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''");
					String OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					String DEPT_CODE = (String)jsonobj.get("DEPT_CODE").toString().replace("'", "''");
					String IRU = (String)jsonobj.get("IRU").toString().replace("'", "''");
					String FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					
					
//					System.out.println((String)jsonobj.get("SCM_CONFIRM_FLAG").toString().replace("'", "''"));
//					System.out.println("1.===============================================================================");
//					System.out.println(FAKE_INPUT_DATE);
//					System.out.println("2.===============================================================================");
//					System.out.println(FACTORY_CODE);
//					System.out.println("3.===============================================================================");
//					System.out.println((String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''"));
//					System.out.println("4.===============================================================================");
//					System.out.println((String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''"));
//					System.out.println("5.===============================================================================");
//					System.out.println((String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''"));
//					System.out.println("6.===============================================================================");
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println("7.===============================================================================");
//					System.out.println((String)jsonobj.get("DEPT_CODE").toString().replace("'", "''"));
//					System.out.println("8.===============================================================================");
//					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println("9.===============================================================================");
//					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
//					System.out.println("10.===============================================================================");
//					System.out.println(jsonobj.get("T_ORDER_NO").toString().replace("'", "''"));
//					System.out.println("11.===============================================================================");
//					System.out.println((String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''"));
//					System.out.println("12.===============================================================================");
//					System.out.println(jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''"));
//					System.out.println("13.===============================================================================");
//					System.out.println((String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''"));
//					System.out.println("14.===============================================================================");
//					System.out.println((String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''"));
//					System.out.println("15.===============================================================================");
//					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println("16.===============================================================================");
//					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
//					System.out.println("17.===============================================================================");
//					System.out.println((String)jsonobj.get("PLANT_CODE").toString().replace("'", "''"));
//					System.out.println("18.===============================================================================");
//					System.out.println((String)jsonobj.get("FAKE_INPUT_UPRICE").toString().replace("'", "''"));
//					System.out.println("19.===============================================================================");
//					System.out.println((String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''"));
//					System.out.println("20.===============================================================================");
//					System.out.println((String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''"));
//					System.out.println("21.===============================================================================");
//					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//					System.out.println("22.===============================================================================");
//					System.out.println((String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''"));
//					System.out.println("23.===============================================================================");
//					System.out.println((String)jsonobj.get("WL_CODE").toString().replace("'", "''"));
//					System.out.println("24.===============================================================================");
//					System.out.println("1.끝");

					
					query = " EXEC SP_WMA301_01_IUD "
							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  FAKE_INPUT_DATE + "'"
							+ "\r\n" + ",'" +  OPMAN_CODE + "'"
							+ "\r\n" + ",'" +  OPMAN_CODE + "'"
							+ "\r\n" + ",'" +  DEPT_CODE + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" + (String)jsonobj.get("FAKE_INPUT_QTY").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''") + "'" 
							+ "\r\n" + " ," + jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("ORDER_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + " ," + jsonobj.get("ORDER_SEQNO").toString().replace(",", "") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("USE_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" + (String)jsonobj.get("FAKE_UNIT_QTY").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" + (String)jsonobj.get("FAKE_INPUT_UPRICE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" + (String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("WL_CODE").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("LOT_FLAG").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("SCM_CONFIRM_FLAG").toString().replace("'", "''").replace("-", "") + "'"
							+ "\r\n" + ",'" +  IRU + "'";
					
//							+ "\r\n" + ",'" +  (String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("EMP_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("DEPT_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IRU").toString().replace("'", "''") + "'" ;
					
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
