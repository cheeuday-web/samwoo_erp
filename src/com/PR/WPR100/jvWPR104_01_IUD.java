package com.PR.WPR100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/PR/WPR100/jvWPR104_01_IUD")
public class jvWPR104_01_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String data; 
			
			String strMsg		=	"";
			String strSuccess	=	"true";

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			data = (String) request.getParameter("items");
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

					JSONObject jsonObject = (JSONObject) iterator.next();		
					
					String FACTORY_CODE = "";
					if (jsonObject.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String WORKCENTER_CODE = "";
					if (jsonObject.get("WORKCENTER_CODE") != null) {
						WORKCENTER_CODE = (String)jsonObject.get("WORKCENTER_CODE").toString().replace("'", "''");
					}
					
					String WORKCENTER_NAME = "";
					if (jsonObject.get("WORKCENTER_NAME") != null) {
						WORKCENTER_NAME = (String)jsonObject.get("WORKCENTER_NAME").toString().replace("'", "''");
					}
					
					String PROD_DEPT_CODE = "";
					if (jsonObject.get("PROD_DEPT_CODE") != null) {
						PROD_DEPT_CODE = (String)jsonObject.get("PROD_DEPT_CODE").toString().replace("'", "''");
					}
					
					String DELETE_FLAG = "0";
					if ((String)jsonObject.get("DELETE_FLAG").toString().replace("'", "''") == "true"){
						DELETE_FLAG = "1";
					}
					
					String OUTORDER_FLAG = "0";
					if ((String)jsonObject.get("OUTORDER_FLAG").toString().replace("'", "''") == "true"){
						OUTORDER_FLAG = "1";
					}
					
					String WORKCENTER_DESC = "";
					if (jsonObject.get("WORKCENTER_DESC") != null) {
						WORKCENTER_DESC = (String)jsonObject.get("WORKCENTER_DESC").toString().replace("'", "''");
					}
					
					String OUT_MAN_RATE = "";
					if (jsonObject.get("OUT_MAN_RATE") != null) {
						OUT_MAN_RATE = (String)jsonObject.get("OUT_MAN_RATE").toString().replace("'", "''");
					}
					
					String WORKER_CNT = "";
					if (jsonObject.get("WORKER_CNT") != null) {
						WORKER_CNT = (String)jsonObject.get("WORKER_CNT").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonObject.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String IRU = "IU";
					/*
					 * if (jsonObject.get("IRU") != null) { IRU =
					 * (String)jsonObject.get("IRU").toString().replace("'", "''"); }
					 */

					String sql = " EXEC SP_WPR104_01_IUD "
							+ "\r\n" + "@FACTORY_CODE			=	'" +  FACTORY_CODE + "'" 
							+ "\r\n" + ",@WORKCENTER_CODE			=	'" +  WORKCENTER_CODE + "'" 
							+ "\r\n" + ",@WORKCENTER_NAME			=	'" +  WORKCENTER_NAME + "'" 
							+ "\r\n" + ",@PROD_DEPT_CODE			=	'" +  PROD_DEPT_CODE + "'" 
							+ "\r\n" + ",@DELETE_FLAG			=	'" +  DELETE_FLAG + "'" 
							+ "\r\n" + ",@OUTORDER_FLAG			=	'" +  OUTORDER_FLAG + "'" 
							+ "\r\n" + ",@WORKCENTER_DESC			=	'" +  WORKCENTER_DESC + "'" 
							+ "\r\n" + ",@OUT_MAN_RATE			=	'" +  OUT_MAN_RATE + "'" 
							+ "\r\n" + ",@WORKER_CNT			=	'" +  WORKER_CNT + "'" 
							+ "\r\n" + ",@OPMAN_CODE			=	'" +  OPMAN_CODE + "'"
							+ "\r\n" + ",@IUD					=	'" +  IRU + "'" ;
					
		
					log.info(sql);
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