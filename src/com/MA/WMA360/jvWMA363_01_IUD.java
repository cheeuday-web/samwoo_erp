/***************************************************************************
 * 프로그램명 : 기준정보>작업표준서관리>품목별 작업표준서 등록 
 * 파  일  명 : jvWCO501_04_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.31
 * 수정이력 
 *    1. 2018.10.31
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 배합비를 저장하는 SP 실행
 ***************************************************************************/
package com.MA.WMA360;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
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

@WebServlet("/com/MA/WMA360/jvWMA363_01_IUD")
public class jvWMA363_01_IUD extends HttpServlet {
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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), 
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
					

					String FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString();
					String INPUT_NO = (String)jsonobj.get("INPUT_NO").toString();
					String OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString();
					String INPUT_SEQ = (String) jsonobj.get("INPUT_SEQNO").toString();
					String IRU = (String) jsonobj.get("IRU").toString();
					String INPUT_VC_MONTH = (String)jsonobj.get("INPUT_VC_MONTH").toString();
					String INPUT_VC_DATE = (String)jsonobj.get("INPUT_VC_DATE").toString();
					String ORDER_NO = (String)jsonobj.get("ORDER_NO").toString();
					String ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString();
					String ORDER_GBN_CODE = (String)jsonobj.get("ORDER_GBN_CODE").toString();
					String WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString();
					
					query = " EXEC SP_WMA363_01_IUD "
							+ "\r\n" + "'" + FACTORY_CODE + "'" 
							+ "\r\n" + ",'" + INPUT_NO + "'"
							+ "\r\n" + " ," + INPUT_SEQ + ""
							+ "\r\n" + ",'" + INPUT_VC_MONTH + "'"
							+ "\r\n" + ",'" + INPUT_VC_DATE + "'"
							+ "\r\n" + ",'" + ORDER_NO + "'"
							+ "\r\n" + "," + ORDER_SEQNO + ""
							+ "\r\n" + ",'" + ORDER_GBN_CODE + "'"
							+ "\r\n" + ",'" + WAREHOUSE_CODE + "'"
							+ "\r\n" + "," + jsonobj.get("INPUT_UPRICE") + ""
							+ "\r\n" + ",'" + OPMAN_CODE + "'"
							+ "\r\n" + ",'" + IRU + "'"
					;	
					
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
