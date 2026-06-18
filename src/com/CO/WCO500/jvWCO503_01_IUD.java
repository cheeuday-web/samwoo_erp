/***************************************************************************
 * 프로그램명 : 기준정보>표준BOM관리>표준BOM등록
 * 파  일  명 : jvWCO503_01_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2019.08.21
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 표준 BOM을 등록
 ***************************************************************************/
package com.CO.WCO500;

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
@WebServlet("/com/CO/WCO500/jvWCO503_01_IUD")
public class jvWCO503_01_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
					sc.getInitParameter("url"),//JDBC URL.
					sc.getInitParameter("username"),//DBMS 사용자 아이디.
					sc.getInitParameter("password"));//DBMS 사용자 암호.
			
			request.setCharacterEncoding("UTF-8"); //UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			if (request.getParameter("data") != null) {
				
				String data = (String) request.getParameter("data");
				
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
					if (jsonObject.get("BOM_LEVEL") != null && !jsonObject.get("BOM_LEVEL").toString().equals("0")) {
					
						String ITEM_CODE = "";
						if (jsonObject.get("ITEM_CODE") != null) {
							ITEM_CODE = (String)jsonObject.get("ITEM_CODE").toString().replace("'", "''");
						}
						
						String BOM_FLAG = "003";
						if (jsonObject.get("BOM_FLAG") != null){
							BOM_FLAG = jsonObject.get("BOM_FLAG").toString().replace("'", "''");
			            }
						
						String SUB_ASSY_FLAG = "0";
						if (jsonObject.get("SUB_ASSY_FLAG").toString().replace("'", "''") == "true"){
							SUB_ASSY_FLAG = "1";
			            }
						
						String CA_OUT_FLAG = "0";
						if (jsonObject.get("CA_OUT_FLAG").toString().replace("'", "''") == "true"){
							CA_OUT_FLAG = "1";
			            }
						
						String ETC = "";
						if (jsonObject.get("ETC") != null){
							ETC = jsonObject.get("ETC").toString().replace("'", "''");
			            }
						
						String sql = "EXEC SP_WCO503_01_IUD " 
								+ "\r\n" + " @ITEM_CODE			= '"  + ITEM_CODE	+	"'"	
								+ "\r\n" + ",@COL_SEQ			=  "  + jsonObject.get("COL_SEQ") + ""
								+ "\r\n" + ",@PARENT_CODE		= '" + (String)jsonObject.get("PARENT_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",@CHILD_CODE		= '" + (String)jsonObject.get("CHILD_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",@BOM_LEVEL			=  "  + jsonObject.get("BOM_LEVEL") + ""
								+ "\r\n" + ",@BOM_FLAG			= '" + BOM_FLAG + "'"
								+ "\r\n" + ",@VIEW_SEQ			=  "  + jsonObject.get("VIEW_SEQ") + ""
								+ "\r\n" + ",@NEED_QUNTINITY 	=  "  + jsonObject.get("NEED_QUNTINITY") + ""
								+ "\r\n" + ",@SUB_ASSY_FLAG  	=  '"  + SUB_ASSY_FLAG + "'"
								+ "\r\n" + ",@CA_OUT_FLAG		=  '"  + CA_OUT_FLAG + "'"
								+ "\r\n" + ",@ETC				=  '"  + ETC + "'"
								+ "\r\n" + ",@OPMAN_CODE		=  '" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ",@IUD				=  '" + (String)jsonObject.get("IUD")	+	"'";
						
						log.info(sql);
	
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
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
