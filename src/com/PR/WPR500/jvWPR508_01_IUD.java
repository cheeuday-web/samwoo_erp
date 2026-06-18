package com.PR.WPR500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/PR/WPR500/jvWPR508_01_IUD")
public class jvWPR508_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
					
					System.out.println(jsonobj);
					
					query = " EXEC SP_WPR508_01_IUD "
							+ "\r\n" + "'" 	+  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 				//사업장
							+ "\r\n" + ",'" +  (String)jsonobj.get("WORKDT_NO").toString().replace("'", "''") + "'" 				//생산지시번호
							+ "\r\n" + ",'" +  (String)jsonobj.get("WORK_CODE").toString().replace("'", "''") + "'" 				//공정코드
							+ "\r\n" + " ," + 	jsonobj.get("WORK_SEQ").toString().replace(",", "") + "" 							//생산지시순번
							+ "\r\n" + " ," + 	jsonobj.get("PROD_SEQ").toString().replace(",", "") + "" 							//생산순번
							+ "\r\n" + ",'" +  (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''") + "'" 				//제품코드
							+ "\r\n" + ",'" +  (String)jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''") + "'" 				//설비코드
							+ "\r\n" + ",'" +  (String)jsonobj.get("PROD_STIME").toString().replace("'", "''") + "'" 				//생산시작시간
							+ "\r\n" + ",'" +  (String)jsonobj.get("PROD_ETIME").toString().replace("'", "''") + "'" 				//생산종료시간
							+ "\r\n" + ",'" +  (String)jsonobj.get("ORDER_FLAG").toString().replace("'", "''") + "'" 				//진행구분
							+ "\r\n" + ",'" +  (String)jsonobj.get("EXPIRATION_DATE").toString().replace("'", "''") + "'" 			//유통기한
							+ "\r\n" + " ," + 	jsonobj.get("WORKORDER_SEQ").toString().replace(",", "") + "" 						//작업순서
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_DATE").toString().replace("'", "''") + "'" 				//입고일
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_CHARGE").toString().replace("'", "''") + "'" 				//입고담당자
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 		//입고창고
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_LOCATION_CODE").toString().replace("'", "''") + "'" 		//입고창고위치
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_LOCATION_DESC").toString().replace("'", "''") + "'" 		//입고창고위치명
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_QTY").toString().replace("'", "''") + "'" 				//입고량
							+ "\r\n" + ",'" +  (String)jsonobj.get("INPUT_LOTNO").toString().replace("'", "''") + "'" 				//입고LOT번호
							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 				//등록자
							+ "\r\n" + ",'" +  (String)jsonobj.get("PROD_WORKER").toString().replace("'", "''") + "'" 				//등록자
							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 			//품목코드
							+ "\r\n" + ",'" +  (String)jsonobj.get("PROD_DESC").toString().replace("'", "''") + "'" 				//비고사항
							+ "\r\n" + ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''") + "'" ;						//수정여부
					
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