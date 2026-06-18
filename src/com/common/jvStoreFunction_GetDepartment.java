package com.common;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2 
@WebServlet("/com/common/jvStoreFunction_GetDepartment")
public class jvStoreFunction_GetDepartment extends GenericServlet {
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

			JSONArray jsondeptArr = new JSONArray();
		    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmtRead = conn.createStatement();
			
			request.setCharacterEncoding("UTF-8"); 

			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_DEPT_LIST"
			;

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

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
				
				tempJson.put("parentId", rs.getString("PARENT_DEPT_CD").trim().replace("'", "''"));
				tempJson.put("id", rs.getString("DEPT_CD").trim().replace("'", "''"));
				tempJson.put("text", rs.getString("DEPT_NM").trim().replace("'", "''"));
				
				if(rs.getInt("LEVEL") == 1)
				{						
					if(nLevel2.equals(1) ){ 
						tempJson.put("expanded", true);
						tempJson.put("leaf", false);
						tempJson.put("children",jsondeptArr2);
						nLevel2 = 0;
						jsondeptArr2 = new JSONArray();

						jsondeptArr.add(0,tempJson);				
					}
					else{	
						tempJson.put("leaf", true);
						tempJson.put("iconCls", "x-far fa-file-alt");
						jsondeptArr.add(0,tempJson);
					}
				}
				else if(rs.getInt("LEVEL") == 2)
				{
					nLevel2 = 1 ;
					if(nLevel3.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("leaf", false);
						tempJson.put("children",jsondeptArr3);
						nLevel3 = 0;
						jsondeptArr3 = new JSONArray();

						jsondeptArr2.add(0, tempJson);
					}
					else{
						tempJson.put("leaf", true);
						tempJson.put("iconCls", "x-far fa-file-alt");
						jsondeptArr2.add(0, tempJson);
					}
				}
				else if(rs.getInt("LEVEL") == 3)
				{
					nLevel3 = 1 ;
					if(nLevel4.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("leaf", false);
						tempJson.put("children",jsondeptArr4);
						nLevel4 = 0;
						jsondeptArr4 = new JSONArray();

						jsondeptArr3.add(0, tempJson);
					}
					else{
						tempJson.put("leaf", true);
						tempJson.put("iconCls", "x-far fa-file-alt");
						jsondeptArr3.add(0, tempJson);
					}
				}
				else if(rs.getInt("LEVEL") == 4)
				{
					nLevel4 = 1 ;
					if(nLevel5.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("leaf", false);
						tempJson.put("children",jsondeptArr5);
						nLevel5 = 0;
						jsondeptArr5 = new JSONArray();

						jsondeptArr4.add(0, tempJson);
					}
					else{
						tempJson.put("leaf", true);
						tempJson.put("iconCls", "x-far fa-file-alt");
						jsondeptArr4.add(0, tempJson);
					}
				} else if(rs.getInt("LEVEL") == 5)
				{
					tempJson.put("expanded", true);
					tempJson.put("leaf", true);
					tempJson.put("iconCls", "x-far fa-file-alt");
					jsondeptArr5.add(0, tempJson);	
					nLevel5 = 1 ;
				}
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
		returnObject.put("children",jsondeptArr);	

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
