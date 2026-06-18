/***************************************************************************
 * 프로그램명 : 생산관리 > 생산지시관리 > 생산계획등록
 * 파  일  명 : jvWPR302_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.09.18
 * 수정이력 
 *    1. 2019.09.18
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산계획등록 저장하는 SP 실행
 ***************************************************************************/
package com.PR.WPR300;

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

@WebServlet("/com/PR/WPR300/jvWPR302_02_IUD")
public class jvWPR302_02_IUD extends HttpServlet {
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
					
					String PRODPLAN_DATE = "";
					if (jsonobj.get("PRODPLAN_DATE") != null) {
						PRODPLAN_DATE = (String)jsonobj.get("PRODPLAN_DATE").toString().replace("'", "''");
					}
					
					String PRODPLAN_SEQ = "";
					if (jsonobj.get("PRODPLAN_SEQ") != null) {
						PRODPLAN_SEQ = (String)jsonobj.get("PRODPLAN_SEQ").toString().replace("'", "''");
					}
					
					String WORK_CODE = "";
					if (jsonobj.get("WORK_CODE") != null) {
						WORK_CODE = (String)jsonobj.get("WORK_CODE").toString().replace("'", "''");
					}
					
					String START_WORK_DATE = "";
					if (jsonobj.get("START_WORK_DATE") != null) {
						START_WORK_DATE = (String)jsonobj.get("START_WORK_DATE").toString().replace("'", "''");
					}
					
					String END_WORK_DATE = "";
					if (jsonobj.get("END_WORK_DATE") != null) {
						END_WORK_DATE = (String)jsonobj.get("END_WORK_DATE").toString().replace("'", "''");
					}
					
					String PROD_QTY = "";
					if (jsonobj.get("PROD_QTY") != null) {
						PROD_QTY = (String)jsonobj.get("PROD_QTY").toString().replace("'", "''");
					}
					
					String WORK_QTY = "";
					if (jsonobj.get("WORK_QTY") != null) {
						WORK_QTY = (String)jsonobj.get("WORK_QTY").toString().replace("'", "''");
					}
					
					String ORDER_UNIT_QTY = "";
					if (jsonobj.get("ORDER_UNIT_QTY") != null) {
						ORDER_UNIT_QTY = (String)jsonobj.get("ORDER_UNIT_QTY").toString().replace("'", "''");
					}
					
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					}
					
					String EQUIP_SYS_CD = "";
					if (jsonobj.get("EQUIP_SYS_CD") != null) {
						EQUIP_SYS_CD = (String)jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''");
					}
					
					String PROD_DESC = "";
					if (jsonobj.get("PROD_DESC") != null) {
						PROD_DESC = (String)jsonobj.get("PROD_DESC").toString().replace("'", "''");
					}
					
					String MAT_OUT_DATE = "";
					if (jsonobj.get("MAT_OUT_DATE") != null) {
						MAT_OUT_DATE = (String)jsonobj.get("MAT_OUT_DATE").toString().replace("'", "''");
					}
					
					String MAT_OUT_DESC = "";
					if (jsonobj.get("MAT_OUT_DESC") != null) {
						MAT_OUT_DESC = (String)jsonobj.get("MAT_OUT_DESC").toString().replace("'", "''");
					}
					
					String OUTORDER_FLAG = "";
					if (jsonobj.get("OUTORDER_FLAG") != null) {
						OUTORDER_FLAG = ((Boolean.valueOf((boolean) jsonobj.get("OUTORDER_FLAG"))) ? "1" : "0");
					}
					
					String OUTORDER_CUST = "";
					if (jsonobj.get("OUTORDER_CUST") != null) {
						OUTORDER_CUST = (String)jsonobj.get("OUTORDER_CUST").toString().replace("'", "''");
					}
										
					String MAT_OUT_REAL_DATE = "";
					if (jsonobj.get("MAT_OUT_REAL_DATE") != null) {
						MAT_OUT_REAL_DATE = (String)jsonobj.get("MAT_OUT_REAL_DATE").toString().replace("'", "''");
					}
					
					String LAST_FLAG = "";
					if (jsonobj.get("LAST_FLAG") != null) {
						LAST_FLAG = ((Boolean.valueOf((boolean) jsonobj.get("LAST_FLAG"))) ? "1" : "0");
					}
					
					String PROD_ITEM_CODE = "";
					if (jsonobj.get("PROD_ITEM_CODE") != null) {
						PROD_ITEM_CODE = (String)jsonobj.get("PROD_ITEM_CODE").toString().replace("'", "''");
					}
					
					String EMPLOYEE_NO = "";
					if (jsonobj.get("EMPLOYEE_NO") != null) {
						EMPLOYEE_NO = (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''");
					}
					
					String VIEW_SEQ = "0";
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String)jsonobj.get("VIEW_SEQ").toString().replace("'", "''");
					}
					
					String WORK_SEQ = "0";
					if (jsonobj.get("WORK_SEQ") != null) {
						WORK_SEQ = (String)jsonobj.get("WORK_SEQ").toString().replace("'", "''");
					}
					
					String WORK_CNT = "0";
					if (jsonobj.get("WORK_CNT") != null) {
						WORK_CNT = (String)jsonobj.get("WORK_CNT").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR302_02_IUD " 
							+ "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ORDER_NO").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''")	+	"'"
							+ ",'" + PRODPLAN_DATE	+	"'"
							+ ",'" + PRODPLAN_SEQ	+	"'"
							+ ",'" + 	WORK_CODE				+ "'"
							+ ",'" + 	START_WORK_DATE				+ "'"
							+ ",'" + 	PROD_QTY				+ "'"
							+ ",'" + 	WORK_QTY				+ "'"
							+ ",'" + 	ORDER_UNIT_QTY			+ "'"
							+ ",'" + 	EQUIP_SYS_CD			+ "'"
							+ ",'" + 	ITEM_CODE				+ "'"
							+ ",'" + VIEW_SEQ	+	"'"
							+ ",'" + WORK_SEQ	+	"'"
							+ ",'" + WORK_CNT	+	"'"
							+ ",'" + 	PROD_DESC				+ "'"
							+ ",'" + 	MAT_OUT_DATE			+ "'"
							+ ",'" + 	MAT_OUT_DESC			+ "'"
							+ ",'" + 	OUTORDER_FLAG			+ "'"
							+ ",'" + 	OUTORDER_CUST			+ "'"
							+ ",'" + 	MAT_OUT_REAL_DATE		+ "'"
							+ ",'" + 	END_WORK_DATE			+ "'"
							+ ",'" + 	LAST_FLAG				+ "'"
							+ ",'" + EMPLOYEE_NO + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'"
			  				+ ",'" + PROD_ITEM_CODE	+	"'"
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
