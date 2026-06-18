/***************************************************************************
 * �봽濡쒓렇�옩紐� : �깮�궛愿�由�>�옄�궛愿�由�>�옄�궛�벑濡� - 留ㅻ돱�뼹/痍④툒�꽕紐낆꽌 �꺆
 * �뙆  �씪  紐� : jvWPR152_11_LIST.java
 * �옉  �꽦  �옄 : �넀�떎�뿰
 * �옉  �꽦  �씪 : 2020.03.02
 * �닔�젙�씠�젰 
 *    1. 2020.03.02
 *       - �닔�젙�옄   : �넀�떎�뿰
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : �옄�궛�벑濡� - 留ㅻ돱�뼹/痍④툒�꽕紐낆꽌 �꺆�쓣 蹂댁뿬二쇰뒗 SP �떎�뻾
 ***************************************************************************/
package com.PR.WPR150;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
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

import com.CO.WCO100.jvWCO_101_01_IUD;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR151_02_LIST")
public class jvWPR151_02_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray jsondeptArr = new JSONArray();
			JSONObject returnJson = new JSONObject();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String SYS_ID = request.getParameter("SYS_ID");
			String LANG_CD = request.getParameter("LANG_CD");
	
			String sql = "EXEC [SP_WPR151_02_LIST] " ;

			System.out.println(sql);

			rs = stmt.executeQuery(sql);
			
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

				tempJson.put("parentId", rs.getString("UP_CATE_CD"));
				tempJson.put("id", rs.getString("CATE_CD"));
				tempJson.put("text", rs.getString("CATE_NM"));
				if(rs.getInt("CATE_LVL") == 1)
	            {                  
	               if(nLevel2.equals(1) ){ 
	                  tempJson.put("expanded", true);
	                  tempJson.put("leaf", false);
	                  tempJson.put("children",jsondeptArr2);
	                  tempJson.put("iconCls", "x-fa fa-plus-square");
	                  nLevel2 = 0;
	                  jsondeptArr2 = new JSONArray();
	                  jsondeptArr.add(tempJson);
	               }
	               else{   
	            	   
	            	   tempJson.put("leaf", true);
	            	   tempJson.put("iconCls", "x-fa fa-minus-square");
	            	   jsondeptArr.add(tempJson);
	               }
	            }
	            else if(rs.getInt("CATE_LVL") == 2)
	            {
	               nLevel2 = 1 ;
	               if(nLevel3.equals(1) ){
	            	   tempJson.put("expanded", true);
	            	   tempJson.put("leaf", false);
	            	   tempJson.put("children",jsondeptArr3);
		                  tempJson.put("iconCls", "x-fa fa-plus-square");
	            	   nLevel3 = 0;
	            	   jsondeptArr3 = new JSONArray();
	            	   
	            	   jsondeptArr2.add(0, tempJson);
	               }
	               else{
	            	   tempJson.put("leaf", true);
	            	   tempJson.put("iconCls", "x-fa fa-minus-square");
	            	   jsondeptArr2.add(0, tempJson);
	               }
	            }
	            else if(rs.getInt("CATE_LVL") == 3)
	            {
	               nLevel3 = 1 ;
	               if(nLevel4.equals(1) ){
	            	   tempJson.put("expanded", true);
	            	   tempJson.put("leaf", false);
	            	   tempJson.put("children",jsondeptArr4);
	            	   tempJson.put("iconCls", "x-fa fa-plus-square");
	            	   nLevel4 = 0;
	            	   jsondeptArr4 = new JSONArray();

	            	   jsondeptArr3.add(0, tempJson);
	               }
	               else{
	                  tempJson.put("leaf", true);
	                  tempJson.put("iconCls", "x-fa fa-minus-square");
	                  jsondeptArr3.add(0, tempJson);
	               }
	            }
	            else if(rs.getInt("CATE_LVL") == 4)
	            {
	               nLevel4 = 1 ;
	               if(nLevel5.equals(1) ){
	            	   tempJson.put("expanded", true);
	            	   tempJson.put("leaf", false);
	            	   tempJson.put("children",jsondeptArr5);
	            	   tempJson.put("iconCls", "x-fa fa-plus-square");
	            	   
	            	   nLevel5 = 0;
	            	   jsondeptArr5 = new JSONArray();

	            	   jsondeptArr4.add(0, tempJson);
	               }
	               else{
	            	   tempJson.put("leaf", true);
	            	   tempJson.put("iconCls", "x-fa fa-minus-square");
	            	   jsondeptArr4.add(0, tempJson);
	               }
	            } 
	            else if(rs.getInt("CATE_LVL") == 5)
	            {
	            	tempJson.put("expanded", true);
	            	tempJson.put("leaf", true);
	            	tempJson.put("iconCls", "x-fa fa-minus-square");

	            	jsondeptArr5.add(0, tempJson);   
	            	nLevel5 = 1 ;
	            }
			}
			returnJson.put("defaultValue", "x-fa fa-plus-square");
			returnJson.put("children",jsondeptArr);
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(returnJson);
		out.flush();

	}
}
