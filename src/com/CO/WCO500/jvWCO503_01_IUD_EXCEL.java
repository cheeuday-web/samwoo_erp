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
@WebServlet("/com/CO/WCO500/jvWCO503_01_IUD_EXCEL")
public class jvWCO503_01_IUD_EXCEL extends HttpServlet {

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

				String deleteItemCode = "";
			for (int i = 0; i < array.size(); i++) {
				JSONObject deleteObject = (JSONObject) array.get(i);
				deleteItemCode = getString(deleteObject, "ITEM_CODE", "");
				if (!deleteItemCode.equals("")) {
					break;
				}
			}

			if (!deleteItemCode.equals("")) {
				String deleteSql = "DELETE FROM TCO501 WHERE ITEM_CODE = '" + deleteItemCode + "'";

				log.info(deleteSql);
				stmt = conn.prepareStatement(deleteSql);
				stmt.executeUpdate();
				stmt.close();
				stmt = null;
			}
			Iterator<JSONObject> iterator = array.iterator();
			
			while (iterator.hasNext()) {

				JSONObject jsonObject = (JSONObject) iterator.next();
				if (jsonObject.get("BOM_LEVEL") != null && !jsonObject.get("BOM_LEVEL").toString().equals("0")) {
				
					String ITEM_CODE = getString(jsonObject, "ITEM_CODE", "");
					String BOM_FLAG = getString(jsonObject, "BOM_FLAG", "003");
					String SUB_ASSY_FLAG = toFlag(jsonObject.get("SUB_ASSY_FLAG"));
					String CA_OUT_FLAG = toFlag(jsonObject.get("CA_OUT_FLAG"));
					String ETC = getString(jsonObject, "ETC", "");
					String COL_SEQ = getNumber(jsonObject, "COL_SEQ", "0");
					String PARENT_CODE = getString(jsonObject, "PARENT_CODE", "");
					String CHILD_CODE = getString(jsonObject, "CHILD_CODE", "");
					String BOM_LEVEL = getNumber(jsonObject, "BOM_LEVEL", "0");
					String VIEW_SEQ = getNumber(jsonObject, "VIEW_SEQ", "0");
					String NEED_QUNTINITY = getNumber(jsonObject, "NEED_QUNTINITY", "0");
					String OPMAN_CODE = getString(jsonObject, "OPMAN_CODE", "");
					String IUD = getString(jsonObject, "IUD", "IU");
					
					String sql = "EXEC SP_WCO503_01_IUD " 
							+ "\r\n" + " @ITEM_CODE			= '"  + ITEM_CODE	+	"'"	
							+ "\r\n" + ",@COL_SEQ			=  "  + COL_SEQ + ""
							+ "\r\n" + ",@PARENT_CODE		= '" + PARENT_CODE + "'"
							+ "\r\n" + ",@CHILD_CODE		= '" + CHILD_CODE + "'"
							+ "\r\n" + ",@BOM_LEVEL			=  "  + BOM_LEVEL + ""
							+ "\r\n" + ",@BOM_FLAG			= '" + BOM_FLAG + "'"
							+ "\r\n" + ",@VIEW_SEQ			=  "  + VIEW_SEQ + ""
							+ "\r\n" + ",@NEED_QUNTINITY 	=  "  + NEED_QUNTINITY + ""
							+ "\r\n" + ",@SUB_ASSY_FLAG  	=  '"  + SUB_ASSY_FLAG + "'"
							+ "\r\n" + ",@CA_OUT_FLAG		=  '"  + CA_OUT_FLAG + "'"
							+ "\r\n" + ",@ETC				=  '"  + ETC + "'"
							+ "\r\n" + ",@OPMAN_CODE		=  '" + OPMAN_CODE + "'"
							+ "\r\n" + ",@IUD				=  '" + IUD + "'";
					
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

	private String getString(JSONObject jsonObject, String key, String defaultValue) {
		Object value = jsonObject.get(key);
		if (value == null) {
			return defaultValue;
		}
		return value.toString().replace("'", "''");
	}

	private String getNumber(JSONObject jsonObject, String key, String defaultValue) {
		Object value = jsonObject.get(key);
		if (value == null) {
			return defaultValue;
		}
		String text = value.toString().trim();
		return text.length() == 0 ? defaultValue : text;
	}

	private String toFlag(Object value) {
		if (value == null) {
			return "0";
		}
		String text = value.toString().trim();
		return "true".equalsIgnoreCase(text) ? "1" : "0";
	}
}
