package com.QC.WQC330;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONObject;

@WebServlet("/com/QC/WQC330/jvWQC335_01_IUD")
public class jvWQC335_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;
		
		JSONObject tempJson = new JSONObject();
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			//등록별 구분값 (1,2,3,4)
			String REG_OPT = (String)request.getParameter("REG_OPT").toString().trim().replace("'", "''");

			//공통 적용 정보
			String STATUS_FLAG = "";	if (request.getParameter("STATUS_FLAG") != null) {STATUS_FLAG = (String)request.getParameter("STATUS_FLAG").toString().trim().replace("'", "''");}
			String INCOM_FLAG = "0"; 	if (request.getParameter("INCOM_FLAG") != null) {INCOM_FLAG = ((Boolean.valueOf(request.getParameter("INCOM_FLAG"))) ? "1" : "0");}
			
			// 1-접수등록
			String INCONGRUITY_REQ_NO = ""; if (request.getParameter("INCONGRUITY_REQ_NO") != null) {INCONGRUITY_REQ_NO = (String)request.getParameter("INCONGRUITY_REQ_NO").toString().trim().replace("'", "''");}
			String REQ_TIME = ""; 			if (request.getParameter("REQ_TIME") != null) {REQ_TIME = (String)request.getParameter("REQ_TIME").toString().trim().replace("-", "");}
			String PLANT_CODE = ""; 		if (request.getParameter("PLANT_CODE") != null) {PLANT_CODE = (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''");}
			String LINK_GBN = ""; 			if (request.getParameter("LINK_GBN") != null) {LINK_GBN = (String)request.getParameter("LINK_GBN").toString().trim().replace("'", "''");}
			String LINK_NO = ""; 			if (request.getParameter("LINK_NO") != null) {LINK_NO = (String)request.getParameter("LINK_NO").toString().trim().replace("'", "''");}
			String PARENT_SNO = ""; 		if (request.getParameter("PARENT_SNO") != null) {PARENT_SNO = (String)request.getParameter("PARENT_SNO").toString().trim().replace("'", "''");}
			String PARENT_ITEM_CODE = ""; 	if (request.getParameter("PARENT_ITEM_CODE") != null) {PARENT_ITEM_CODE = (String)request.getParameter("PARENT_ITEM_CODE").toString().trim().replace("'", "''");}
			String MODULE_ITEM_CODE = ""; 	if (request.getParameter("MODULE_ITEM_CODE") != null) {MODULE_ITEM_CODE = (String)request.getParameter("MODULE_ITEM_CODE").toString().trim().replace("'", "''");}
			String TARGET_SNO = ""; 		if (request.getParameter("TARGET_SNO") != null) {TARGET_SNO = (String)request.getParameter("TARGET_SNO").toString().trim().replace("'", "''");}
			String TARGET_ITEM_CODE = ""; 	if (request.getParameter("TARGET_ITEM_CODE") != null) {TARGET_ITEM_CODE = (String)request.getParameter("TARGET_ITEM_CODE").toString().trim().replace("'", "''");}
			String REQ_TXT = ""; 			if (request.getParameter("REQ_TXT") != null) {REQ_TXT = (String)request.getParameter("REQ_TXT").toString().trim().replace("'", "''");}
			String PLAN_DEPT = ""; 			if (request.getParameter("PLAN_DEPT") != null) {PLAN_DEPT = (String)request.getParameter("PLAN_DEPT").toString().trim().replace("'", "''");}
			String INCON_GBN1 = ""; 		if (request.getParameter("INCON_GBN1") != null) {INCON_GBN1 = (String)request.getParameter("INCON_GBN1").toString().trim().replace("'", "''");}
			String INCON_GBN2 = ""; 		if (request.getParameter("INCON_GBN2") != null) {INCON_GBN2 = (String)request.getParameter("INCON_GBN2").toString().trim().replace("'", "''");}
			String ISSUE_QTY = "0"; 		if (request.getParameter("ISSUE_QTY") != null) {ISSUE_QTY = (String)request.getParameter("ISSUE_QTY").toString().trim().replace("'", "''");}
			String TOT_QTY = "0"; 			if (request.getParameter("TOT_QTY") != null) {TOT_QTY = (String)request.getParameter("TOT_QTY").toString().trim().replace("'", "''");}
			String NG_PER = "0"; 			if (request.getParameter("NG_PER") != null) {NG_PER = (String)request.getParameter("NG_PER").toString().trim().replace("'", "''");}
			
			// 2-조치등록
			String PLAN_CHARGE = ""; 		if (request.getParameter("PLAN_CHARGE") != null) {PLAN_CHARGE = (String)request.getParameter("PLAN_CHARGE").toString().trim().replace("'", "''");}
			String D3MANUFACTORY = ""; 		if (request.getParameter("D3MANUFACTORY") != null) {D3MANUFACTORY = (String)request.getParameter("D3MANUFACTORY").toString().trim().replace("'", "''");}
			String D3CONFIRM = ""; 			if (request.getParameter("D3CONFIRM") != null) {D3CONFIRM = (String)request.getParameter("D3CONFIRM").toString().trim().replace("'", "''");}
			String D3SOLUTION = ""; 		if (request.getParameter("D3SOLUTION") != null) {D3SOLUTION = (String)request.getParameter("D3SOLUTION").toString().trim().replace("'", "''");}
			String ACTION_RECEIVE_DATE = ""; if (request.getParameter("ACTION_RECEIVE_DATE") != null) {ACTION_RECEIVE_DATE = (String)request.getParameter("ACTION_RECEIVE_DATE").toString().trim().replace("-", "");}
			String D3CAUSE = ""; 			if (request.getParameter("D3CAUSE") != null) {D3CAUSE = (String)request.getParameter("D3CAUSE").toString().trim().replace("'", "''");}
			
			// 3-개선등록
			String ACTION_SCALE = ""; 		if (request.getParameter("ACTION_SCALE") != null) {ACTION_SCALE = (String)request.getParameter("ACTION_SCALE").toString().trim().replace("'", "''");}
			String ACTION_FINAL_DATE = ""; 	if (request.getParameter("ACTION_FINAL_DATE") != null) {ACTION_FINAL_DATE = (String)request.getParameter("ACTION_FINAL_DATE").toString().trim().replace("-", "");}
			String REPEAT_FLAG = ""; 		if (request.getParameter("REPEAT_FLAG") != null) {REPEAT_FLAG = (String)request.getParameter("REPEAT_FLAG").toString().trim().replace("'", "''");}
			String ACTION_CHARGE = ""; 		if (request.getParameter("ACTION_CHARGE") != null) {ACTION_CHARGE = (String)request.getParameter("ACTION_CHARGE").toString().trim().replace("'", "''");}
			String CLEAR_INPUT_DATE = ""; 	if (request.getParameter("CLEAR_INPUT_DATE") != null) {CLEAR_INPUT_DATE = (String)request.getParameter("CLEAR_INPUT_DATE").toString().trim().replace("-", "");}
			String BASIC_CAUSE_TXT = ""; 	if (request.getParameter("BASIC_CAUSE_TXT") != null) {BASIC_CAUSE_TXT = (String)request.getParameter("BASIC_CAUSE_TXT").toString().trim().replace("'", "''");}
			String LEAK_CAUSE_TXT = ""; 	if (request.getParameter("LEAK_CAUSE_TXT") != null) {LEAK_CAUSE_TXT = (String)request.getParameter("LEAK_CAUSE_TXT").toString().trim().replace("'", "''");}
			String MEASURE_LEAK_CAUSE_TXT = ""; if (request.getParameter("MEASURE_LEAK_CAUSE_TXT") != null) {MEASURE_LEAK_CAUSE_TXT = (String)request.getParameter("MEASURE_LEAK_CAUSE_TXT").toString().trim().replace("'", "''");}
			
			// 4-승인등록
			String ACTION_CONFIRM_DATE = ""; if (request.getParameter("ACTION_CONFIRM_DATE") != null) {ACTION_CONFIRM_DATE = (String)request.getParameter("ACTION_CONFIRM_DATE").toString().trim().replace("-", "");}
			String CONFIRM_CHARGE = ""; 	if (request.getParameter("CONFIRM_CHARGE") != null) {CONFIRM_CHARGE = (String)request.getParameter("CONFIRM_CHARGE").toString().trim().replace("'", "''");}
			
			//메인테이블 저장
			String sql  = "EXEC SP_WQC335_01_IUD " 
						+ " '" + REG_OPT + "'"
						
						+ ",'" + STATUS_FLAG + "'"
						+ ",'" + INCOM_FLAG + "'"
						
						+ ",'" + INCONGRUITY_REQ_NO + "'"
						+ ",'" + REQ_TIME + "'"
						+ ",'" + PLANT_CODE + "'"
						+ ",'" + LINK_GBN + "'"
						+ ",'" + LINK_NO + "'"
						+ ",'" + PARENT_SNO + "'"
						+ ",'" + PARENT_ITEM_CODE + "'"
						+ ",'" + MODULE_ITEM_CODE + "'"
						+ ",'" + TARGET_SNO + "'"
						+ ",'" + TARGET_ITEM_CODE + "'"
						+ ",'" + REQ_TXT + "'"
						+ ",'" + PLAN_DEPT + "'"
						+ ",'" + INCON_GBN1 + "'"
						+ ",'" + INCON_GBN2 + "'"
						+ ",'" + ISSUE_QTY + "'"
						+ ",'" + TOT_QTY + "'"
						+ ",'" + NG_PER + "'"
						
						+ ",'" + PLAN_CHARGE + "'"
						+ ",'" + D3MANUFACTORY + "'"
						+ ",'" + D3CONFIRM + "'"
						+ ",'" + D3SOLUTION + "'"
						+ ",'" + ACTION_RECEIVE_DATE + "'"
						+ ",'" + D3CAUSE + "'"
						
						+ ",'" + ACTION_SCALE + "'"
						+ ",'" + ACTION_FINAL_DATE + "'"
						+ ",'" + REPEAT_FLAG + "'"
						+ ",'" + ACTION_CHARGE + "'"
						+ ",'" + CLEAR_INPUT_DATE + "'"
						+ ",'" + BASIC_CAUSE_TXT + "'"
						+ ",'" + LEAK_CAUSE_TXT + "'"
						+ ",'" + MEASURE_LEAK_CAUSE_TXT + "'"
						
						+ ",'" + ACTION_CONFIRM_DATE + "'"
						+ ",'" + CONFIRM_CHARGE + "'"
						+ ",'" + (String)request.getParameter("CUR_OPMAN_CODE").toString().trim().replace("'", "''") + "'"
						+ ",'" + (String)request.getParameter("IUD").toString().trim().replace("'", "''") + "'"
						;
					
			
			System.out.println(sql);
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("INCONGRUITY_REQ_NO", rs.getObject("INCONGRUITY_REQ_NO"));
			}

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");

			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}
