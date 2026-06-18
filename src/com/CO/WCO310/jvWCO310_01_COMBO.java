package com.CO.WCO310;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO310/jvWCO310_01_COMBO")
public class jvWCO310_01_COMBO extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg		=	"";
			String strSuccess	=	"true";

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

//			String sql = "EXEC SP_WCO302_01_COMBO"
//			+ "\r\n"  + "@ACT_CODE='" 			+ (String)request.getParameter("TAC_CODE").toString().trim().replace("'", "''") 		+ "',"   
//			+ "\r\n"  + "@DR_CR_FLAG='" 		+ (String)request.getParameter("DR_CR_FLAG").toString().trim().replace("'", "''") 		+ "'"  
//			;
			String sql = ""
					+ "\r\n"  + "SELECT"
					+ "\r\n"  + "	TAC_CODE"
					+ "\r\n"  + "	, TAC_ACD CODE_ID"
					+ "\r\n"  + "	, ISNULL(ACDFNM,'') CODE_NAME"
					+ "\r\n"  + "	, ISNULL(ACDCNM,'') ACDCNM "
					+ "\r\n"  + "	, ISNULL(ACDENM,'') ACDENM"
					+ "\r\n"  + "	, BASE_ACD"
					+ "\r\n"  + "	, ACDSACD "
					+ "\r\n"  + "FROM TAC112 A "
					+ "\r\n"  + "	, TAC102 B "
					+ "\r\n"  + "WHERE 1=1"
					+ "\r\n"  + "AND (A.TAC_CODE = 'A0404' or A.TAC_CODE = 'A0402')"
					+ "\r\n"  + "AND A.DR_CR_FLAG = '0'"
					+ "\r\n"  + "AND A.TAC_ACD = B.ACDACD"
					
			;
			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
