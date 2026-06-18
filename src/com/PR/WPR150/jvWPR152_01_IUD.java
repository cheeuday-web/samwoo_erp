/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 수정
 * 파  일  명 : jvWPR152_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 수정 SP
 ***************************************************************************/
package com.PR.WPR150;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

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

import com.CO.WCO100.jvWCO_101_01_IUD;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_01_IUD")
public class jvWPR152_01_IUD extends HttpServlet {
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
					
					String EQUIP_CD = "";			// 관리번호
					if (jsonobj.get("EQUIP_CD") != null) {
						EQUIP_CD = (String) jsonobj.get("EQUIP_CD").toString().replace("'", "''").trim();
					}
					
					String AC_ADMIN_NO = "";		// 회계관리번호
					if (jsonobj.get("AC_ADMIN_NO") != null) {
						AC_ADMIN_NO = (String) jsonobj.get("AC_ADMIN_NO").toString().replace("'", "''").trim();
					}
					
					String EQUIP_NM = "";			// 품명
					if (jsonobj.get("EQUIP_NM") != null) {
						EQUIP_NM = (String) jsonobj.get("EQUIP_NM").toString().replace("'", "''").trim();
					}
					
					String EQUIP_SPEC = "";			// 모델
					if (jsonobj.get("EQUIP_SPEC") != null) {
						EQUIP_SPEC = (String) jsonobj.get("EQUIP_SPEC").toString().replace("'", "''").trim();
					}
					
					String SPEC = "";				// 규격1
					if (jsonobj.get("SPEC") != null) {
						SPEC = (String) jsonobj.get("SPEC").toString().replace("'", "''").trim();
					}
					
					String SPEC2 = "";				// 규격2
					if (jsonobj.get("SPEC2") != null) {
						SPEC2 = (String) jsonobj.get("SPEC2").toString().replace("'", "''").trim();
					}
					
					String PROD_NO = "";			// 제조번호
					if (jsonobj.get("PROD_NO") != null) {
						PROD_NO = (String) jsonobj.get("PROD_NO").toString().replace("'", "''").trim();
					}
					
					String MAK_CUST = "";			// 제조사
					if (jsonobj.get("MAK_CUST") != null) {
						MAK_CUST = (String) jsonobj.get("MAK_CUST").toString().replace("'", "''").trim();
					}
					
					String PUR_CUST = "";			// 구매처
					if (jsonobj.get("PUR_CUST") != null) {
						PUR_CUST = (String) jsonobj.get("PUR_CUST").toString().replace("'", "''").trim();
					}
					
					String PUR_DATE = "";			// 구매일
					if (jsonobj.get("PUR_DATE") != null) {
						PUR_DATE = (String) jsonobj.get("PUR_DATE").toString().replace("'", "''").replaceAll("-", "").trim();
					}
					
					String PROD_DEPT = "";		// 관리사업장
					if (jsonobj.get("PROD_DEPT") != null) {
						PROD_DEPT = (String) jsonobj.get("PROD_DEPT").toString().replace("'", "''").trim();
					}
					
					String USE_DEPT = "";			// 사용부서
					if (jsonobj.get("USE_DEPT") != null) {
						USE_DEPT = (String) jsonobj.get("USE_DEPT").toString().replace("'", "''").trim();
					}
					
					String MNG_DEPT = ""; 			// 관리부서
					if (jsonobj.get("MNG_DEPT") != null) {
						MNG_DEPT = (String) jsonobj.get("MNG_DEPT").toString().replace("'", "''").trim();
					}
					
					String MANAGER1_CODE = "";		// 관리담당자(정)
					if (jsonobj.get("MANAGER1_CODE") != null) {
						MANAGER1_CODE = (String) jsonobj.get("MANAGER1_CODE").toString().replace("'", "''").trim();
					}
					
					String MANAGER2_CODE = "";  	// 관리담당자(부)
					if (jsonobj.get("MANAGER2_CODE") != null) {
						MANAGER2_CODE = (String) jsonobj.get("MANAGER2_CODE").toString().replace("'", "''").trim();
					}
					
//					String LOCATION = "";			// 설치장소
//					if (jsonobj.get("LOCATION") != null) {
//						LOCATION = (String) jsonobj.get("LOCATION").toString().replace("'", "''").trim();
//					}
					
					String SETUP_PLACE_KIND1 = "";			// 설치장소1
					if (jsonobj.get("SETUP_PLACE_KIND1") != null) {
						SETUP_PLACE_KIND1 = (String) jsonobj.get("SETUP_PLACE_KIND1").toString().replace("'", "''").trim();
					}
					
					String SETUP_PLACE_KIND2 = "";			// 설치장소2
					if (jsonobj.get("SETUP_PLACE_KIND2") != null) {
						SETUP_PLACE_KIND2 = (String) jsonobj.get("SETUP_PLACE_KIND2").toString().replace("'", "''").trim();
					}
					
					String SETUP_PLACE_KIND3 = "";			// 설치장소3
					if (jsonobj.get("SETUP_PLACE_KIND3") != null) {
						SETUP_PLACE_KIND3 = (String) jsonobj.get("SETUP_PLACE_KIND3").toString().replace("'", "''").trim();
					}
					
					String USE_AMOUNT_H = "";		// 수량
					if (jsonobj.get("USE_AMOUNT_H") != null) {
						USE_AMOUNT_H = (String) jsonobj.get("USE_AMOUNT_H").toString().replace("'", "''").trim();
					}
					
					String DEFECT_FLAG = "";		// 점검/교정여부
					if (jsonobj.get("DEFECT_FLAG") != null) {
						DEFECT_FLAG = (String) jsonobj.get("DEFECT_FLAG").toString().replace("'", "''").trim();
					}
					
					String PROOF_UNIT = ""; 		// 알람설정여부
					if (jsonobj.get("PROOF_UNIT") != null) {
						PROOF_UNIT = (String) jsonobj.get("PROOF_UNIT").toString().replace("'", "''").trim();
					}
					
					String PROOF_CYCLE = "";		// 알림설정일자
					if (jsonobj.get("PROOF_CYCLE") != null) {
						PROOF_CYCLE = (String) jsonobj.get("PROOF_CYCLE").toString().replace("'", "''").trim();
					}
					
					String PROOF_SDATE = "";		// 반복 시작일
					if (jsonobj.get("PROOF_SDATE") != null) {
						PROOF_SDATE = (String) jsonobj.get("PROOF_SDATE").toString().replace("'", "''").trim();
					}
					
					String PROOF_EDATE = "";		// 반복 종료일
					if (jsonobj.get("PROOF_EDATE") != null) {
						PROOF_EDATE = (String) jsonobj.get("PROOF_EDATE").toString().replace("'", "''").trim();
					}
					
					String COMPANY_CODE = "";		// 관리사업장
					if (jsonobj.get("COMPANY_CODE") != null) {
						COMPANY_CODE = (String) jsonobj.get("COMPANY_CODE").toString().replace("'", "''").trim();
					}
					
					String STATUS_FLAG = "";		// 상태
					if (jsonobj.get("STATUS_FLAG") != null) {
						STATUS_FLAG = (String) jsonobj.get("STATUS_FLAG").toString().replace("'", "''").trim();
					}
					
					String USE_FLAG = "";			// 사용여부
					if (jsonobj.get("USE_FLAG") != null) {
						USE_FLAG = (String) jsonobj.get("USE_FLAG").toString().replace("'", "''").trim();
					}
					
					String EQUIP_KIND = "";			// 대분류
					if (jsonobj.get("EQUIP_KIND") != null) {
						EQUIP_KIND = (String) jsonobj.get("EQUIP_KIND").toString().replace("'", "''").trim();
					}
					
					String EQUIP_KIND2 = "";		// 중분류
					if (jsonobj.get("EQUIP_KIND2") != null) {
						EQUIP_KIND2 = (String) jsonobj.get("EQUIP_KIND2").toString().replace("'", "''").trim();
					}
					
					
					String EQUIP_KIND3 = "";
					if (jsonobj.get("EQUIP_KIND3") != null) {
						EQUIP_KIND3 = (String) jsonobj.get("EQUIP_KIND3").toString().replace("'", "''").trim();
					}
					
					
					String AC_GBN_CODE = "";
					if (jsonobj.get("AC_GBN_CODE") != null) {
						AC_GBN_CODE = (String) jsonobj.get("AC_GBN_CODE").toString().replace("'", "''").trim();
					}
					
					String PUR_AMOUNT = "";
					if (jsonobj.get("PUR_AMOUNT") != null) {
						PUR_AMOUNT = (String) jsonobj.get("PUR_AMOUNT").toString().replace("'", "''").trim();
					}
					
					String PUR_AMOUNT2 = "";
					if (jsonobj.get("PUR_AMOUNT2") != null) {
						PUR_AMOUNT2 = (String) jsonobj.get("PUR_AMOUNT2").toString().replace("'", "''").trim();
					}
					
					String PUR_AMOUNT3 = "";
					if (jsonobj.get("PUR_AMOUNT3") != null) {
						PUR_AMOUNT3 = (String) jsonobj.get("PUR_AMOUNT3").toString().replace("'", "''").trim();
					}
					
					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
						BIGO = (String) jsonobj.get("BIGO").toString().replace("'", "''").trim();
					}
					
					String CONTAINER_CODE = "";
					if (jsonobj.get("CONTAINER_CODE") != null) {
						CONTAINER_CODE = (String) jsonobj.get("CONTAINER_CODE").toString().replace("'", "''").trim();
					}
					String MAKER_COUNTRY_NAME = "";
					if (jsonobj.get("MAKER_COUNTRY_NAME") != null) {
						MAKER_COUNTRY_NAME = (String) jsonobj.get("MAKER_COUNTRY_NAME").toString().replace("'", "''").trim();
					}

					String PROD_WORK_CODE = "";
					if (jsonobj.get("PROD_WORK_CODE") != null) {
						PROD_WORK_CODE = (String) jsonobj.get("PROD_WORK_CODE").toString().replace("'", "''").trim();
					}

					int MOTOR_CNT = 0;		//모터수
					if (jsonobj.get("MOTOR_CNT") != null) {
						MOTOR_CNT = Integer.parseInt( (String) jsonobj.get("MOTOR_CNT").toString().replace("'", "''").trim());
					}
					
					query = "EXEC SP_WPR152_01_IUD " 
							+ "\r\n" + "'"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()	+ "'"
							+ "\r\n" + ",'" +  EQUIP_CD 			+ "'"
							+ "\r\n" + ",'" +  AC_ADMIN_NO 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_NM	 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_SPEC 		+ "'"
							+ "\r\n" + ",'" +  SPEC		 		+ "'"
							+ "\r\n" + ",'" +  SPEC2		 		+ "'"
							+ "\r\n" + ",'" +  PROD_NO	 		+ "'"
							+ "\r\n" + ",'" +  MAK_CUST	 		+ "'"
							+ "\r\n" + ",'" +  PUR_CUST	 		+ "'"
							
							+ "\r\n" + ",'" +  PUR_DATE	 		+ "'"
							+ "\r\n" + ",'" +  PROD_DEPT	 		+ "'"
							+ "\r\n" + ",'" +  USE_DEPT	 		+ "'"
							+ "\r\n" + ",'" +  MNG_DEPT	 		+ "'"
							+ "\r\n" + ",'" +  MANAGER1_CODE		+ "'"
							+ "\r\n" + ",'" +  MANAGER2_CODE		+ "'"
//							+ ",'" +  LOCATION	 		+ "'"
							+ "\r\n" + ",'" +  SETUP_PLACE_KIND1	+ "'"
							+ "\r\n" + ",'" +  SETUP_PLACE_KIND2	+ "'"
							+ "\r\n" + ",'" +  SETUP_PLACE_KIND3	+ "'"							
							+ "\r\n" + ",'" +  USE_AMOUNT_H 		+ "'"
							
							+ "\r\n" + ",'" +  "0" 		+ "'"	// DEFECT_FLAG : 점검/교정 대상여부 -> 임시로 '대상아님' 강제적용
							+ "\r\n" + ",'" +  "" 		+ "'"	// PROOF_UNIT
							+ "\r\n" + ",'" +  "" 		+ "'"	// PROOF_CYCLE
							+ "\r\n" + ",'" +  "" 		+ "'"	// PROOF_SDATE
							+ "\r\n" + ",'" +  "" 		+ "'"	// PROOF_EDATE
							+ "\r\n" + ",'" +  COMPANY_CODE 		+ "'"
							+ "\r\n" + ",'" +  STATUS_FLAG 		+ "'"
							+ "\r\n" + ",'" +  USE_FLAG	 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_KIND 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_KIND2 		+ "'"
							+ "\r\n" + ",'" +  EQUIP_KIND3 		+ "'"
							+ "\r\n" + ",'" +  AC_GBN_CODE 		+ "'"
							+ "\r\n" + ",'" +  PUR_AMOUNT 		+ "'"
							+ "\r\n" + ",'" +  PUR_AMOUNT2 		+ "'"
							+ "\r\n" + ",'" +  PUR_AMOUNT3 		+ "'"

							+ "\r\n" + ",'" +  MAKER_COUNTRY_NAME 	+ "'"
							+ "\r\n" + ",'" +  PROD_WORK_CODE 		+ "'"
							+ "\r\n" + "," +   MOTOR_CNT 			+ ""
							
							+ "\r\n" + ",'" +  BIGO		 		+ "'"
							+ "\r\n" + ",'" + (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''").trim() 	+ "'"
							+ "\r\n" + ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''").trim()	 		+ "'"
	  						+ "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim() 	+ "'"


	  						;
					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		}  catch (Exception e) {
			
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
