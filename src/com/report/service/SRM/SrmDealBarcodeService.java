package com.report.service.SRM;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SRM.SrmDealBarcodeModel;
import com.util.DBClose;
import com.util.DBConnect;

public class SrmDealBarcodeService {	
	DBConnect dbconnect = null;
	String sql = "";

	public SrmDealBarcodeService() {
		dbconnect = new DBConnect();
	}

	public ArrayList<SrmDealBarcodeModel> SrmDealBarcodeService(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<SrmDealBarcodeModel> alist = new ArrayList<SrmDealBarcodeModel>();
		
		try {
			sql = "EXEC SP_WMA303_BARCODE_PRINT_LIST" 
					+ " '" + request.getParameter("SYS_ID").trim().replace("'", "''") + "'"
					+ ",'" + request.getParameter("COMP_CD").trim().replace("'", "''")  + "'"
					+ ",'" + request.getParameter("AR_NO").trim().replace("'", "''")  + "'"
					+ ",'" + request.getParameter("LIST").trim().replace("'", "''")  + "'"
					;
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				SrmDealBarcodeModel model = new SrmDealBarcodeModel();
				model.setBoxBarcode(rs.getString("BOX_BARCODE"));
				model.setpNo(rs.getString("ITEM_CD"));
				model.setpName(rs.getString("ITEM_NM"));
				model.setQuantity(rs.getString("BOX_QTY"));
				model.setDelDate(rs.getString("DELY_DATE"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setVdCd(rs.getString("VD_CD"));
				model.setProdDate(rs.getString("LOT_NO"));
				model.setInspectDate(rs.getString("INSPECT_DATE")); 
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
	
	public ArrayList<SrmDealBarcodeModel> SrmDealPalletService(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<SrmDealBarcodeModel> alist = new ArrayList<SrmDealBarcodeModel>();
		
		try {
			sql = "EXEC SP_WMA303_PALLET_PRINT_LIST" 
					+ " '" + request.getParameter("SYS_ID").trim().replace("'", "''") + "'"
					+ ",'" + request.getParameter("COMP_CD").trim().replace("'", "''")  + "'"
					+ ",'" + request.getParameter("AR_NO").trim().replace("'", "''")  + "'"
					+ ",'" + request.getParameter("LIST").trim().replace("'", "''")  + "'"
					;
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				SrmDealBarcodeModel model = new SrmDealBarcodeModel();
				model.setBoxBarcode(rs.getString("PALLET_BARCODE"));
				model.setpNo(rs.getString("ITEM_CD"));
				model.setpName(rs.getString("ITEM_NM"));
				model.setQuantity(rs.getString("PALLET_QTY"));
				model.setDelDate(rs.getString("DELY_DATE"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setVdCd(rs.getString("VD_CD"));
				model.setProdDate(rs.getString("LOT_NO"));
				model.setInspectDate(rs.getString("INSPECT_DATE")); 
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
}