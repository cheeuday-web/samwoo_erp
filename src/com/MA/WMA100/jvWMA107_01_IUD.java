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
@WebServlet("/com/MA/WMA100/jvWMA107_01_IUD")
public class jvWMA107_01_IUD extends HttpServlet {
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

			if (request.getParameter("TMA104VO") != null) {
				String TMA104VO = (String) request.getParameter("TMA104VO");
				
				System.out.println("TMA104VO");
				System.out.println(request.getParameter("TMA104VO"));
				
				JSONArray array = null;
				
				if (TMA104VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA104VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA104VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA104VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
				   JSONObject jsonobj = (JSONObject) iterator.next();
		           
	               String ORDER_CLOSING_FLAG = "0";
	               if ((String)jsonobj.get("ORDER_CLOSING_FLAG").toString().replace("'", "''") == "true"){
	            	   ORDER_CLOSING_FLAG = "1";
	               }
	               System.out.println((String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''"));
	               System.out.println((String) jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''"));
	               System.out.println((String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''"));
	               System.out.println((String) jsonobj.get("ORDER_CLOSING_FLAG").toString().trim().replace("'", "''"));
	               System.out.println((String) jsonobj.get("CNFRM_DELIVERY_DATE").toString().trim().replace("'", "''"));
	               String sql = "EXEC SP_WMA107_01_IUD " 	
	    		   + "\r\n"  + "@FACTORY_CODE='" 				+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
				   + "\r\n"  + "@PURCHASE_REQ_NO='" 			+ (String) jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''") 			+ "',"																	
				   + "\r\n"  + "@PURCHASE_SEQNO ='" 			+ (String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''") 			+ "',"
				   + "\r\n"  + "@ORDER_CLOSING_FLAG ='" 		+  ORDER_CLOSING_FLAG																	+ "',"
				   + "\r\n"  + "@CNFRM_DELIVERY_DATE='" 		+ (String) jsonobj.get("CNFRM_DELIVERY_DATE").toString().trim().replace("'", "''") 		+  "'"  
				   ;
	               
				   System.out.println(sql);
					
				   stmt = conn.prepareStatement(sql);
				   stmt.executeUpdate();
				}
			}

			conn.commit(); 

		} catch (Exception e) {
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;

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