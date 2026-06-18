/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 수정
 * 파  일  명 : jvWPR152_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 수정 SP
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

@WebServlet("/com/PR/WPR150/jvWPR153_01_IUD")
public class jvWPR153_01_IUD extends HttpServlet {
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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''").trim();
					}

					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
						PLANT_CODE = (String) jsonobj.get("PLANT_CODE").toString().replace("'", "''").trim();
					}

					String EQUIP_SYS_CD = "";
					if (jsonobj.get("EQUIP_SYS_CD") != null) {
						EQUIP_SYS_CD = (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim();
					}

					String SEQ = "";
					if (jsonobj.get("SEQ") != null) {
						SEQ = (String) jsonobj.get("SEQ").toString().replace("'", "''").trim();
					}

					String PLC_MANUFATORY = "";
					if (jsonobj.get("PLC_MANUFATORY") != null) {
						PLC_MANUFATORY = (String) jsonobj.get("PLC_MANUFATORY").toString().replace("'", "''").trim();
					}

					String PLC_VERSION = "";
					if (jsonobj.get("PLC_VERSION") != null) {
						PLC_VERSION = (String) jsonobj.get("PLC_VERSION").toString().replace("'", "''").trim();
					}

					String PLC_TYPE = "";
					if (jsonobj.get("PLC_TYPE") != null) {
						PLC_TYPE = (String) jsonobj.get("PLC_TYPE").toString().replace("'", "''").trim();
					}

					String PLC_IP = "";
					if (jsonobj.get("MAKPLC_IP_CUST") != null) {
						PLC_IP = (String) jsonobj.get("PLC_IP").toString().replace("'", "''").trim();
					}

					String PLC_PORT = "";
					if (jsonobj.get("PLC_PORT") != null) {
						PLC_PORT = (String) jsonobj.get("PLC_PORT").toString().replace("'", "''").trim();
					}

					String DEV_TOOL_VER = "";
					if (jsonobj.get("DEV_TOOL_VER") != null) {
						DEV_TOOL_VER = (String) jsonobj.get("DEV_TOOL_VER").toString().replace("'", "''").trim();
					}

					String PG_VERSION = "";
					if (jsonobj.get("PG_VERSION") != null) {
						PG_VERSION = (String) jsonobj.get("PG_VERSION").toString().replace("'", "''").trim();
					}

					String AUTO_START = "";
					if (jsonobj.get("AUTO_START") != null) {
						AUTO_START = (String) jsonobj.get("AUTO_START").toString().replace("'", "''").trim();
					}

					int SPEED = 0;
					if (jsonobj.get("SPEED") != null) {
						SPEED = Integer.parseInt( (String) jsonobj.get("SPEED").toString().replace("'", "''").trim() ); 
					}

					String VOLT = "";
					if (jsonobj.get("VOLT") != null) {
						VOLT = (String) jsonobj.get("VOLT").toString().replace("'", "''").trim();
					}

					String CURRENT_CODE = "";
					if (jsonobj.get("CURRENT_CODE") != null) {
						CURRENT_CODE = (String) jsonobj.get("CURRENT_CODE").toString().replace("'", "''").trim();
					}

					String CURRENT_LOAD = "";
					if (jsonobj.get("CURRENT_LOAD") != null) {
						CURRENT_LOAD = (String) jsonobj.get("CURRENT_LOAD").toString().replace("'", "''").trim();
					}					

					float CURRENT_SIZE = 0f;
					if (jsonobj.get("CURRENT_SIZE") != null) {
						CURRENT_SIZE = Float.parseFloat( (String) jsonobj.get("CURRENT_SIZE").toString().replace("'", "''").trim() ) ;
					}

					String PEAK_LOAD = "";
					if (jsonobj.get("PEAK_LOAD") != null) {
						PEAK_LOAD = (String) jsonobj.get("PEAK_LOAD").toString().replace("'", "''").trim();
					}

					String RUNNING_TIME = "";			
					if (jsonobj.get("RUNNING_TIME") != null) {
						RUNNING_TIME = (String) jsonobj.get("RUNNING_TIME").toString().replace("'", "''").trim();
					}

					String STOP_TIME = "";		
					if (jsonobj.get("STOP_TIME") != null) {
						STOP_TIME = (String) jsonobj.get("STOP_TIME").toString().replace("'", "''").trim();
					}

					String ALARM_CODE = "";		
					if (jsonobj.get("ALARM_CODE") != null) {
						ALARM_CODE = (String) jsonobj.get("ALARM_CODE").toString().replace("'", "''").trim();
					}

					float PRODUCT_SIZE = 0f; 		
					if (jsonobj.get("PRODUCT_SIZE") != null) {
						PRODUCT_SIZE = Float.parseFloat( (String) jsonobj.get("PRODUCT_SIZE").toString().replace("'", "''").trim() ) ;
					}

					int PRODUCT_COUNT = 0;
					if (jsonobj.get("PRODUCT_COUNT") != null) {
						PRODUCT_COUNT = Integer.parseInt( jsonobj.get("PRODUCT_COUNT").toString().replace("'", "''").trim() );
					}

					String REMARK = "";		// 반복 시작일
					if (jsonobj.get("REMARK") != null) {
						REMARK = (String) jsonobj.get("REMARK").toString().replace("'", "''").trim();
					}

					String OPMAN_CODE = "";		// 반복 종료일
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String) jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim();
					}

					String IUD = "";		// 반복 종료일
					if (jsonobj.get("IUD") != null) {
						IUD = (String) jsonobj.get("IUD").toString().replace("'", "''").trim();
					}

					query = "EXEC SP_WPR153_01_IUD " 
							+ "\r\n" + "'"  +  FACTORY_CODE		+ "'"
							+ "\r\n" + ",'" +  PLANT_CODE 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_SYS_CD 	+ "'"
							+ "\r\n" + ","  +  SEQ	 			+ ""
							+ "\r\n" + ",'" +  PLC_MANUFATORY 	+ "'"
							+ "\r\n" + ",'" +  PLC_VERSION		+ "'"
							+ "\r\n" + ",'" +  PLC_TYPE		 	+ "'"
							+ "\r\n" + ",'" +  PLC_IP	 		+ "'"
							+ "\r\n" + ",'" +  PLC_PORT	 		+ "'"
							+ "\r\n" + ",'" +  DEV_TOOL_VER	 	+ "'"
							+ "\r\n" + ",'" +  PG_VERSION	 	+ "'"
							+ "\r\n" + ",'" +  AUTO_START	 	+ "'"
							+ "\r\n" + "," 	+  SPEED	 		+ ""
							+ "\r\n" + ",'" +  VOLT	 			+ "'"
							+ "\r\n" + ",'" +  CURRENT_CODE		+ "'"
							+ "\r\n" + ",'" +  CURRENT_LOAD		+ "'"
							+ "\r\n" + "," 	+  CURRENT_SIZE		+ ""
							+ "\r\n" + ",'" +  PEAK_LOAD		+ "'"
							+ "\r\n" + ",'" +  RUNNING_TIME		+ "'"							
							+ "\r\n" + ",'" +  STOP_TIME 		+ "'"
							+ "\r\n" + ",'" +  ALARM_CODE 		+ "'"
							+ "\r\n" + "," 	+  PRODUCT_SIZE 	+ ""
							+ "\r\n" + "," 	+  PRODUCT_COUNT	+ ""
							+ "\r\n" + ",'" +  REMARK 			+ "'"
							+ "\r\n" + ",'" +  OPMAN_CODE 		+ "'"
							+ "\r\n" + ",'" +  IUD 		+ "'"

	  						;
					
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
