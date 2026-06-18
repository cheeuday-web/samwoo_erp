/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 - PLC정보 등록 탭 수정
 * 파  일  명 : jvWPR152_13_IUD.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.03.09
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 자산등록 - PLC정보 등록 탭 수정 SP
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
@WebServlet("/com/PR/WPR150/jvWPR152_13_IUD")
public class jvWPR152_13_IUD extends HttpServlet {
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
					
					String SEQ = "";
					if (jsonobj.get("SEQ") != null) {
						SEQ = (String) jsonobj.get("SEQ").toString().replace("'", "''");
					}
					
					String PLC_MANUFATORY = "";
					if (jsonobj.get("PLC_MANUFATORY") != null) {
						PLC_MANUFATORY = (String) jsonobj.get("PLC_MANUFATORY").toString().replace("'", "''");
					}
					
					String PLC_VERSION = "";
					if (jsonobj.get("PLC_VERSION") != null) {
						PLC_VERSION = (String) jsonobj.get("PLC_VERSION").toString().replace("'", "''");
					}
					
					String PLC_TYPE = "";
					if (jsonobj.get("PLC_TYPE") != null) {
						PLC_TYPE = (String) jsonobj.get("PLC_TYPE").toString().replace("'", "''");
					}
					
					String PLC_IP = "";
					if (jsonobj.get("PLC_IP") != null) {
						PLC_IP = (String) jsonobj.get("PLC_IP").toString().replace("'", "''");
					}
					
					String PLC_PORT = "";
					if (jsonobj.get("PLC_PORT") != null) {
						PLC_PORT = (String) jsonobj.get("PLC_PORT").toString().replace("'", "''");
					}
					
					String DEV_TOOL_VER = "";
					if (jsonobj.get("DEV_TOOL_VER") != null) {
						DEV_TOOL_VER = (String) jsonobj.get("DEV_TOOL_VER").toString().replace("'", "''");
					}
					
					String PG_VERSION = "";
					if (jsonobj.get("PG_VERSION") != null) {
						PG_VERSION = (String) jsonobj.get("PG_VERSION").toString().replace("'", "''");
					}
					
					String AUTO_START = "";
					if (jsonobj.get("AUTO_START") != null) {
						AUTO_START = (String) jsonobj.get("AUTO_START").toString().replace("'", "''");
					}
					
					String SPEED = "";
					if (jsonobj.get("SPEED") != null) {
						SPEED = (String) jsonobj.get("SPEED").toString().replace("'", "''");
					}
					
					String VOLT = "";
					if (jsonobj.get("VOLT") != null) {
						VOLT = (String) jsonobj.get("VOLT").toString().replace("'", "''");
					}
					
					String CURRENT_CODE = "";
					if (jsonobj.get("CURRENT_CODE") != null) {
						CURRENT_CODE = (String) jsonobj.get("CURRENT_CODE").toString().replace("'", "''");
					}
					
					String CURRENT_LOAD = "";
					if (jsonobj.get("CURRENT_LOAD") != null) {
						CURRENT_LOAD = (String) jsonobj.get("CURRENT_LOAD").toString().replace("'", "''");
					}
					
					String CURRENT_SIZE = "";
					if (jsonobj.get("CURRENT_SIZE") != null) {
						CURRENT_SIZE = (String) jsonobj.get("CURRENT_SIZE").toString().replace("'", "''");
					}
					
					String PEAK_LOAD = "";
					if (jsonobj.get("PEAK_LOAD") != null) {
						PEAK_LOAD = (String) jsonobj.get("PEAK_LOAD").toString().replace("'", "''");
					}
					
					String RUNNING_TIME = "";
					if (jsonobj.get("RUNNING_TIME") != null) {
						RUNNING_TIME = (String) jsonobj.get("RUNNING_TIME").toString().replace("'", "''");
					}
					
					String STOP_TIME = "";
					if (jsonobj.get("STOP_TIME") != null) {
						STOP_TIME = (String) jsonobj.get("STOP_TIME").toString().replace("'", "''");
					}
					
					String ALARM_CODE = "";
					if (jsonobj.get("ALARM_CODE") != null) {
						ALARM_CODE = (String) jsonobj.get("ALARM_CODE").toString().replace("'", "''");
					}
					
					String PRODUCT_SIZE = "";
					if (jsonobj.get("PRODUCT_SIZE") != null) {
						PRODUCT_SIZE = (String) jsonobj.get("PRODUCT_SIZE").toString().replace("'", "''");
					}
					
					String PRODUCT_COUNT = "";
					if (jsonobj.get("PRODUCT_COUNT") != null) {
						PRODUCT_COUNT = (String) jsonobj.get("PRODUCT_COUNT").toString().replace("'", "''");
					}
					
					String REMARK = "";
					if (jsonobj.get("REMARK") != null) {
						REMARK = (String) jsonobj.get("REMARK").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR152_13_IUD "
							+ "'"  +  (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLANT_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  SEQ				+ "'"
							+ ",'" +  (String) jsonobj.get("PLC_IP").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLC_CPU").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLC_FACTORY").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLC_ETHERNET").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLC_GW").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("HMI_MODEL").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("HMI_FACTORY").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("HMI_IP").toString().replace("'", "''").trim()		+ "'"
//							+ ",'" +  PLC_MANUFATORY 	+ "'"
//							+ ",'" +  PLC_VERSION 		+ "'"
//							+ ",'" +  PLC_TYPE 			+ "'"
//							+ ",'" +  PLC_IP 			+ "'"
//							+ ",'" +  PLC_PORT 			+ "'"
//							+ ",'" +  DEV_TOOL_VER 		+ "'"
//							+ ",'" +  PG_VERSION 		+ "'"
//							+ ",'" +  AUTO_START 		+ "'"
//							+ ",'" +  SPEED 			+ "'"
//							+ ",'" +  VOLT 				+ "'"
//							+ ",'" +  CURRENT_CODE 		+ "'"
//							+ ",'" +  CURRENT_LOAD 		+ "'"
//							+ ",'" +  CURRENT_SIZE 		+ "'"
//							+ ",'" +  PEAK_LOAD 		+ "'"
//							+ ",'" +  RUNNING_TIME 		+ "'"
//							+ ",'" +  STOP_TIME 		+ "'"
//							+ ",'" +  ALARM_CODE 		+ "'"
//							+ ",'" +  PRODUCT_SIZE  	+ "'"
//							+ ",'" +  PRODUCT_COUNT  	+ "'"
							+ ",'" +  REMARK  			+ "'"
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
