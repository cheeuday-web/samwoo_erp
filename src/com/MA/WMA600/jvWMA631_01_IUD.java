/***************************************************************************
 * 프로그램명 : 구매자재관리 > 수불관리 > 수불마감
 * 파  일  명 : jvWMA631_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.25
 * 수정이력 
 *    1. 2020.03.25
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 수불마감
 ***************************************************************************/
package com.MA.WMA600;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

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

@WebServlet("/com/MA/WMA600/jvWMA631_01_IUD")
public class jvWMA631_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			data = (String) request.getParameter("data");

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

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					// 수불마감 시작일부터 종료일까지 순차적으로 반복을 돌며 년월을 받아와 프로시저 호출하는 로직
					// 날짜는 String 타입의 년월을 받아오기 때문에, String을 Date로 변환시킨 후 두 날짜 사이의 년월을 구함
					final String DATE_PATTERN = "yyyyMM";
					String YEAR_MONTH_FROM = (String) jsonobj.get("YEAR_MONTH_FROM").toString().replace("'", "''");
					String YEAR_MONTH_TO = (String) jsonobj.get("YEAR_MONTH_TO").toString().replace("'", "''");
					
					SimpleDateFormat sdf = new SimpleDateFormat(DATE_PATTERN);
					Date FROM_DATE = sdf.parse(YEAR_MONTH_FROM);
					Date TO_DATE = sdf.parse(YEAR_MONTH_TO);
					
					ArrayList<String> dates = new ArrayList<String>();
					Date currentDate = FROM_DATE;
										
//					while (currentDate.compareTo(TO_DATE) <= 0) {
//						dates.add(sdf.format(currentDate));
//						
//						Calendar c = Calendar.getInstance();
//						c.setTime(currentDate);;
//						c.add(Calendar.MONTH, 1);
//						currentDate = c.getTime();
//					}
//					
//					for (String date : dates) {
//						// SP_WMA631_02_IUD 사유 : EQG만 기준 테이블이 다르기 때문에 02 로 분리
//						query = "EXEC SP_WMA631_02_IUD "
//								+ " '" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
//								+ ",'" + (String)jsonobj.get("WAREHOUSE_TYPE").toString().replace("'", "''") 	+ 	"'"
//								+ ",'" + date		+	"'"
////								+ ",'" + (String)jsonobj.get("YEAR_MONTH_FROM").toString().replace("'", "''")		+	"'"
////								+ ",'" + (String)jsonobj.get("YEAR_MONTH_TO").toString().replace("'", "''") 	+ 	"'"
//								+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'";
//						
//						System.out.println(query);
//						
////						stmt = conn.prepareStatement(query);
////						stmt.executeUpdate();
//					}
					
					
					String TARGET_DATE = "";
					if (jsonobj.get("TARGET_DATE") != null) {
						TARGET_DATE = (String) jsonobj.get("TARGET_DATE").toString().replace("'", "''");
					}
					
					// SP_WMA631_02_IUD 사유 : EQG만 기준 테이블이 다르기 때문에 02 로 분리
					// (2020.09.09 수정) SP_WMA631_03_IUD를 사용하여 업체별로 분기
					query = "EXEC SP_WMA631_03_IUD "
							+ " '" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("WAREHOUSE_TYPE").toString().replace("'", "''") 	+ 	"'"
							+ ",'" + TARGET_DATE		+	"'"
//							+ ",'" + (String)jsonobj.get("YEAR_MONTH_FROM").toString().replace("'", "''")		+	"'"
//							+ ",'" + (String)jsonobj.get("YEAR_MONTH_TO").toString().replace("'", "''") 	+ 	"'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'";
					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
