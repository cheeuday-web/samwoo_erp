/***************************************************************************
 * 프로그램명 : 생산관리>생산지시관리>생산지시등록 
 * 파  일  명 : jvWPR302_01_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 생산지시등록하는 SP 실행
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

@WebServlet("/com/PR/WPR300/jvWPR302_01_IUD")
public class jvWPR302_01_IUD extends HttpServlet {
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
					
					String WORKDT_DATE = "";
					if (jsonobj.get("WORKDT_DATE") != null) {
						WORKDT_DATE = (String)jsonobj.get("WORKDT_DATE").toString().replace("'", "''");
					}
					
					String PROD_PLAN_DATE = "";
					if (jsonobj.get("PROD_PLAN_DATE") != null) {
						PROD_PLAN_DATE = (String)jsonobj.get("PROD_PLAN_DATE").toString().replace("'", "''");
					}
					
					String DELIVERY_DATE = "";
					if (jsonobj.get("DELIVERY_DATE") != null) {
						DELIVERY_DATE = (String)jsonobj.get("DELIVERY_DATE").toString().replace("'", "''");
					}
					
					String MIX_WORKDT_FLAG = "0";
					if (jsonobj.get("MIX_WORKDT_FLAG") != null) {
						MIX_WORKDT_FLAG = (String)jsonobj.get("MIX_WORKDT_FLAG").toString().replace("'", "''");
					}
					
					String MIX_WORKDT_NO = "";
					if (jsonobj.get("MIX_WORKDT_NO") != null) {
						MIX_WORKDT_NO = (String)jsonobj.get("MIX_WORKDT_NO").toString().replace("'", "''");
					}
					
					String ORDER_FACTORY_CODE = "";
					if (jsonobj.get("ORDER_FACTORY_CODE") != null) {
						ORDER_FACTORY_CODE = (String)jsonobj.get("ORDER_FACTORY_CODE").toString().replace("'", "''");
					}
					
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					
					String ORDER_HISTNO = "0";
					if (jsonobj.get("ORDER_HISTNO") != null) {
						ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String ORDER_SEQNO = "0";
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String ORDER_QTY = "0";
					if (jsonobj.get("ORDER_QTY") != null) {
						ORDER_QTY = (String)jsonobj.get("ORDER_QTY").toString().replace("'", "''");
					}
					
					String SHIP_GBN = "";
					if (jsonobj.get("SHIP_GBN") != null) {
						SHIP_GBN = (String)jsonobj.get("SHIP_GBN").toString().replace("'", "''");
					}

					String MIX_QTY_KG_SUM = "0";
					if (jsonobj.get("MIX_QTY_KG_SUM") != null) {
						MIX_QTY_KG_SUM = (String)jsonobj.get("MIX_QTY_KG_SUM").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR302_01_IUD " 
							+ "'"  + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("WORKDT_NO").toString().replace("'", "''")	+	"'"	
							+ ",'"  + WORKDT_DATE	+	"'"
							+ ",'"  + PROD_PLAN_DATE	+	"'"
	  						+ ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'"
							+ ",'" + DELIVERY_DATE + "'"
							+ ",'" + (String)jsonobj.get("PROD_DEPT_CODE").toString().replace("'", "''") + "'"
	  						+ ","  + jsonobj.get("PRODPLAN_QTY") + ""
	  						+ ","  + jsonobj.get("MIX_QTY_KG") + ""
	  						+ ","  + jsonobj.get("GOAL_PROD_RATIO") + ""
							+ ",'" + (String)jsonobj.get("PROD_MEMO").toString().replace("'", "''") + "'"
							+ ","  + jsonobj.get("MIX_QTY_STDUNIT") + ""
							+ ","  + jsonobj.get("MIX_BATCH_CNT") + ""
							+ ","  + jsonobj.get("PRODQTY_BOXCAN") + ""
							+ ","  + jsonobj.get("EXPECT_PROD_QTY_BOX") + ""
							+ ","  + jsonobj.get("EXPECT_PROD_QTY_EA") + ""
							+ ",'" + (String)jsonobj.get("MIX_EQUIP_CD").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("PACKING_EQUIP_CD").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("BOXING_TYPE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("PACKING_PAPER_KIND").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("MASH_NET").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("CAP").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("CONTAINER").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("ORDER_MEMO").toString().replace("'", "''") + "'"
							+ ",'" + MIX_WORKDT_FLAG + "'"
							+ ",'" + MIX_WORKDT_NO + "'"
							+ ",'" + ORDER_FACTORY_CODE + "'"
							+ ",'" + ORDER_NO + "'"
							+ ","  + ORDER_HISTNO + ""
							+ ","  + ORDER_SEQNO + ""
							+ ","  + ORDER_QTY + ""
							+ ",'" + SHIP_GBN + "'"
							+ ","  + MIX_QTY_KG_SUM + ""
	  		  		  		+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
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
