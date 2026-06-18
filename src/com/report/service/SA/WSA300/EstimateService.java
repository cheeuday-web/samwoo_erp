package com.report.service.SA.WSA300;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA300.EstimateModel;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class EstimateService {
	DBConnect dbconnect = null;
	String sql = "";

	public EstimateService() {
		dbconnect = new DBConnect();
	}
	
	public EstimateModel WSA305_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		EstimateModel model = new EstimateModel();
		
		try {
			sql = "EXEC SP_WSA305_REPORT_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@ESTIMATE_DATE_FROM='" + (String)request.getParameter("ESTIMATE_DATE_FROM").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ESTIMATE_DATE_TO='" 	+ (String)request.getParameter("ESTIMATE_DATE_TO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EST_APP_DATE_FROM='" 	+ (String)request.getParameter("EST_APP_DATE_FROM").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EST_APP_DATE_TO='" 	+ (String)request.getParameter("EST_APP_DATE_TO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ESTIMATE_NO='" 		+ (String)request.getParameter("ESTIMATE_NO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@CUSTOMER_NAME='" 		+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 		+ "'" 
			;
			
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setESTIMATE_NO(rs.getString("ESTIMATE_NO"));
				model.setSALE_CHARGE_ENG_SNAME(rs.getString("SALE_CHARGE_ENG_NAME"));
				model.setSALE_CHARGE_NAME(rs.getString("DEPART_NAME") + ' ' + rs.getString("SALE_CHARGE_NAME") + ' '+ rs.getString("LEVEL_NAME"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setCUST_CHARGE(rs.getString("CUST_CHARGE"));
				model.setEST_APP_DATE(rs.getString("EST_APP_DATE"));
				model.setPAY_METHOD(rs.getString("PAY_METHOD"));
				model.setVALID_TERM(rs.getString("VALID_TERM"));
				model.setE_MAIL(rs.getString("E_MAIL"));
				model.setVAT_INC_FLAG(rs.getString("VAT_INC_FLAG"));
				model.setFOR_FLAG(rs.getString("FOR_FLAG"));
				model.setTOTAL_AMT(rs.getString("TOTAL_AMT"));
				model.setBIGO1(rs.getString("BIGO"));
				model.setINCORMS(rs.getString("INCOTERMS_NAME"));
				model.setCUR_SYMBOL(rs.getString("CUR_SYMBOL"));
				model.setCUR_NAME(rs.getString("CUR_NAME"));
				
				model.setMYCOMPANY_NAME(rs.getString("MYCOMPANY_NAME"));
				model.setMYCOMPANY_NAME_ENG(rs.getString("MYCOMPANY_NAME_ENG"));
				model.setMYCOMPANY_PRESIDENT(rs.getString("MYCOMPANY_PRESIDENT"));
				model.setMYCOMPANY_PRESIDENT_ENG(rs.getString("MYCOMPANY_PRESIDENT_ENG"));
				model.setMYCOMPANY_ADDRESS(rs.getString("MYCOMPANY_ADDRESS"));
				model.setMYCOMPANY_ADDRESS_ENG(rs.getString("MYCOMPANY_ADDRESS_ENG"));
				model.setMYCOMPANY_TELEPHONE(rs.getString("MYCOMPANY_TELEPHONE"));
				model.setMYCOMPANY_TELEPHONE_ENG(rs.getString("MYCOMPANY_TELEPHONE_ENG"));
				model.setMYCOMPANY_FACSIMILE(rs.getString("MYCOMPANY_FACSIMILE"));
				model.setMYCOMPANY_FACSIMILE_ENG(rs.getString("MYCOMPANY_FACSIMILE_ENG"));
				model.setMYCOMPANY_HOMEPAGE(rs.getString("MYCOMPANY_HOMEPAGE"));

			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}

	public ArrayList<EstimateModel> WSA305_02_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<EstimateModel> alist = new ArrayList<EstimateModel>();
		try {
			 sql = "EXEC SP_WSA305_02_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ESTIMATE_NO='" 		+ (String)request.getParameter("ESTIMATE_NO").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@ESTIMATE_HISTNO='" 	+ (String)request.getParameter("ESTIMATE_HISTNO").toString().trim().replace("'", "''") 	+ "'"  
			;
			 
			log.info(sql);
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				EstimateModel model = new EstimateModel();				
				model.setITEM_NAME(rs.getString("ITEM_NAME"));
				model.setITEM_SPEC(rs.getString("ITEM_SPEC"));
				model.setITEM_UNIT(rs.getString("ITEM_UNIT"));
				model.setESTIMATE_QTY(rs.getString("ESTIMATE_QTY"));
				model.setESTIMATE_UPRICE(rs.getString("ESTIMATE_UPRICE"));
				model.setESTIMATE_AMOUNT(rs.getString("ESTIMATE_AMOUNT"));
				model.setBIGO2(rs.getString("BIGO"));
				
				alist.add(model);
				
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		
		return alist;
	}
	
}
