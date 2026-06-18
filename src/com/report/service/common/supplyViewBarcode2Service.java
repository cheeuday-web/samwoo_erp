package com.report.service.common;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.common.supplyViewBarcode2Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class supplyViewBarcode2Service {
	DBConnect dbconnect = null;
	String sql = "";

	public supplyViewBarcode2Service() {
		dbconnect = new DBConnect();
	}
	
	public ArrayList<supplyViewBarcode2Model> SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<supplyViewBarcode2Model> alist = new ArrayList<supplyViewBarcode2Model>();

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2 '"
					+ request.getParameter("EMPLOYEE_NO") + "'" ;
			
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			while (rs.next()) {
				supplyViewBarcode2Model MODEL = new supplyViewBarcode2Model();				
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
	
	public void SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD2(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		try {
			sql = "SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD2 '" 
					+ request.getParameter("EMPLOYEE_NO") + "'" ;
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
	}
	
}

