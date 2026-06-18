package com.report.service.SRM;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SRM.OrderDetailsModel;
import com.util.DBClose;
import com.util.DBConnect;

public class OrderDetailsService {	
	DBConnect dbconnect = null;
	String sql = "";

	public OrderDetailsService() {
		dbconnect = new DBConnect();
	}
	
	public OrderDetailsModel WMA302_01_MainService(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		OrderDetailsModel model = new OrderDetailsModel();
		try {
			sql =  "EXEC SP_WMA302_01_SERVICE_SUB '" 
					+ request.getParameter("SYS_ID") + "','"  
					+  request.getParameter("LANG_CD") + "','" 
					+  request.getParameter("COMP_CD") + "','" 
					+  request.getParameter("PO_NO")+"'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
		
				model.setPO_NO(rs.getString("PO_NO"));
				model.setBIZ_REG_NO(rs.getString("BIZ_REG_NO"));
				model.setORG_NM_LOC(rs.getString("ORG_NM_LOC"));
				      
				model.setPHONE_NO(rs.getString("PHONE_NO"));
				model.setUSR_NM(rs.getString("USR_NM"));
				model.setPO_CRE_DATE(rs.getString("PO_CRE_DATE"));
				model.setVD_NM_LOC(rs.getString("VD_NM_LOC"));
				model.setVD_REG_NO(rs.getString("VD_REG_NO"));		
				model.setCHR_NM(rs.getString("CHR_NM"));		
				model.setFAX_NO1(rs.getString("FAX_NO1"));		
				model.setPHONE_NO(rs.getString("PHONE_NO"));	
				model.setDTL_CD_NM(rs.getString("DTL_CD_NM"));	
				model.setITEM_AMT(rs.getString("ITEM_AMT"));	
				model.setITEM_VAT_AMT(rs.getString("ITEM_VAT_AMT"));	
				model.setTOTAL_AMT(rs.getString("TOTAL_AMT"));	
				model.setPLAN_DATE(rs.getString("PLAN_DATE"));	
				model.setDTL_CD_NM(rs.getString("DTL_CD_NM"));	
				model.setADRESS1(rs.getString("ADRESS1"));	
				model.setFAX_NO1(rs.getString("FAX_NO1"));	
				model.setADRESS2(rs.getString("ADRESS2"));	
				
				model.setFAX_NO2(rs.getString("FAX_NO2"));	
				model.setPHONE_NO2(rs.getString("PHONE_NO2"));	
				model.setDTL_CD_NM2(rs.getString("DTL_CD_NM2"));	

				model.setINCOME(rs.getString("DELY_TERMS_CD"));	

				model.setReceiptDate(rs.getString("RECEIPT_DATE"));	
			}         
			}
		
		 catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return model;
	}	
	
	
	public ArrayList<OrderDetailsModel> WMA302_01_SubService(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<OrderDetailsModel> alist = new ArrayList<OrderDetailsModel>();
		
		
		try {
			sql =  "EXEC SP_WMA302_01_SERVICE '" 
					+ request.getParameter("SYS_ID") + "','"  
					+  request.getParameter("LANG_CD") + "','" 
					+  request.getParameter("COMP_CD") + "','" 
					+  request.getParameter("PO_NO")+"'";
				
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				OrderDetailsModel model = new OrderDetailsModel();
				model.setPO_LNO(rs.getString("PO_LNO"));
				model.setITEM_NM(rs.getString("ITEM_NM"));
				model.setSPEC(rs.getString("SPEC"));
				model.setUNIT_NM(rs.getString("UNIT_NM"));
				model.setITEM_QTY(rs.getString("ITEM_QTY"));
				model.setITEM_PRICE(rs.getString("ITEM_PRICE"));
				model.setITEM_AMT(rs.getString("ITEM_AMT"));
				model.setPLAN_DATE(rs.getString("PLAN_DATE"));
				model.setITEM_CD(rs.getString("ITEM_CD"));
				model.setMWSKZ_ITEM_AMOUNT(rs.getString("MWSKZ_ITEM_AMOUNT"));	
				model.setCUR(rs.getString("CUR"));	
				alist.add(model);
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
	
}