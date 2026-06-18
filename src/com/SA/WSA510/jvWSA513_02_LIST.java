/***************************************************************************
 * 프로그램명 : 영업관리>매출관리> 세금계산서 발행 현황
 * 파  일  명 : jvWSA513_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.29
 * 수정이력 
 *    1. 2019.04.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서 발행 현황 을 조회하는 SP를 실행하는 서블릿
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
@WebServlet("/com/SA/WSA510/jvWSA513_02_LIST")
public class jvWSA513_02_LIST extends HttpServlet {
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
			
			String sql = "EXEC SP_WSA513_02_LIST"
			+ "\r\n"  + "@ISSUE_DATE_FROM='" 	+ (String)request.getParameter("ISSUE_DATE_FROM").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@ISSUE_DATE_TO='" 		+ (String)request.getParameter("ISSUE_DATE_TO").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@SHIPPING_DATE_FROM='" + (String)request.getParameter("SHIPPING_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@SHIPPING_DATE_TO='" 	+ (String)request.getParameter("SHIPPING_DATE_TO").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@CUSTOMER_NAME='" 		+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@ITEM_CODE='" 			+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ITEM_NAME='" 			+ (String)request.getParameter("ITEM_NAME").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ITEM_SPEC='" 			+ (String)request.getParameter("ITEM_SPEC").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@DEPT_NAME='" 			+ (String)request.getParameter("DEPT_NAME").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@SALES_CHARGE='" 		+ (String)request.getParameter("SALES_CHARGE").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@TAXBILL_NO='" 		+ (String)request.getParameter("TAXBILL_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@ORDER_NO='" 			+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@SHIPPING_NO='" 		+ (String)request.getParameter("SHIPPING_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@BUSINESS_NO='" 		+ (String)request.getParameter("BUSINESS_NO").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@PLANT_CODE='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@CREDIT_CODE='" 		+ (String)request.getParameter("CREDIT_CODE").toString().trim().replace("'", "''") 			+ "'"  
			;


			log.info(sql);
			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			int indexOf = 0;
			int indexOfFix = 0;
			
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				JSONObject loggginJson = new JSONObject();
				
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}

			    String currentTaxbillNo = tempJson.get("TAXBILL_NO").toString();
			    boolean isDifferentFromLast = true;

			    if (!itemList.isEmpty()) {
			        JSONObject lastItem = (JSONObject) itemList.get(itemList.size() - 1);
			        // 마지막 번째의 obj와 현재 obj의 계산서 발행 번호 비교
			        if ( currentTaxbillNo.equals(lastItem.get("TAXBILL_NO").toString())) {
			            isDifferentFromLast = false;
			        }
			    }
		
				
				if(rs.getInt("LOSSGAIN_AMOUNT") > 0 && isDifferentFromLast){ 
					loggginJson.put("ITEM_NAME", "환차손익");
					loggginJson.put("TAXBILL_NO", tempJson.get("TAXBILL_NO"));
					loggginJson.put("ISSUE_DATE", tempJson.get("ISSUE_DATE"));
					loggginJson.put("CUSTOMER_NAME", tempJson.get("CUSTOMER_NAME"));
					loggginJson.put("BUSINESS_NO", tempJson.get("BUSINESS_NO"));
					loggginJson.put("ORDER_AMOUNT", tempJson.get("LOSSGAIN_AMOUNT"));

					itemList.add(loggginJson);
					
				}
				
				itemList.add(tempJson);
			}
			
			
			jsonObject.put("success", true);
			jsonObject.put("data", itemList);
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info("Error occurred: ", e);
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
