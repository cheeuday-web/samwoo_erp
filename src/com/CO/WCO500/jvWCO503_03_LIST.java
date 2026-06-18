package com.CO.WCO500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO500/jvWCO503_03_LIST")
public class jvWCO503_03_LIST extends GenericServlet {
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

		JSONArray itemList = new JSONArray();
	    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

			conn = ds.getConnection();

			String itemCodesParam = request.getParameter("ITEM_CODES");
			JSONArray itemCodes = new JSONArray();
			
			if (itemCodesParam != null && itemCodesParam.trim().length() > 0) {
				JSONParser parser = new JSONParser();
				Object parsed = parser.parse(itemCodesParam);
				if (parsed instanceof JSONArray) {
					itemCodes = (JSONArray) parsed;
				} else {
					itemCodes.add(String.valueOf(parsed));
				}
			} else {
				String ITEM_CODE = request.getParameter("ITEM_CODE");
				if (ITEM_CODE != null && ITEM_CODE.trim().length() > 0) {
					itemCodes.add(ITEM_CODE);
				}
			}

			for (int i = 0; i < itemCodes.size(); i++) {
				String ITEM_CODE = "";
				Object itemObj = itemCodes.get(i);
				if (itemObj instanceof JSONObject) {
					JSONObject itemJson = (JSONObject) itemObj;
					Object codeObj = itemJson.get("ITEM_CODE");
					ITEM_CODE = codeObj == null ? "" : String.valueOf(codeObj);
				} else {
					ITEM_CODE = String.valueOf(itemObj);
				}
				if (ITEM_CODE == null) continue;
				ITEM_CODE = ITEM_CODE.trim().replace("'", "''");
				if (ITEM_CODE.length() == 0) continue;

				String sql = "EXEC SP_WCO503_03_LIST "
						+ "'" + ITEM_CODE + "'";
				
				log.info(sql);
				
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();
				
				boolean hasRow = false;
				while(rs.next())
				{
					hasRow = true;
					JSONObject tempJson = new JSONObject();
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
					tempJson.put("ITEM_CODE", ITEM_CODE);
					tempJson.put("FLAG", "0");
					itemList.add(tempJson);
				}
				if (!hasRow) {
					JSONObject tempJson = new JSONObject();
					tempJson.put("ITEM_CODE", ITEM_CODE);
					tempJson.put("FLAG", "1");
					itemList.add(tempJson);
				}
			}
			
		}  catch (Exception e) {
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
