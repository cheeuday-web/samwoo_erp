package com.report.service.SA.WSA400;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.Locale;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA400.WSA421Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA421Service {
	DBConnect dbconnect = null;
	String sql = "";

	private static class ShipOrderKey {
		private final String shipOrderNo;
		private final String shipOrderSeqNo;

		private ShipOrderKey(String shipOrderNo, String shipOrderSeqNo) {
			this.shipOrderNo = shipOrderNo;
			this.shipOrderSeqNo = shipOrderSeqNo;
		}

		private String getShipOrderNo() {
			return shipOrderNo;
		}

		private String getShipOrderSeqNo() {
			return shipOrderSeqNo;
		}
	}

	public WSA421Service() {
		dbconnect = new DBConnect();
	}

	private String getParameterValue(ServletRequest request, String parameterName) {
		String value = request.getParameter(parameterName);
		return value == null ? "" : value.trim();
	}

	private String escapeSql(String value) {
		return value == null ? "" : value.replace("'", "''");
	}

	private ArrayList<String> splitCsv(String value) {
		ArrayList<String> values = new ArrayList<String>();

		if (value == null || value.trim().isEmpty()) {
			return values;
		}

		String[] splitValues = value.split(",");
		for (String splitValue : splitValues) {
			String trimmed = splitValue == null ? "" : splitValue.trim();
			if (!trimmed.isEmpty()) {
				values.add(trimmed);
			}
		}

		return values;
	}

	private String normalizeCtNo(String ctNo) {
		return ctNo == null ? "" : ctNo.replace(" ", "").trim();
	}

	private int compareCtNo(String leftCtNo, String rightCtNo) {
		String leftValue = normalizeCtNo(leftCtNo);
		String rightValue = normalizeCtNo(rightCtNo);

		if (leftValue.isEmpty() && rightValue.isEmpty()) {
			return 0;
		}

		if (leftValue.isEmpty()) {
			return 1;
		}

		if (rightValue.isEmpty()) {
			return -1;
		}

		int leftIndex = 0;
		int rightIndex = 0;

		while (leftIndex < leftValue.length() && rightIndex < rightValue.length()) {
			char leftChar = leftValue.charAt(leftIndex);
			char rightChar = rightValue.charAt(rightIndex);

			if (Character.isDigit(leftChar) && Character.isDigit(rightChar)) {
				int leftStart = leftIndex;
				int rightStart = rightIndex;

				while (leftIndex < leftValue.length() && Character.isDigit(leftValue.charAt(leftIndex))) {
					leftIndex++;
				}

				while (rightIndex < rightValue.length() && Character.isDigit(rightValue.charAt(rightIndex))) {
					rightIndex++;
				}

				String leftNumber = leftValue.substring(leftStart, leftIndex).replaceFirst("^0+(?!$)", "");
				String rightNumber = rightValue.substring(rightStart, rightIndex).replaceFirst("^0+(?!$)", "");

				if (leftNumber.length() != rightNumber.length()) {
					return leftNumber.length() < rightNumber.length() ? -1 : 1;
				}

				int numberCompare = leftNumber.compareTo(rightNumber);
				if (numberCompare != 0) {
					return numberCompare;
				}

				continue;
			}

			char normalizedLeftChar = Character.toUpperCase(leftChar);
			char normalizedRightChar = Character.toUpperCase(rightChar);

			if (normalizedLeftChar != normalizedRightChar) {
				return normalizedLeftChar < normalizedRightChar ? -1 : 1;
			}

			leftIndex++;
			rightIndex++;
		}

		if (leftIndex == leftValue.length() && rightIndex == rightValue.length()) {
			return 0;
		}

		return leftIndex == leftValue.length() ? -1 : 1;
	}

	private ArrayList<ShipOrderKey> getShipOrderKeys(ServletRequest request) {
		ArrayList<String> shipOrderNos = splitCsv(getParameterValue(request, "SHIP_ORDER_NO"));
		ArrayList<String> shipOrderSeqNos = splitCsv(getParameterValue(request, "SHIP_ORDER_SEQNO"));
		ArrayList<ShipOrderKey> keys = new ArrayList<ShipOrderKey>();

		boolean hasSeqList = shipOrderSeqNos.size() > 0 && shipOrderNos.size() == shipOrderSeqNos.size();

		for (int idx = 0; idx < shipOrderNos.size(); idx++) {
			String shipOrderNo = shipOrderNos.get(idx);
			String shipOrderSeqNo = hasSeqList ? shipOrderSeqNos.get(idx) : "";
			keys.add(new ShipOrderKey(shipOrderNo, shipOrderSeqNo));
		}

		return keys;
	}

	private boolean canUsePairFilter(ArrayList<ShipOrderKey> keys) {
		if (keys == null || keys.size() == 0) {
			return false;
		}

		for (ShipOrderKey key : keys) {
			if (key.getShipOrderSeqNo() == null || key.getShipOrderSeqNo().trim().isEmpty()) {
				return false;
			}
		}

		return true;
	}

	private String joinShipOrderNos(ArrayList<ShipOrderKey> keys) {
		StringBuilder builder = new StringBuilder();

		for (int idx = 0; idx < keys.size(); idx++) {
			if (idx > 0) {
				builder.append(",");
			}
			builder.append(keys.get(idx).getShipOrderNo());
		}

		return builder.toString();
	}

	private void closeQueryResources(ResultSet rs, PreparedStatement pstmt) {
		try {
			if (rs != null) {
				rs.close();
			}
		} catch (Exception ex) {
			log.error(ex.getMessage());
		}

		try {
			if (pstmt != null) {
				pstmt.close();
			}
		} catch (Exception ex) {
			log.error(ex.getMessage());
		}
	}
	
	public  ArrayList<WSA421Model> WSA421_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null; 
		
		ArrayList<WSA421Model> alist = new ArrayList<WSA421Model>();
		
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMdd");
        SimpleDateFormat usFormatter = new SimpleDateFormat("dd-MMM-yy", Locale.ENGLISH); 
        
		try {
			ArrayList<ShipOrderKey> shipOrderKeys = getShipOrderKeys(request);
			if (shipOrderKeys.size() == 0) {
				return alist;
			}

			String firstShipOrderNo = shipOrderKeys.get(0).getShipOrderNo();
			if (firstShipOrderNo == null || firstShipOrderNo.trim().isEmpty()) {
				return alist;
			}

			 sql = "EXEC SP_WSA421_REPORT_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 	+ escapeSql(getParameterValue(request, "FACTORY_CODE")) 	+ "',"
			+ "\r\n"  + "@SHIP_ORDER_NO='" 	+ escapeSql(firstShipOrderNo) 	+ "'" 
			;
			
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();

			
			while (rs.next()) {	
				WSA421Model model = new WSA421Model();		
				

				Date date = formatter.parse(rs.getString("SHIP_ORDER_DATE"));
		        String shipOrderDate = usFormatter.format(date);
		        
		        model.setORDER_GBN(rs.getString("ORDER_GBN")); 									// ORDER_GBN
		        
		        model.setPI_NO(rs.getString("PI_NO")); 									// PI_NO
				model.setCUST_ORDER_NO(rs.getString("CUST_ORDER_NO")); //PO number 고객 발주번호
		        model.setCONSIGNEE_ORDER_NO(rs.getString("CONSIGNEE_ORDER_NO")); //PO number 고객 발주번호
				model.setSHIP_ORDER_NO(rs.getString("SHIP_ORDER_NO")); 					//출고의뢰 번호
				model.setCI_NO(rs.getString("CI_NO")); 					//출고의뢰 번호
				model.setSHIP_ORDER_DATE_K(rs.getString("SHIP_ORDER_DATE")); 								// 의뢰일
				model.setSHIP_ORDER_DATE(shipOrderDate); 								// 의뢰일
				model.setINCOTERMS_DL(rs.getString("INCOTERMS_DL")); 					// Inconterms + Delivery Location
				model.setPAYMENT(rs.getString("PAYMENT")); 								// 결재조건
				
				model.setCUSTOMER_ENG_NAME(rs.getString("CUSTOMER_ENG_NAME")); 			//BUYER 거래처명
				model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE")); 					//BUYER 거래처코드
				model.setCUSTOMER_ENG_ADDRESS(rs.getString("CUSTOMER_ENG_ADDRESS")); 	// BUYER 거래처 주소
				model.setCUSTOMER_CHARGE(rs.getString("CUSTOMER_CHARGE")); 				// BUYER 담당자
				model.setCUSTOMER_TEL(rs.getString("CUSTOMER_TEL")); 					// BUYER 담당자 연락처
				model.setCUSTOMER_FAX(rs.getString("CUSTOMER_FAX")); 					// BUYER FAX
				model.setCUSTOMER_MAIL(rs.getString("CUSTOMER_MAIL")); 					// BUYER FAX
				
				model.setCONSIGNEE_ENG_NAME(rs.getString("CONSIGNEE_ENG_NAME")); 		//CONSIGNEE 거래처명
				model.setCONSIGNEE_CODE(rs.getString("CONSIGNEE_CODE")); 				//CONSIGNEE 거래처코드
				model.setCONSIGNEE_ENG_ADDRESS(rs.getString("CONSIGNEE_ENG_ADDRESS")); 	// CONSIGNEE 거래처 주소
				model.setCONSIGNEE_CHARGE(rs.getString("CONSIGNEE_CHARGE")); 			// CONSIGNEE 담당자
				model.setCONSIGNEE_TEL(rs.getString("CONSIGNEE_TEL")); 					// CONSIGNEE 담당자 연락처
				model.setCONSIGNEE_FAX(rs.getString("CONSIGNEE_FAX")); 					// CONSIGNEE FAX
				model.setCONSIGNEE_MAIL(rs.getString("CONSIGNEE_MAIL")); 					// BUYER FAX
				
				model.setCARRIAGE_ITEM(rs.getString("CARRIAGE_ITEM")); 					//Ship via 선적방법
				model.setLOADING(rs.getString("LOADING"));				 				// From LOADING
				model.setDESTINATION(rs.getString("DESTINATION")); 						// To Destionation
				model.setCURRENCY_NAME(rs.getString("CURRENCY_NAME")); 				// To Destionation
				model.setBANK(rs.getString("BANK")); 
				//model.setCUSTOMER_EQ(rs.getString("CONSIGNEE_CODE").equals(rs.getString("CUSTOMER_CODE")));

				model.setTODAYDATE(rs.getString("TODAYDATE"));
				
				alist.add(model);
				
				//buyer 코드와 Consignee 코드가 다른면 해외지사 출력물도 추가되어야 함.
				if(!rs.getString("CONSIGNEE_CODE").equals(rs.getString("CUSTOMER_CODE"))) {
					alist.add(model);
				}
			
			}
//			System.out.println(alist);
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return alist;
	}

	public ArrayList<WSA421Model> WSA421_02_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		
		int sumOrderQty = 0; // Buyer 총 
		float sumFAmount = 0; // Buyer 총 외화금액
		float sumFAmount2 = 0; // Consignee 총 외화금액
		
		ArrayList<WSA421Model> alist = new ArrayList<WSA421Model>();
		
		try {
			ArrayList<ShipOrderKey> shipOrderKeys = getShipOrderKeys(request);
			if (shipOrderKeys.size() == 0) {
				return alist;
			}

			ArrayList<ShipOrderKey> queryTargets = new ArrayList<ShipOrderKey>();
			if (canUsePairFilter(shipOrderKeys)) {
				queryTargets.addAll(shipOrderKeys);
			} else {
				queryTargets.add(new ShipOrderKey(joinShipOrderNos(shipOrderKeys), ""));
			}

			for (ShipOrderKey queryTarget : queryTargets) {
				sql = "EXEC SP_WSA421_03_LIST_PRINT_CONVERT"
						+ "\r\n" + "@FACTORY_CODE='" + escapeSql(getParameterValue(request, "FACTORY_CODE")) + "',"
						+ "\r\n" + "@SHIP_ORDER_NO='" + escapeSql(queryTarget.getShipOrderNo()) + "',"
						+ "\r\n" + "@SHIP_ORDER_SEQNO='" + escapeSql(queryTarget.getShipOrderSeqNo()) + "'";

				log.info(sql);

				pstmt = conn.prepareStatement(sql);
				rs = pstmt.executeQuery();

				while (rs.next()) {
					WSA421Model model = new WSA421Model();

					model.setBIGO(rs.getString("BIGO")); // 주문개요 + Shipping Marks
					model.setCT_NO(rs.getString("CT_NO")); // 주문개요 + Shipping Marks
					model.setCUST_ORDER_NO(rs.getString("CUST_ORDER_NO")); //PO number 고객 발주번호
					model.setCONSIGNEE_ORDER_NO(rs.getString("CONSIGNEE_ORDER_NO")); //PO number 고객 발주번호
					model.setSHIP_REQ_DATE(rs.getString("SHIP_REQ_DATE")); // 출고요청일
					model.setPAYMENT(rs.getString("PRINT_PAYMENT")); // 결재조건
					model.setINCOTERMS(rs.getString("INCOTERMS")); // Inconterms + Delivery Location

					model.setORDER_NO(rs.getString("ORDER_NO")); // 수주번호
					model.setORDER_HISTNO(rs.getString("ORDER_HISTNO")); // 수주이력번호
					model.setORDER_SEQNO(rs.getString("ORDER_SEQNO")); // 수주순번

					model.setCONSIGNEE_CODE(rs.getString("CONSIGNEE_CODE")); //CONSIGNEE 거래처코드
					model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE")); //BUYER 거래처코드
					model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME")); //품목명

					model.setHS_CD(rs.getString("HS_CD")); // HS_CD
					model.setHS_CD_CNT(rs.getInt("HS_CD_CNT")); // HS_CD_CNT

					model.setITEM_PLANT_CODE(rs.getString("ITEM_PLANT_CODE")); // ITEM_PLANT_CODE

					model.setORDER_QTY(rs.getInt("ORDER_QTY")); //Quantity
					model.setF_UPRICE(rs.getFloat("F_UPRICE")); // Buyer Unit Price 외화 단가
					model.setF_AMOUNT(rs.getFloat("F_AMOUNT")); // Buyer Amount 외화금액

					model.setF_UPRICE2(rs.getFloat("F_UPRICE2")); // Buyer Unit Price 외화 단가
					model.setF_AMOUNT2(rs.getFloat("F_AMOUNT2")); // Buyer Amount 외화금액
					model.setDESC1(rs.getString("PACKING_DESC1")); // Packing List Part NAme

					sumOrderQty += (rs.getInt("ORDER_QTY")); // 총 수량
					sumFAmount += (rs.getFloat("F_AMOUNT")); // 총 금액

					sumFAmount2 += (rs.getFloat("F_AMOUNT2")); // 총 금액

					model.setSUM_ORDER_QTY(sumOrderQty); // Buyer Unit Price 총 외화 단가
					model.setSUM_F_AMOUNT(sumFAmount); // Buyer Amount 총 encha 외화금액

					model.setSUM_F_AMOUNT2(sumFAmount2); // Consignee Amount 총 encha 외화금액

					alist.add(model);
				}

				closeQueryResources(rs, pstmt);
				rs = null;
				pstmt = null;
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		
		return alist;
	}
	
	public ArrayList<WSA421Model> WSA421_03_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		
		int sumQuantity = 0; // 총  Quantity
		float sumPackKg = 0; // Buyer 총 외화금액
		
		ArrayList<WSA421Model> alist = new ArrayList<WSA421Model>();
		
		try {
			ArrayList<ShipOrderKey> shipOrderKeys = getShipOrderKeys(request);
			if (shipOrderKeys.size() == 0) {
				return alist;
			}

			ArrayList<ShipOrderKey> queryTargets = new ArrayList<ShipOrderKey>();
			if (canUsePairFilter(shipOrderKeys)) {
				queryTargets.addAll(shipOrderKeys);
			} else {
				queryTargets.add(new ShipOrderKey(joinShipOrderNos(shipOrderKeys), ""));
			}

			for (ShipOrderKey queryTarget : queryTargets) {
				sql = "EXEC SP_WSA421_04_LIST_PRINT_CONVERT"
						+ "\r\n" + "@FACTORY_CODE='" + escapeSql(getParameterValue(request, "FACTORY_CODE")) + "',"
						+ "\r\n" + "@SHIP_ORDER_NO='" + escapeSql(queryTarget.getShipOrderNo()) + "',"
						+ "\r\n" + "@SHIP_ORDER_SEQNO='" + escapeSql(queryTarget.getShipOrderSeqNo()) + "'";

				log.info(sql);

				pstmt = conn.prepareStatement(sql);
				rs = pstmt.executeQuery();

				while (rs.next()) {
					WSA421Model model = new WSA421Model();

					model.setCT_NO(rs.getString("CT_NO")); // C/T No
					model.setPACK_PO_NO(rs.getString("PACK_PO_NO")); //Packing List P/O NO
					model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME")); // Packing List Part

					model.setORDER_NO(rs.getString("ORDER_NO")); // 수주번호
					model.setORDER_HISTNO(rs.getString("ORDER_HISTNO")); // 수주이력번호
					model.setORDER_SEQNO(rs.getString("ORDER_SEQNO")); // 수주순번
					model.setSHIP_PACKING_SEQNO(rs.getString("SHIP_PACKING_SEQNO")); // 패킹 고유 순번

					model.setPACK_BOX_QTY(rs.getInt("BOX_QTY")); // Quantity(PCS)
					model.setPACK_QTY(rs.getFloat("PACKING_QTY")); // Quantity (C/Box EA)
					model.setPACK_KG(rs.getFloat("NET_WEIGHT")); // Weight (Kgs)
					model.setBOX_SIZE(rs.getString("BOX_SIZE")); // Box Size(cm2/box)
					model.setQTY_NAME(rs.getString("QTY_NAME")); // Box Size(cm2/box)

					model.setMIN_CT_NO(rs.getString("MIN_CT_NO")); // MIN_CT_NO
					model.setMAX_CT_NO(rs.getString("MAX_CT_NO")); // MAX_CT_NO

					alist.add(model);
				}

				closeQueryResources(rs, pstmt);
				rs = null;
				pstmt = null;
			}

			Collections.sort(alist, new Comparator<WSA421Model>() {
				@Override
				public int compare(WSA421Model left, WSA421Model right) {
					return compareCtNo(left.getCT_NO(), right.getCT_NO());
				}
			});

			sumQuantity = 0;
			sumPackKg = 0;
			for (WSA421Model model : alist) {
				sumQuantity += model.getPACK_BOX_QTY();
				sumPackKg += model.getPACK_KG();

				model.setSUM_PACK_BOX_QTY(sumQuantity);
				model.setSUM_PACK_KG(sumPackKg);
			}
			
//			System.out.println(alist);
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		
		return alist;
	}
	
}
