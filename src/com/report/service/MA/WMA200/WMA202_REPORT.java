package com.report.service.MA.WMA200;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.util.DBClose;
import com.util.DBConnect;
import com.report.model.MA.WMA200.WMA202_MODEL;
import com.report.model.SA.WSA300.WSA311Model;

import lombok.extern.log4j.Log4j2;

public class WMA202_REPORT {
	DBConnect dbconnect = null;
	String sql = "";

	public WMA202_REPORT() {
		dbconnect = new DBConnect();
	}
	
//	public ArrayList<WMA202_MODEL> SP_WMA202_PRT_MAIN(String FACTORY_CODE, String ORDER_NO, String EMPLOYEE_NO) {
	public WMA202_MODEL SP_WMA202_PRT_MAIN(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

//		ArrayList<WMA202_MODEL> alist = new ArrayList<WMA202_MODEL>();
		WMA202_MODEL model = new WMA202_MODEL();
		try {
			sql = "EXEC SP_WMA202_PRT_MAIN " 
					+ "\r\n"+ "'" +  (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," 
					+ "\r\n"+ "'" +(String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") + "',"
					+ "\r\n"+ "'" +(String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
					;
			
			System.out.println(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
//				System.out.println(rs.getString("CUSTOMER_NAME"));	
//				System.out.println(rs.getString("ORDER_NO"));
//				System.out.println(rs.getString("ORDER_DATE"));
//				System.out.println(rs.getString("TEL"));
//				System.out.println(rs.getString("FAX"));
//				System.out.println("------------------------------------");
//				System.out.println(rs.getString("SETTLE_COND_NAME"));
//				System.out.println(rs.getString("ORDER_TOTAL_AMT"));
//				System.out.println(rs.getString("GETSPOT"));
//				System.out.println(rs.getString("PRESIDENT_NAME"));
//				System.out.println(rs.getString("REFERENCE"));
//				System.out.println("------------------------------------");
//				System.out.println(rs.getString("OPMAN_NAME"));
//				System.out.println(rs.getString("CHARGE_NAME"));
//				System.out.println(rs.getString("CURRENCY_NAME"));
//				System.out.println(rs.getString("ORDER_DEPT_NAME"));
//				System.out.println(rs.getString("BIOCONTRACT_NAME"));
//				System.out.println("------------------------------------");
//				System.out.println(rs.getString("BIOCONTRACT"));
//				System.out.println(rs.getString("ADDRESS_ORI"));
//				System.out.println(rs.getString("FAX_ORI"));
//				System.out.println(rs.getString("TELEPHONE_NO_ORI"));
//				System.out.println(rs.getString("CUSTOMER_NAME_ORI"));
				
				
				model.setORDER_NO(rs.getString("ORDER_NO"));
				model.setORDER_DATE(rs.getString("ORDER_DATE"));
				model.setORDER_DEPT_CODE(rs.getString("ORDER_DEPT_CODE"));
				model.setORDER_DEPT_NAME(rs.getString("ORDER_DEPT_NAME"));
				model.setORDER_EMP_CODE(rs.getString("ORDER_EMP_CODE"));
				model.setORDER_EMP_NAME(rs.getString("ORDER_EMP_NAME"));
				model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setCUST_CHARGE_NAME   (rs.getString("CUST_CHARGE_NAME"));
				model.setBIOCONTRACT(rs.getString("BIOCONTRACT"));
				model.setBIOCONTRACT_NAME   (rs.getString("BIOCONTRACT_NAME"));
				model.setSETTLE_COND_NAME   (rs.getString("SETTLE_COND_NAME"));
				model.setTEL(rs.getString("TEL"));
				model.setFAX(rs.getString("FAX"));
				model.setADDRESS(rs.getString("ADDRESS"));
				model.setFACTORY_NAME(rs.getString("FACTORY_NAME"));
				model.setORDER_AMT_MAIN(rs.getDouble("ORDER_AMT_MAIN"));
				model.setORDER_FAMT_MAIN(rs.getDouble("ORDER_FAMT_MAIN"));
				model.setORDER_VAT_AMT_MAIN(rs.getDouble("ORDER_VAT_AMT_MAIN"));
				model.setORDER_TOTAL_AMT(rs.getDouble("ORDER_TOTAL_AMT"));
				model.setORDER_TOTAL_AMT_KOR(rs.getString("ORDER_TOTAL_AMT_KOR"));
				model.setREFERENCE(rs.getString("REFERENCE"));
				
				
//				alist.add(MODEL);
			}
		} catch (Exception e) {
			
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}
	
//	public ArrayList<WMA202_MODEL> SP_WMA202_PRT_DETAIL(String FACTORY_CODE, String ORDER_NO, String EMPLOYEE_NO) {
	public ArrayList<WMA202_MODEL> SP_WMA202_PRT_DETAIL(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WMA202_MODEL> alist = new ArrayList<WMA202_MODEL>();

		try {
			sql = "EXEC SP_WMA202_PRT_DETAIL "
					+ "\r\n"+ "'" +  (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," 
					+ "\r\n"+ "'" +(String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") + "',"
					+ "\r\n"+ "'" +(String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
					;			
			
//					+ FACTORY_CODE + "','" 
//					+ ORDER_NO + "','" 
//					+ EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
//			rs.last();    // 마지막 레코드로 이동
//			System.out.println(rs.getRow());
//			rs.first();    // 마지막 레코드로 이동
			
			while (rs.next()) {
				
				WMA202_MODEL MODEL = new WMA202_MODEL();

				MODEL.setMATERIAL_CODE(rs.getString("MATERIAL_CODE"));
				MODEL.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				MODEL.setMATERIAL_SPEC(rs.getString("MATERIAL_SPEC"));
				MODEL.setUNIT_NAME(rs.getString("UNIT_NAME")); 
				MODEL.setORDER_QTY(rs.getFloat("ORDER_QTY"));
				MODEL.setORDER_UPRICE(rs.getBigDecimal("ORDER_UPRICE").doubleValue());
				MODEL.setORDER_AMOUNT(rs.getDouble("ORDER_AMOUNT"));
				MODEL.setORDER_VAT_AMT(rs.getDouble("ORDER_VAT_AMT"));				

				MODEL.setROHS_FLAG_NAME(rs.getString("ROHS_FLAG_NAME"));
				MODEL.setORDER_DATE(rs.getString("ORDER_DATE"));
				
				alist.add(MODEL);
			}
		} catch (Exception e) {
			
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return alist;
	}	
	
}
