package com.HR.WHR100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR100/jvWHR102_01_IUD")
public class jvWHR102_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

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
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 

			String data = (String) request.getParameter("data"); 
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
					
					String SALES_MNG_FLAG = "0";
					if(jsonobj.get("SALES_MNG_FLAG").toString().trim().replace("'", "''").equals("true")) {
						SALES_MNG_FLAG = "1";
					}
					
					String sql = "EXEC SP_WHR102_01_IUD" 
					+ "\r\n"  + "@Department_Code='" 	+ (String)jsonobj.get("id").toString().trim().replace("'", "''") 				+ "',"     
					+ "\r\n"  + "@Department_Name='" 	+ (String)jsonobj.get("DEPARTMENT_NAME").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@Factory_Code='" 		+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@Factory_Name='" 		+ (String)jsonobj.get("FACTORY_NAME").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@Reg_Date='" 			+ (String)jsonobj.get("REG_DATE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@Change_Date='" 		+ (String)jsonobj.get("CHANGE_DATE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@Opman_Code='" 		+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@Use_Flag='" 			+ (String)jsonobj.get("USE_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@Department_Seq='" 	+ (String)jsonobj.get("DEPARTMENT_SEQ").toString().trim().replace("'", "''")	+ "',"
					+ "\r\n"  + "@PARENT_CODE='" 		+ (String)jsonobj.get("PARENT_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@VIEW_SEQ='" 			+ (String)jsonobj.get("VIEW_SEQ").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@DEPARTMENT_HEAD='" 	+ (String)jsonobj.get("DEPARTMENT_HEAD").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@LINK_DEPTCODE='" 		+ (String)jsonobj.get("LINK_DEPTCODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@COST_GBN='" 			+ (String)jsonobj.get("COST_GBN").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@SALES_MNG_FLAG='" 	+ SALES_MNG_FLAG															 	+ "',"    
					+ "\r\n"  + "@IUD='" 				+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
					;
							
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			conn.commit();

		}catch (Exception e) {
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
