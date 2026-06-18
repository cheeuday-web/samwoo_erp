/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 - 소요자재이력 탭 수정
 * 파  일  명 : jvWPR152_07_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 - 소요자재이력 탭 수정 SP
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

import com.CO.WCO100.jvWCO_101_01_IUD;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_07_IUD")
public class jvWPR152_07_IUD extends HttpServlet {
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
					
					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null) {
						MATERIAL_CODE = (String) jsonobj.get("MATERIAL_CODE").toString().replace("'", "''");
					}
					
					String REQ_DATE = "";
					if (jsonobj.get("REQ_DATE") != null) {
						REQ_DATE = (String) jsonobj.get("REQ_DATE").toString().replace("'", "''");
					}
					
					String VIEW_SEQ = "";
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String) jsonobj.get("VIEW_SEQ").toString().replace("'", "''");
					}
					
					String REQ_QTY = "";
					if (jsonobj.get("REQ_QTY") != null) {
						REQ_QTY = (String) jsonobj.get("REQ_QTY").toString().replace("'", "''");
					}
					
					String REQ_UPRICE = "";
					if (jsonobj.get("REQ_UPRICE") != null) {
						REQ_UPRICE = (String) jsonobj.get("REQ_UPRICE").toString().replace("'", "''");
					}
					String REQ_PRICE = "";
					if (jsonobj.get("REQ_PRICE") != null) {
						REQ_PRICE = (String) jsonobj.get("REQ_PRICE").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR152_07_IUD " 
							+ "'"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  MATERIAL_CODE			+ "'"
							+ ",'" +  REQ_DATE				+ "'"
							+ ",'" +  VIEW_SEQ				+ "'"
							+ ",'" +  REQ_QTY				+ "'"
							+ ",'" +  REQ_UPRICE			+ "'"
							+ ",'" +  REQ_PRICE			+ "'"
							+ ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''").trim()	 			+ "'"
	  						+ ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim() 		+ "'";
				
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
