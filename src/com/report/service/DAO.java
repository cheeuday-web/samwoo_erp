package com.report.service;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.MODEL;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class DAO {
	DBConnect dbconnect = null;
	String sql = "";

	public DAO() {
		dbconnect = new DBConnect();
	}
	
	public ArrayList<MODEL> REPORT_01_LIST(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA101_REPORT_01_LIST '" 
					+ request.getParameter("EA_EXE_ID") + "','" 
					+ request.getParameter("EABUS_NO") + "'";
			
			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setEA_EXE_ID(rs.getString(1));
				MODEL.setEA_TITLE(rs.getString(2));
				MODEL.setTWF_DATE(rs.getString(4));
				MODEL.setREG_MAN_NAME(rs.getString(13));
				MODEL.setTXT_CNT(rs.getString(10));
				MODEL.setCODE_NAME(rs.getString(3));
				MODEL.setAFTER_TWF_TIME(rs.getString(16));
				MODEL.setAFTER_CNT(rs.getString(15));
				MODEL.setEA_LOCKED_FLAG(rs.getString(17));
				alist.add(MODEL);
			}
		} 
		catch (Exception e) {
			log.info(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_WEB_FrmEA131_00_LIST(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA131_01_Window_LIST" 
			+ "\r\n"  + "@EA_EXE_ID='" 		+ (String)request.getParameter("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
			;

			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setEA_EXE_ID(rs.getString("EA_EXE_ID"));
				MODEL.setEA_TITLE(rs.getString("EA_TITLE"));
				MODEL.setTWF_DATE(rs.getString("TWF_DATE"));
				MODEL.setREG_MAN_NAME(rs.getString("REG_MAN_NAME"));
				MODEL.setTXT_CNT(rs.getString("TXT_CNT"));
//				MODEL.setCODE_NAME(rs.getString());
				MODEL.setFROM_DATE(rs.getString("FROM_DATE"));
				MODEL.setFROM_TIME(rs.getString("FROM_TIME"));
				MODEL.setTO_DATE(rs.getString("TO_DATE"));
				MODEL.setTO_TIME(rs.getString("TO_TIME"));
				
				alist.add(MODEL);
			}
		} catch (Exception e) {
			log.info(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_WEB_FrmEA131_05_LIST(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_STORE_FUNCTION_TEA201_01_LIST '" + request.getParameter("EA_EXE_ID") + "'";

			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(10));
				MODEL.setParam2(rs.getString(3));
				MODEL.setParam3(rs.getString(7));
				MODEL.setParam4(rs.getString(4));
				MODEL.setParam5(rs.getString(5));
				MODEL.setParam6(rs.getString(11));
				MODEL.setParam7(rs.getString(9));

				MODEL.setParam8(rs.getString("EMP_CODE"));
				MODEL.setParam9(rs.getString("DEPT_NAME"));
				MODEL.setParam10(rs.getString("LEVEL_NAME"));
				MODEL.setParam11(rs.getString("HANDPHONE_NO"));
				
				alist.add(MODEL);
			}
		} catch (Exception e) {
			log.info(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_WEB_FrmEA104_00_LIST(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA104_00_LIST" 
			+ "\r\n"  + "@PAYNO='" 		+ (String)request.getParameter("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@FACTORY_CODE='" 	+ "000001" 																				+ "',"
			+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
			;

			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString("PAYNO"));
				MODEL.setParam2(rs.getString("TITLE_NAME"));
				MODEL.setParam3(rs.getString("STATUS_GBN_NAME"));
				MODEL.setParam4(rs.getString("REGDATE"));
				MODEL.setParam5(rs.getString("REGEMP_NAME"));
				MODEL.setParam6(rs.getString("REGDEPT_NAME"));
				MODEL.setParam7(rs.getString("PAYDATE"));
				MODEL.setParam8(rs.getString("PAYAMT"));
				MODEL.setParam9(rs.getString("AC_DATE"));
				MODEL.setParam10(rs.getString("AC_AMOUNT"));
				MODEL.setParam11(rs.getString("BANK_NAME"));
				MODEL.setParam12(rs.getString("BANK_ACCOUNT"));
				MODEL.setParam13(rs.getString("ACCOUNT_OWNER"));
				MODEL.setParam14(rs.getString("CUSTOMER_NAME"));
				MODEL.setParam15(rs.getString("BIGO"));
				alist.add(MODEL);
			}
		} catch (Exception e) {
			log.info(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}

	public ArrayList<MODEL> SP_WEB_FrmEA104_05_LIST(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA104_05_LIST" 
			+ "\r\n"  + "@PAYNO='" 		+ (String)request.getParameter("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@FACTORY_CODE='" 	+ "000001" 																				+ "'"
			;

			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString("PAYSEQ"));
				MODEL.setParam2(rs.getString("USEDATE"));
				MODEL.setParam3(rs.getString("ACT_NAME"));
				MODEL.setParam4(rs.getString("AMOUNT"));
				MODEL.setParam5(rs.getString("CURRENCY_NAME"));
				MODEL.setParam6(rs.getString("CURRENCY_RATE"));
				MODEL.setParam7(rs.getString("FOR_AMOUNT"));
				MODEL.setParam8(rs.getString("COPORATE_CARD_FLAG"));
				MODEL.setParam9(rs.getString("JUKYO"));
				MODEL.setParam10(rs.getString("USE_EMP_NAME"));
				MODEL.setParam11(rs.getString("USE_DEPT_NAME"));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}

	// payment line
	public ArrayList<MODEL> REPORT_01_LIST_EXE(ServletRequest request, ServletContext sc, String muldecFlag) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA101_REPORT_02_EXE_LIST_JSP '" 
				+ request.getParameter("EA_EXE_ID") + "','" 
				+ request.getParameter("EABUS_NO") + "','" 
				+ muldecFlag + "'";
			
			log.info(sql);
			
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(1));
				MODEL.setParam2(rs.getString(2));
				MODEL.setParam3(rs.getString(3));
				MODEL.setParam4(rs.getString(4));
				MODEL.setParam5(rs.getString(5));
				MODEL.setParam6(rs.getString(6));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_WEB_FrmEA101_07_LIST(String EA_EXE_ID, String EABUS_NO,  String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA101_07_LIST '" + EA_EXE_ID + "','" + EABUS_NO + "','" + EMPLOYEE_NO + "'";
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(2));
				MODEL.setParam2(rs.getString(3));
				MODEL.setParam3(rs.getString(6));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	
	public ArrayList<MODEL> SP_WEB_FrmEA101_Window_06_LIST(String EA_EXE_ID, String EABUS_NO,  String EMPLOYEE_NO, String GBN_CODE) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmEA101_Window_06_LIST '" + EA_EXE_ID + "','" + EABUS_NO + "','" + GBN_CODE + "','" + EMPLOYEE_NO + "'";
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(2));
				MODEL.setParam2(rs.getString(10));
				MODEL.setParam3(rs.getString(14));
				MODEL.setParam4(rs.getString(9));
				MODEL.setParam5(rs.getString(6));
				MODEL.setParam6(rs.getString(12));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_WEB_FrmBP115_00_LIST(String EA_EXE_ID) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "EXEC SP_WEB_FrmBP115_00_LIST '" + EA_EXE_ID + "'";
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setEA_EXE_ID(rs.getString(1));
				MODEL.setEA_TITLE(rs.getString(2));
				MODEL.setTWF_DATE(rs.getString(4));
				MODEL.setREG_MAN_NAME(rs.getString(8));
				MODEL.setTXT_CNT(rs.getString(6));
				MODEL.setCODE_NAME(rs.getString(11));
			    alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	
	
	public ArrayList<MODEL> SP_WEB_FrmBP115_04_LIST(String EA_EXE_ID) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "SP_WEB_FrmBP115_04_LIST '" + EA_EXE_ID + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(2));
				MODEL.setParam2(rs.getString(3));
				MODEL.setParam3(rs.getString(6));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(1));
				MODEL.setParam2(rs.getString(2));
				MODEL.setParam3(rs.getString(3));
				MODEL.setParam4(rs.getString(4));
				MODEL.setParam5(rs.getString(5));
				MODEL.setParam6(rs.getString(6));
				MODEL.setParam7(rs.getString(7));
				MODEL.setParam8(rs.getString(8));
				MODEL.setParam9(rs.getString(9));
				MODEL.setParam10(rs.getString(10));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public ArrayList<MODEL> SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2 '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();				
				MODEL.setParam1(rs.getString(1));
				MODEL.setParam2(rs.getString(2));
				MODEL.setParam3(rs.getString(3));
				MODEL.setParam4(rs.getString(4));
				MODEL.setParam5(rs.getString(5));
				MODEL.setParam6(rs.getString(6));
				MODEL.setParam7(rs.getString(7));
				MODEL.setParam8(rs.getString(8));
				MODEL.setParam9(rs.getString(9));
				MODEL.setParam10(rs.getString(10));
				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public void SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
	}
	
	public void SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD2(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD2 '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
	}
	
	public ArrayList<MODEL> SP_VIEW_IDCARD_PRT(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<MODEL> alist = new ArrayList<MODEL>();

		try {
			sql = "SP_VIEW_IDCARD_PRT '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				MODEL MODEL = new MODEL();	
				
				MODEL.setParam1(rs.getString(1));
				MODEL.setParam2(rs.getString(2));
				MODEL.setParam3(rs.getString(3));
				MODEL.setParam4(rs.getString(4));
				MODEL.setParam5(rs.getString(5));

				alist.add(MODEL);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	public void SP_VIEW_IDCARD_PRT_DELETE(String EMPLOYEE_NO) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		try {
			sql = "SP_VIEW_IDCARD_PRT_DELETE '" + EMPLOYEE_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
	}
}

