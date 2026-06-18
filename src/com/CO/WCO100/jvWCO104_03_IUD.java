/***************************************************************************
 * 프로그램명 : 기준정보>공통관리>창고 Location 및 Location별 적재품목 등록
 * 파  일  명 : jvWCO104_01_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.11.07
 * 수정이력 
 *    1. 2018.11.07
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 창고 Location 등록
 ***************************************************************************/
package com.CO.WCO100;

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
@WebServlet("/com/CO/WCO100/jvWCO104_03_IUD")
public class jvWCO104_03_IUD extends HttpServlet {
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

					query = "EXEC SP_WCO104_03_IUD " 
						+ "\r\n" + " @FACTORY_CODE		= '"  + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n" + ",@WAREHOUSE_CODE		= '" + (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"	
						+ "\r\n" + ",@RACK_ID			= '" + (String)jsonobj.get("RACK_ID").toString().replace("'", "''")	+	"'"	
						+ "\r\n" + ",@WL_CODE			= '" + (String)jsonobj.get("WL_CODE").toString().replace("'", "''")	+	"'"	
	  					+ "\r\n" + ",@WL_NAME			= '" + (String)jsonobj.get("WL_NAME").toString().replace("'", "''") + "'"
						+ "\r\n" + ",@WL_DESC			= '" + (String)jsonobj.get("WL_DESC").toString().replace("'", "''") + "'"
						+ "\r\n" + ",@MATERIAL_QUALITY	= '" + (String)jsonobj.get("MATERIAL_QUALITY").toString().replace("'", "''") + "'"
						+ "\r\n" + ",@SPEC_X_S			= " + jsonobj.get("SPEC_X_S") + ""
						+ "\r\n" + ",@SPEC_X_E			= " + jsonobj.get("SPEC_X_E") + ""
						+ "\r\n" + ",@THICKNESS_S		= " + jsonobj.get("THICKNESS_S") + ""
						+ "\r\n" + ",@THICKNESS_E		= " + jsonobj.get("THICKNESS_E") + ""
	  		  		  	+ "\r\n" + ",@OPMAN_CODE			= '" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
	  		  		  	+ "\r\n" + ",@PROCESS_FLAG 		= '" + (String)jsonobj.get("IUD")	+	"'";
							
					log.info(query);
					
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
