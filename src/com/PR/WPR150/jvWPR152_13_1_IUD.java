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
@WebServlet("/com/PR/WPR150/jvWPR152_13_1_IUD")
public class jvWPR152_13_1_IUD extends HttpServlet {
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
						FACTORY_CODE = (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
						PLANT_CODE = (String) jsonobj.get("PLANT_CODE").toString().replace("'", "''");
					}
					
					String EQUIP_SYS_CD = "";
					if (jsonobj.get("EQUIP_SYS_CD") != null) {
						EQUIP_SYS_CD = (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''");
					}
					
					String SEQ = "";
					if (jsonobj.get("SEQ") != null) {
						SEQ = (String) jsonobj.get("SEQ").toString().replace("'", "''");
					}
					
					String DATA_SEQ = "";
					if (jsonobj.get("DATA_SEQ") != null) {
						DATA_SEQ = (String) jsonobj.get("DATA_SEQ").toString().replace("'", "''");
					}
					
					String TITLE_CODE = "";
					if (jsonobj.get("TITLE_CODE") != null) {
						TITLE_CODE = (String) jsonobj.get("TITLE_CODE").toString().replace("'", "''");
					}
					
					String DATA_ADDRESS = "";
					if (jsonobj.get("DATA_ADDRESS") != null) {
						DATA_ADDRESS = (String) jsonobj.get("DATA_ADDRESS").toString().replace("'", "''");
					}
					
					String DATA_COUNT = "";
					if (jsonobj.get("DATA_COUNT") != null) {
						DATA_COUNT = (String) jsonobj.get("DATA_COUNT").toString().replace("'", "''");
					}
					
					String DATA_ADDRESS_POP = "";
					if (jsonobj.get("DATA_ADDRESS_POP") != null) {
						DATA_ADDRESS_POP = (String) jsonobj.get("DATA_ADDRESS_POP").toString().replace("'", "''");
					}
					
					String DATA_COUNT_POP = "";
					if (jsonobj.get("DATA_COUNT_POP") != null) {
						DATA_COUNT_POP = (String) jsonobj.get("DATA_COUNT_POP").toString().replace("'", "''");
					}
					
					String DATA_TYPE = "";
					if (jsonobj.get("DATA_TYPE") != null) {
						DATA_TYPE = (String) jsonobj.get("DATA_TYPE").toString().replace("'", "''");
					}
					
					String DATA_REMARK = "";
					if (jsonobj.get("DATA_REMARK") != null) {
						DATA_REMARK = (String) jsonobj.get("DATA_REMARK").toString().replace("'", "''");
					}
					
					System.out.println((String) jsonobj.get("FACTORY_CODE"));
					System.out.println((String) jsonobj.get("PLANT_CODE"));
					System.out.println((String) jsonobj.get("EQUIP_SYS_CD"));
					System.out.println(SEQ);
					System.out.println(DATA_SEQ);
					System.out.println((String) jsonobj.get("TITLE_CODE"));
					System.out.println((String) jsonobj.get("DATA_ADDRESS"));
					System.out.println(DATA_COUNT);
					System.out.println((String) jsonobj.get("DATA_ADDRESS_POP"));
					System.out.println(DATA_COUNT_POP);
					System.out.println((String) jsonobj.get("DATA_TYPE"));
					System.out.println((String) jsonobj.get("DATA_REMARK"));
					System.out.println((String) jsonobj.get("IUD"));
					System.out.println((String) jsonobj.get("OPMAN_CODE"));
					
					
					query = "EXEC SP_WPR152_13_1_IUD "
							+ "'"  +  (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("PLANT_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  SEQ				+ "'"
							+ ",'" +  DATA_SEQ			+ "'"
							+ ",'" +  (String) jsonobj.get("TITLE_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("DATA_ADDRESS").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  DATA_COUNT		+ "'"
							+ ",'" +  (String) jsonobj.get("DATA_ADDRESS_POP").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  DATA_COUNT_POP	+ "'"
							+ ",'" +  DATA_TYPE		+ "'"
							+ ",'" +  (String) jsonobj.get("DATA_REMARK").toString().replace("'", "''").trim()		+ "'"
						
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
