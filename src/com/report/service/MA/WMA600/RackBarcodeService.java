package com.report.service.MA.WMA600;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.MA.WMA600.RackBarcodeModel;
import com.util.DBClose;
import com.util.DBConnect;

public class RackBarcodeService {
	DBConnect dbconnect = null;
	String sql = "";

	public RackBarcodeService() {
		dbconnect = new DBConnect();
	}	
	
	public ArrayList<RackBarcodeModel> SP_WMA621_PRT_LABEL(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		ArrayList<RackBarcodeModel> alist = new ArrayList<RackBarcodeModel>();
		try {
			sql = "EXEC SP_WMA621_PRT_LABEL '" 
					+ request.getParameter("FACTORY_CODE") + "','" 
					+ request.getParameter("WL_CODE") + "','"
					+ request.getParameter("WAREHOUSE_CODE") + "'";
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				
				RackBarcodeModel MODEL = new RackBarcodeModel();	
				MODEL.setBARCODE(rs.getString("BARCODE"));	
				MODEL.setRACK_ID(rs.getString("RACK_ID"));
				MODEL.setWL_CODE(rs.getString("WL_CODE"));
				MODEL.setRACK_ID(rs.getString("RACK_ID"));
				MODEL.setWL_NAME(rs.getString("WL_NAME"));
				MODEL.setPLANT_NAME(rs.getString("PLANT_NAME"));
				MODEL.setMATERIAL_QUALITY_NAME(rs.getString("MATERIAL_QUALITY_NAME"));

				alist.add(MODEL);
			}
		} catch (Exception e) {
			
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
	
}
