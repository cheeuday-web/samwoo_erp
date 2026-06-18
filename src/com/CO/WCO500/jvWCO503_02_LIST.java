package com.CO.WCO500;

import java.sql.*;
import org.json.simple.JSONObject;

import com.MA.WMA100.jvWMA103_01_LIST;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@Log4j2
@WebServlet("/com/CO/WCO500/jvWCO503_02_LIST")
public class jvWCO503_02_LIST extends GenericServlet {
	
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

			JSONArray jsondeptArr = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String sql = "EXEC SP_WCO503_02_LIST"
			+ "\r\n"  + "@ITEM_CODE='" 		    + (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'"
			;	

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			int levelOld = 1;

			String nID1 = "";
			String nID2 = "";
			String nID3 = ""; 
			String nID4 = ""; 
			
			String nText1 = "";
			String nText2 = "";
			String nText3 = "";
			String nText4 = "";
			
			String nLeaf1 = "";
			String nLeaf2 = "";
			String nLeaf3 = "";
			String nLeaf4 = "";
			
			JSONArray jsondeptArr1 = new JSONArray();
			JSONArray jsondeptArr2 = new JSONArray();
			JSONArray jsondeptArr3 = new JSONArray();
			JSONArray jsondeptArr4 = new JSONArray();
			JSONArray jsondeptArr5 = new JSONArray();
			
			Integer nLevel1 = 0 ;
			Integer nLevel2 = 0;
			Integer nLevel3 = 0;
			Integer nLevel4 = 0;
			Integer nLevel5 = 0;
						
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}

				if(rs.getInt("BOM_LEVEL") == 1)
				{						
					if(nLevel2.equals(1) ){
						tempJson.put("leaf", false);
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr2);
						nLevel2 = 0;
						jsondeptArr2 = new JSONArray();

						jsondeptArr.add(0, tempJson);						
					}
					else{	
						tempJson.put("iconCls", "x-fa fa-file-text-o iconCls-leaf");
						tempJson.put("leaf", true);
						jsondeptArr.add(0, tempJson);
					}
				}
				else if(rs.getInt("BOM_LEVEL") == 2)
				{
					nLevel2 = 1 ;
					if(nLevel3.equals(1) ){
						tempJson.put("leaf", false);
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr3);
						nLevel3 = 0;
						jsondeptArr3 = new JSONArray();

						jsondeptArr2.add(0, tempJson);
					}
					else{
						tempJson.put("iconCls", "x-fa fa-file-text-o iconCls-leaf");
						tempJson.put("leaf", true);
						jsondeptArr2.add(0, tempJson);			
					}
				}
				else if(rs.getInt("BOM_LEVEL") == 3)
				{
					nLevel3 = 1 ;
					if(nLevel4.equals(1) ){
						tempJson.put("leaf", false);
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr4);
						nLevel4 = 0;
						jsondeptArr4 = new JSONArray();
						
						jsondeptArr3.add(0, tempJson);						
					}
					else{	
						tempJson.put("iconCls", "x-fa fa-file-text-o iconCls-leaf");
						tempJson.put("leaf", true);
						jsondeptArr3.add(0, tempJson);			
					}
				}
				else if(rs.getInt("BOM_LEVEL") == 4)
				{
					nLevel4 = 1 ;
					if(nLevel5.equals(1) ){
						tempJson.put("leaf", false);
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr5);
						nLevel5 = 0;
						jsondeptArr5 = new JSONArray();

						jsondeptArr4.add(0, tempJson);						
					}
					else{
						tempJson.put("iconCls", "x-fa fa-file-text-o iconCls-leaf");
						tempJson.put("leaf", true);
						jsondeptArr4.add(0, tempJson);				
					}
					
				}
				else if(rs.getInt("BOM_LEVEL") == 5)
				{
					tempJson.put("iconCls", "x-fa fa-file-text-o iconCls-leaf");
					tempJson.put("leaf", true); 
					jsondeptArr5.add(0, tempJson);	
					nLevel5 = 1;
				}
			}
			
		} catch (Exception e) {
			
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
		returnObject.put("children",jsondeptArr);	

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
