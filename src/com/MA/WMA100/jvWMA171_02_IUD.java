package com.MA.WMA100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA100/jvWMA171_02_IUD")
public class jvWMA171_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴

		try {
			
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			//2.디테일 
			if (request.getParameter("TMA820VO") != null) {
				String TMA820VO = (String) request.getParameter("TMA820VO");
				
				System.out.println("TMA820VO");
				System.out.println(request.getParameter("TMA820VO"));
				
				JSONArray array = null;
				
				if (TMA820VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA820VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA820VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA820VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
				  JSONObject jsonobj = (JSONObject) iterator.next();
	              
//				  log.info(jsonobj.get("INPUT_UPRICE_FLAG").toString().trim().replace("'", "''") );
				  String INPUT_UPRICE_FLAG = "0" ;
				  if( jsonobj.get("INPUT_UPRICE_FLAG").toString().trim().replace("'", "''") == "true") {
					  INPUT_UPRICE_FLAG = "1";
				  }
				  
//				  log.info(jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''") );
				  String BF_MATERIAL_CODE = "" ;
				  if( jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''") != null) {
					  BF_MATERIAL_CODE =  jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''");
				  }
				  
				  String sql = "EXEC SP_WMA171_02_IUD " 		
	            + "\r\n"  + "@FACTORY_CODE					= '"	+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")	 + "'"		
				+ "\r\n"  + "," + "@MATERIAL_CODE			= '"	+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@GBN_CODE						= '"	+ (String) jsonobj.get("GBN_CODE").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@CUSTOMER_CODE			= '"	+ (String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''")+ "'"
				+ "\r\n"  + "," + "@BF_MATERIAL_CODE		= '"	+ (String) jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@AF_MATERIAL_CODE		= '"	+ (String) jsonobj.get("AF_MATERIAL_CODE").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@COL_SEQ						= "		+ (String) jsonobj.get("COL_SEQ").toString().trim().replace("'", "''")
				+ "\r\n"  + "," + "@MN_UPRICE					= "		+ (String) jsonobj.get("MN_UPRICE").toString().trim().replace("'", "''")
				+ "\r\n"  + "," + "@OPMAN_CODE				= '"	+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@IRU									= '"	+ (String) jsonobj.get("IRU").toString().trim().replace("'", "''") + "'"
				+ "\r\n"  + "," + "@INPUT_UPRICE_FLAG		= '"	+ INPUT_UPRICE_FLAG + "'"
					;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			conn.commit(); 

			
		} catch (Exception e) {
//			throw new ServletException(e);
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
			throw new ServletException(e);

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
