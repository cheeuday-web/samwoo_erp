package com.report.service.MA.WMA100;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.MA.WMA100.WMA103_MODEL;
import com.util.DBClose;
import com.util.DBConnect;

public class WMA103_REPORT {
	DBConnect dbconnect = null;
	String sql = "";

	public WMA103_REPORT() {
		dbconnect = new DBConnect();
	}	
	
	public ArrayList<WMA103_MODEL> SP_WMA103_01_RPT(String FACTORY_CODE, String PURCHASE_REQ_NO, ServletContext sc) {

		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WMA103_MODEL> alist = new ArrayList<WMA103_MODEL>();

		try {
			sql = "EXEC SP_WMA103_01_RPT '" 
					+ FACTORY_CODE + "','" 
					+ PURCHASE_REQ_NO + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				
				WMA103_MODEL MODEL = new WMA103_MODEL();				
				MODEL.setPURCHASE_REQ_NO(rs.getString("PURCHASE_REQ_NO"));
				MODEL.setPLANT_NAME(rs.getString("PLANT_NAME"));
				MODEL.setMATERIAL_CODE(rs.getString("MATERIAL_CODE"));
				MODEL.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				MODEL.setMATERIAL_SPEC(rs.getString("MATERIAL_SPEC"));
				MODEL.setPART_NO(rs.getString("PART_NO"));
				MODEL.setMANUFACTORY(rs.getString("MANUFACTORY"));
				MODEL.setUNIT_NAME(rs.getString("UNIT_NAME"));
				MODEL.setREQ_QTY(rs.getString("REQ_QTY"));
				MODEL.setDELIVERY_DATE(rs.getString("DELIVERY_DATE"));
				MODEL.setREFERENCE(rs.getString("REFERENCE"));
				MODEL.setREQ_EMP_NAME(rs.getString("REQ_EMP_NAME"));
				MODEL.setCHANGE_MAN_NAME(rs.getString("CHANGE_MAN_NAME"));
				MODEL.setOPTIME(rs.getString("OPTIME"));
				MODEL.setOPTIME2(rs.getString("OPTIME2"));
				alist.add(MODEL);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}
	
}
