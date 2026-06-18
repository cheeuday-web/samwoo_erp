package com.report.service.PR.WPR200;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.PR.WPR200.WPR204_MODEL;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class WPR204_REPORT {
	DBConnect dbconnect = null;

	public WPR204_REPORT() {
		dbconnect = new DBConnect();
	}
	
	public WPR204_MODEL SP_WPR204_PRT_MAIN(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		WPR204_MODEL model = new WPR204_MODEL();
		
		try {
			
			String sql = "EXEC SP_WPR204_PRT_MAIN " 
			+ "\r\n"+ "'" + sanitize(request.getParameter("FACTORY_CODE")) 		+ "'," 
			+ "\r\n"+ "'" + sanitize(request.getParameter("ORDER_NO")) 			+ "',"
			+ "\r\n"+ "'" + sanitize(request.getParameter("EMPLOYEE_NO")) 		+ "'" 
			;

			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setORDER_NO(sanitize(rs.getString("ORDER_NO")));
				model.setORDER_DATE(sanitize(rs.getString("ORDER_DATE")));
				model.setORDER_DEPT_CODE(sanitize(rs.getString("ORDER_DEPT_CODE")));
				model.setORDER_DEPT_NAME(sanitize(rs.getString("ORDER_DEPT_NAME")));
				model.setORDER_EMP_CODE(sanitize(rs.getString("ORDER_EMP_CODE")));
				model.setORDER_EMP_NAME(sanitize(rs.getString("ORDER_EMP_NAME")));
				model.setCUSTOMER_CODE(sanitize(rs.getString("CUSTOMER_CODE")));
				model.setCUSTOMER_NAME(sanitize(rs.getString("CUSTOMER_NAME")));
				model.setCUST_CHARGE_NAME(sanitize(rs.getString("CUST_CHARGE_NAME")));
				model.setBIOCONTRACT(sanitize(rs.getString("BIOCONTRACT")));
				model.setBIOCONTRACT_NAME(sanitize(rs.getString("BIOCONTRACT_NAME")));
				model.setSETTLE_COND_NAME(sanitize(rs.getString("SETTLE_COND_NAME")));
				model.setTEL(sanitize(rs.getString("TEL")));
				model.setFAX(sanitize(rs.getString("FAX")));
				model.setADDRESS(sanitize(rs.getString("ADDRESS")));
				model.setFACTORY_NAME(sanitize(rs.getString("FACTORY_NAME")));
				model.setORDER_AMT_MAIN(sanitize(rs.getString("ORDER_AMT_MAIN")));
				model.setORDER_FAMT_MAIN(sanitize(rs.getString("ORDER_FAMT_MAIN")));
				model.setORDER_VAT_AMT_MAIN(sanitize(rs.getString("ORDER_VAT_AMT_MAIN")));
				model.setORDER_TOTAL_AMT(sanitize(rs.getString("ORDER_TOTAL_AMT")));
				model.setORDER_TOTAL_AMT_KOR(sanitize(rs.getString("ORDER_TOTAL_AMT_KOR")));
				model.setREFERENCE(sanitize(rs.getString("REFERENCE")));
			}
		} catch (Exception e) {
			log.info("Error occurred: ", e);
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}
	
	public ArrayList<WPR204_MODEL> SP_WPR204_PRT_DETAIL(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WPR204_MODEL> alist = new ArrayList<WPR204_MODEL>();

		try {
			
			String sql = "EXEC SP_WPR204_PRT_DETAIL "
			+ "\r\n"+ "'" + sanitize(request.getParameter("FACTORY_CODE")) 		+ "'," 
			+ "\r\n"+ "'" + sanitize(request.getParameter("ORDER_NO")) 			+ "',"
			+ "\r\n"+ "'" + sanitize(request.getParameter("EMPLOYEE_NO")) 		+ "'" 
			;			

			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				
				WPR204_MODEL MODEL = new WPR204_MODEL();

				MODEL.setMATERIAL_CODE(sanitize(rs.getString("MATERIAL_CODE")));
				MODEL.setMATERIAL_NAME(sanitize(rs.getString("MATERIAL_NAME")));
				MODEL.setMATERIAL_SPEC(sanitize(rs.getString("MATERIAL_SPEC")));
				MODEL.setUNIT_NAME(sanitize(rs.getString("UNIT_NAME"))); 
				MODEL.setORDER_QTY(sanitize(rs.getString("ORDER_QTY")));
				MODEL.setORDER_UPRICE(sanitize(rs.getString("ORDER_UPRICE")));
				MODEL.setORDER_AMOUNT(sanitize(rs.getString("ORDER_AMOUNT")));
//				MODEL.setORDER_VAT_AMT(rs.getInt("ORDER_VAT_AMT"));			
				MODEL.setROHS_FLAG_NAME(sanitize(rs.getString("ROHS_FLAG_NAME")));
				MODEL.setORDER_DATE(sanitize(rs.getString("ORDER_DATE")));
				
				alist.add(MODEL);
			}
		} catch (Exception e) {
			log.info("Error occurred: ", e);
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return alist;
	}	

    // SQL 인젝션 방지 및 특수 문자 처리
    private String sanitize(String input) {
        return input == null ? "" : input.trim().replace("'", "''");
    }
}
