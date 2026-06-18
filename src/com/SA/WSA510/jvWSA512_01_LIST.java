/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>미발행 세금계산서 현황
 * 파  일  명 : jvWSA512_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.26
 * 수정이력 
 *    1. 2019.04.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 미발행 세금계산서 현황 을 조회하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA510;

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
@WebServlet("/com/SA/WSA510/jvWSA512_01_LIST")
public class jvWSA512_01_LIST extends HttpServlet {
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
			JSONObject lastVatJson = null; // 최근 부가세가 있는 항목
			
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
			
			String sql = "EXEC SP_WSA512_01_LIST"
			+ "\r\n"  + "@SHIPPING_DATE_FROM='" + (String)request.getParameter("SHIPPING_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@SHIPPING_DATE_TO='" 	+ (String)request.getParameter("SHIPPING_DATE_TO").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@LEAVE_DATE_FROM='" 	+ (String)request.getParameter("LEAVE_DATE_FROM").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@LEAVE_DATE_TO='" 		+ (String)request.getParameter("LEAVE_DATE_TO").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@CUSTOEMR_NAME='" 		+ (String)request.getParameter("CUSTOEMR_NAME").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@SEARCH_NAME='" 		+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ORDER_NO='" 			+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ITEM_CODE='" 			+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@MATERIAL_NAME='" 		+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@MATERIAL_SPEC='" 		+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 		+ "',"  
			
			+ "\r\n"  + "@SHIPPING_NO='" 		+ (String)request.getParameter("SHIPPING_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@SALE_MAN_CODE='" 		+ (String)request.getParameter("SALE_MAN_CODE").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@DEPARTMENT_NAME='" 	+ (String)request.getParameter("DEPARTMENT_NAME").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@PLANT_CODE='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ORDER_GBN='" 			+ (String)request.getParameter("ORDER_GBN").toString().trim().replace("'", "''") 			+ "'"  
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
					
					if(lastVatJson != null) {
						
						if(rs.getString("SHIPPING_TAX_AMOUNT") == null || Float.parseFloat(rs.getString("SHIPPING_TAX_AMOUNT").toString())== 0 ) {
							tempJson.put("SHIPPING_TOT_AMOUNT",
									Float.parseFloat(rs.getString("SHIPPING_AMOUNT").toString()) 
									+ Float.parseFloat(lastVatJson.get("SHIPPING_TAX_AMOUNT").toString()));
						}
					}
				}
				itemList.add(tempJson);
				
				
				if(Float.parseFloat(tempJson.get("SHIPPING_TAX_AMOUNT").toString()) > 0 ) {
					lastVatJson = tempJson;
				}
			}
			
			
			jsonObject.put("success", true);
			jsonObject.put("data", itemList);
			
		} catch (Exception e) {
			throw new ServletException(e);
			
//			try {if(conn != null){conn.rollback();}} 
//			catch (Exception exConn) {}
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//			
//			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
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

