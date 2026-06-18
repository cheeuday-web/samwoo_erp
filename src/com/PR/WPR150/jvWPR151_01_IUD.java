/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록
 * 파  일  명 : jvWPR151_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설비등록 수정 SP
 ***************************************************************************/
package com.PR.WPR150;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR151_01_IUD")
public class jvWPR151_01_IUD extends HttpServlet {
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
					
					String EQUIP_SYS_CD = "";
					if (jsonobj.get("EQUIP_SYS_CD") != null) {
						EQUIP_SYS_CD = (String)jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''");
					}
					
					String EQUIP_SPEC = "";
					if (jsonobj.get("EQUIP_SPEC") != null) {
						EQUIP_SPEC = (String)jsonobj.get("EQUIP_SPEC").toString().replace("'", "''");
					}
					
					String PROD_QTY_H = "";
					if (jsonobj.get("PROD_QTY_H") != null) {
						PROD_QTY_H = (String)jsonobj.get("PROD_QTY_H").toString().replace("'", "''");
					}
					
					String WORKCENTER_CODE = "";
					if (jsonobj.get("WORKCENTER_CODE") != null) {
						WORKCENTER_CODE = (String)jsonobj.get("WORKCENTER_CODE").toString().replace("'", "''");
					}
					
					String PUR_DATE = "";
					if (jsonobj.get("PUR_DATE") != null) {
						PUR_DATE = (String)jsonobj.get("PUR_DATE").toString().replace("'", "''");
					}
					
					String PUR_AMOUNT = "";
					if (jsonobj.get("PUR_AMOUNT") != null) {
						PUR_AMOUNT = (String)jsonobj.get("PUR_AMOUNT").toString().replace("'", "''");
					}
					
					String PUR_CUST = "";
					if (jsonobj.get("PUR_CUST") != null) {
						PUR_CUST = (String)jsonobj.get("PUR_CUST").toString().replace("'", "''");
					}
					
					String MAK_CUST = "";
					if (jsonobj.get("MAK_CUST") != null) {
						MAK_CUST = (String)jsonobj.get("MAK_CUST").toString().replace("'", "''");
					}
					
					String STATUS_FLAG = "";
					if (jsonobj.get("STATUS_FLAG") != null) {
						STATUS_FLAG = (String)jsonobj.get("STATUS_FLAG").toString().replace("'", "''");
					}
					
					String USE_FLAG = "";
					if (jsonobj.get("USE_FLAG").equals(true)) {
						USE_FLAG = "1";
					} else {
						USE_FLAG = "0";
					}
										
					query = "EXEC SP_WPR151_01_IUD " 
							+ "'"  +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + EQUIP_SYS_CD + "'"
							+ ",'" + (String)jsonobj.get("EQUIP_CD").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("EQUIP_NM").toString().replace("'", "''") + "'"
							+ ",'" + EQUIP_SPEC + "'"
							+ ",'" + (String)jsonobj.get("EQUIP_KIND2").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("EQUIP_KIND").toString().replace("'", "''") + "'"
							+ ",'" + PROD_QTY_H + "'"
							+ ",'" + (String)jsonobj.get("MNG_DEPT").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("USE_DEPT").toString().replace("'", "''") + "'"
							+ ",'" + WORKCENTER_CODE + "'"
							+ ",'" + PUR_DATE + "'"
							+ ",'" + PUR_AMOUNT + "'"
							+ ",'" + PUR_CUST + "'"
							+ ",'" + MAK_CUST + "'"
							+ ",'" + STATUS_FLAG + "'"
							+ ",'" + USE_FLAG + "'"
			  				+ ",'" + jsonobj.get("IUD")	+	"'"
	  						+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'";
				
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		}  catch (Exception e) {
			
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
