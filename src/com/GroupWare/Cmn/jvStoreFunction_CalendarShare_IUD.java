package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Iterator;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_CalendarShare_IUD")
public class jvStoreFunction_CalendarShare_IUD extends HttpServlet {
	
	private static final long serialVersionUID = 1L;
	
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";
			
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			String TCO741_03VO = (String) request.getParameter("TCO741_03VO");
			
			JSONArray array = null;
			if (TCO741_03VO.substring(0, 1).equals("{")) {
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TCO741_03VO);
				JSONObject jsonObject = (JSONObject) object;
				array = new JSONArray();
				array.add(jsonObject);
			} else if (TCO741_03VO.substring(0, 1).equals("[")) {
				Object obj = JSONValue.parse(TCO741_03VO);
				array = (JSONArray) obj;
			}

			Iterator<JSONObject> iterator = array.iterator();
			
			while (iterator.hasNext()) {

				JSONObject jsonobj = (JSONObject) iterator.next();
				
				String sql  = "EXEC SP_WEB_STORE_FUNCTION_TCO741_03_IUD" 
				+ "\r\n"  + "@REG_DATE='" 						+ (String)jsonobj.get("REG_DATE").toString().trim().replace("'", "''")   			+ "'," 
				+ "\r\n"  + "@REGMAN_CODE='" 					+ (String)jsonobj.get("REGMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@COL_SEQ='" 						+ (String)jsonobj.get("COL_SEQ").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@SHAREMAN_CODE='" 					+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@BIGO='" 							+ (String)jsonobj.get("BIGO").toString().trim().replace("'", "''")					+ "'," 
				+ "\r\n"  + "@SHARE_VIEW_GUBUN_CODE='" 			+ (String)jsonobj.get("SHARE_VIEW_GUBUN_CODE").toString().trim().replace("'", "''")	+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 					+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")			+ "'," 
				+ "\r\n"  + "@IUD='" 							+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''")   				+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			}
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
