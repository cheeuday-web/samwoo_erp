/***************************************************************************
 * �봽濡쒓렇�옩紐� : �쁺�뾽愿�由�>留ㅼ텧愿�由�>�썡/遺꾧린蹂� 留ㅼ텧 吏묎퀎
 * �뙆  �씪  紐� : jvWSA514_01_LIST.java
 * �옉  �꽦  �옄 : �넀�떎�뿰
 * �옉  �꽦  �씪 : 2019.04.29
 * �닔�젙�씠�젰 
 *    1. 2019.04.29
 *       - �닔�젙�옄   : �넀�떎�뿰
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : �썡/遺꾧린蹂� 留ㅼ텧 吏묎퀎 - 嫄곕옒泥섎퀎 �꺆 �쁽�솴�쓣 蹂댁뿬二쇰뒗 SP �떎�뻾
 ***************************************************************************/
package com.SA.WSA510;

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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA510/jvWSA514_01_LIST")
public class jvWSA514_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;
			
			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";
			
			JSONObject jsonObject = new JSONObject();
			JSONArray itemList = new JSONArray();
			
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


			String ORDER_TYPE = "0";
			if (request.getParameter("ORDER_TYPE") != null) {
				ORDER_TYPE = request.getParameter("ORDER_TYPE").trim().replace("'", "''");
			}
				
			String sql = "EXEC SP_WSA514_01_LIST "
			+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "',"  
			+ "\r\n"  + "@PLANT_CODE='" 	+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 	+ "',"
			+ "\r\n"  + "@SEARCH_YEAR='" 	+ (String)request.getParameter("SEARCH_YEAR").toString().trim().replace("'", "''") 	+ "',"
			+ "\r\n"  + "@UNIT='" 			+ (String)request.getParameter("UNIT").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "',"
			+ "\r\n"  + "@ORDER_TYPE='" 	+ ORDER_TYPE	+ "'"
			;

			log.info(sql);
			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					//totalCount = rs.getString("totalCount");
				}
				itemList.add(tempJson);
			}
			
			
			jsonObject.put("success", true);
			jsonObject.put("data", itemList);
			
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
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(jsonObject);
		out.flush();

	}
}
