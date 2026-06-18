package com.SA.WSA420;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.net.URLEncoder;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.poi.hssf.usermodel.HSSFCellStyle;
import org.apache.poi.hssf.usermodel.HSSFFont;
import org.apache.poi.hssf.usermodel.HSSFSheet;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA420/jvWSA423_01_EXCEL")
public class jvWSA423_01_EXCEL extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg = "";
		String strSuccess = "true";

		JSONObject returnObject = new JSONObject(); // 리턴

		try {

			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			HttpServletRequest req = (HttpServletRequest) request;
			HttpServletResponse res = (HttpServletResponse) response;

			String EXCEL_DIRECTORY = "c:/iPlusERP/excel//";
			String fileName = request.getParameter("ITEM_CODE").trim().replace("'", "''") + "_제조원가 내역서.xls"; // TO_DO:
																												// 테스트 명
																												// 바꾸기
			fileName = fileName.replace("^\\.+", " ").replaceAll("[\\\\/:*?\"<>|]", " ");

			HSSFWorkbook workbook = new HSSFWorkbook();

			HSSFFont headerFont = workbook.createFont();
			headerFont.setBold(true);
			headerFont.setFontHeightInPoints((short) 18); // 12pt 크기 설정

			HSSFFont commonFont = workbook.createFont();
			commonFont.setBold(true);
			commonFont.setFontHeightInPoints((short) 12); // 12pt 크기 설정

			HSSFFont commonFontSub1 = workbook.createFont();
			commonFontSub1.setFontHeightInPoints((short) 12); // 12pt 크기 설정

			HSSFCellStyle headerStyle = workbook.createCellStyle(); // 전체 헤더
			headerStyle.setFont(headerFont);
			headerStyle.setBorderTop(BorderStyle.THIN);
			headerStyle.setBorderBottom(BorderStyle.THIN);
			headerStyle.setBorderLeft(BorderStyle.THIN);
			headerStyle.setBorderRight(BorderStyle.THIN);
//			headerStyle.setAlignment(HorizontalAlignment.CENTER); // 가운데맞춤
//			headerStyle.setVerticalAlignment(VerticalAlignment.CENTER); // 버티컬 가운데 맞춤'
			headerStyle.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
			headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			HSSFSheet sheet1 = workbook.createSheet(fileName.replace(".xls", "")); // 시트를 생성합니다.

			// 각 열의 너비를 자동으로 조정
			for (int i = 0; i < 24; i++) {
				if (i == 5 || i == 6 || i == 15 || i == 16 || i == 17 || i == 18) {
					sheet1.setColumnWidth(i, 5000);
				} else if (i == 1) {
					sheet1.setColumnWidth(i, 4000);
				} else {
					sheet1.setColumnWidth(i, 3000);
				}
			}

			// 헤더 관련(타이틀)
			Row headerRow = sheet1.createRow(0);
			CellRangeAddress mergeTitle = new CellRangeAddress(0, 0, 0, 22); // 10개의 행을 병합
			sheet1.addMergedRegion(mergeTitle);

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerStyle);
				if (i == 0) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue(fileName.replace(".xls", ""));
				}
			}

			// 최종 합계
			Row headerTitleRow = sheet1.createRow(1);

			HSSFCellStyle headerSumStyle = workbook.createCellStyle(); // 전체 헤더
			headerSumStyle.setFont(commonFont);
			headerSumStyle.setBorderTop(BorderStyle.THIN);
			headerSumStyle.setBorderBottom(BorderStyle.THIN);
			headerSumStyle.setBorderLeft(BorderStyle.THIN);
			headerSumStyle.setBorderRight(BorderStyle.THIN);
			headerSumStyle.setFillForegroundColor(IndexedColors.PINK.getIndex());
			headerSumStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerTitleRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSumStyle);
				if (i == 0) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("합계");
				} else if (i == 1) {
					mergedHeaderCell.setCellValue("");
				}
			}

			// 헤더 재료비
			headerRow = sheet1.createRow(2);
			CellRangeAddress mergeData = new CellRangeAddress(2, 2, 0, 22); // 4개행 병합
			sheet1.addMergedRegion(mergeData);

			HSSFCellStyle headerSubStyle = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle.setFont(commonFont);
			headerSubStyle.setBorderTop(BorderStyle.THIN);
			headerSubStyle.setBorderBottom(BorderStyle.THIN);
			headerSubStyle.setBorderLeft(BorderStyle.THIN);
			headerSubStyle.setBorderRight(BorderStyle.THIN);
			headerSubStyle.setFillForegroundColor(IndexedColors.YELLOW.getIndex());
			headerSubStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle);
				if (i == 0) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("재료비");
				}
			}

			HSSFCellStyle headerSubStyle1 = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle1.setFont(commonFontSub1);
			headerSubStyle1.setBorderTop(BorderStyle.THIN);
			headerSubStyle1.setBorderBottom(BorderStyle.THIN);
			headerSubStyle1.setBorderLeft(BorderStyle.THIN);
			headerSubStyle1.setBorderRight(BorderStyle.THIN);
			headerSubStyle1.setAlignment(HorizontalAlignment.CENTER); // 가운데맞춤
			headerSubStyle1.setVerticalAlignment(VerticalAlignment.CENTER); // 버티컬 가운데 맞춤'
			headerSubStyle1.setFillForegroundColor(IndexedColors.YELLOW.getIndex());
			headerSubStyle1.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			Row subRow1 = sheet1.createRow(3);
			Cell subCell1 = subRow1.createCell(0);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("레벨");

			subCell1 = subRow1.createCell(1);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("구성품코드");

			subCell1 = subRow1.createCell(2);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("구성품구분");

			subCell1 = subRow1.createCell(3);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("품목계정");

			subCell1 = subRow1.createCell(4);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("Sub Ass'y");

			subCell1 = subRow1.createCell(5);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("구성품명");

			subCell1 = subRow1.createCell(6);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("규격");

			subCell1 = subRow1.createCell(7);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("제조사");

			subCell1 = subRow1.createCell(8);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("Part No");

			subCell1 = subRow1.createCell(9);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("국산/외산");

			subCell1 = subRow1.createCell(10);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("원산지");

			subCell1 = subRow1.createCell(11);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단위");

			subCell1 = subRow1.createCell(12);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단위소요량");

			subCell1 = subRow1.createCell(13);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단중(g/EA)");

			subCell1 = subRow1.createCell(14);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("거래처");

			subCell1 = subRow1.createCell(15);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("구매단가");

			subCell1 = subRow1.createCell(16);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("후가공 단가");

			subCell1 = subRow1.createCell(17);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단가(구매+후가공)");

			subCell1 = subRow1.createCell(18);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("금액(소요량*단가)");

			subCell1 = subRow1.createCell(19);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("비고");

			subCell1 = subRow1.createCell(20);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단가등록자");

			subCell1 = subRow1.createCell(21);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("단가등록일");

			subCell1 = subRow1.createCell(22);
			subCell1.setCellStyle(headerSubStyle1);
			subCell1.setCellValue("삭제여부");

			String sql = "EXEC SP_WSA423_02_LIST1" + "\r\n" + "@ITEM_CODE='"
					+ (String) request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") + "'";

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);

			HSSFCellStyle decimalStyle = workbook.createCellStyle();
			DataFormat format = workbook.createDataFormat();
			decimalStyle.setDataFormat(format.getFormat("#,##0.000"));

			JSONArray itemList = new JSONArray();
			ResultSetMetaData rm = rs.getMetaData();
			
			int indexOf = 0;
			int indexOfFix = 0;
			int indexOfFixAssy = -1; 
			int targetAssyLevel = -1; 
			int colSeq = 0;
			double sumPrice = 0.000;

			while(rs.next()) {
			    JSONObject tempJson = new JSONObject();

			    // 1. 값 추출 및 전처리
			    String rawFlag = rs.getString("SUB_ASSY_FLAG");
			    boolean isSubAssy = (rawFlag != null && (rawFlag.equalsIgnoreCase("v") || rawFlag.equals("1")));
			    
			    String rawLevel = rs.getString("BOM_LEVEL");
			    // 공백인 경우를 판단하기 위해 trim() 사용
			    boolean isLevelEmpty = (rawLevel == null || rawLevel.trim().isEmpty());
			    int currBomLevel = isLevelEmpty ? -1 : Integer.parseInt(rawLevel.trim());

			    // 2. 기본 데이터 JSON 담기
			    for(int nCount=1 ; nCount <= rm.getColumnCount() ; nCount++) {
			        tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
			    }

			    // 3. 하위 품목 단가 0 처리 (공백이거나 레벨이 더 높은 경우)
			    if (targetAssyLevel != -1) {
			        // [수정된 조건] 
			        // 1. 레벨이 공백이거나 (isLevelEmpty)
			        // 2. 레벨이 Sub Assy 레벨보다 큰 경우 (currBomLevel > targetAssyLevel)
			        if (isLevelEmpty || currBomLevel > targetAssyLevel) {
			            tempJson.put("INPUT_UPRICE", "0");
			            tempJson.put("AF_INPUT_UPRICE", "0");
			            tempJson.put("PRICE", 0);
			            tempJson.put("AMOUNT", 0);
			            tempJson.put("CUSTOMER_NAME", "");
			        } 
			        // 레벨이 존재하면서 Sub Assy와 같거나 작아지면 하위 그룹 종료
			        else if (!isLevelEmpty && currBomLevel <= targetAssyLevel) {
			            targetAssyLevel = -1;
			        }
			    }

			    // 4. 새로운 Sub Assy 시작점 기록
			    if (isSubAssy) {
			        // 만약 Sub Assy인데 레벨이 공백이라면 기본값 1 등으로 간주하여 기준 설정
			        targetAssyLevel = (currBomLevel == -1) ? 1 : currBomLevel;
			    }

			    itemList.add(tempJson);

			    // 5. 합산 및 Header 업데이트 로직 (기존 유지)
			    int rsColSeq = rs.getInt("COL_SEQ");
			    if (rsColSeq > 0) {
			        if (colSeq != rsColSeq) {
			            colSeq = rsColSeq;
			            indexOfFix = indexOf;
			            sumPrice = 0.000;
			        } else {
			            // 위에서 0으로 세팅된 값이 있을 경우 0으로 파싱됨
			            double inputPrice = Double.parseDouble(tempJson.get("AF_INPUT_UPRICE").toString());
			            sumPrice += inputPrice;

			            JSONObject targetHeader = (JSONObject) itemList.get(indexOfFix);
			            if ("1".equals(targetHeader.get("PRICE_FLAG"))) {
			                double headerInputPrice = Double.parseDouble(targetHeader.get("AF_INPUT_UPRICE").toString());
			                double needQuantity = Double.parseDouble(targetHeader.get("NEED_QUANTITY").toString());
			                targetHeader.put("PRICE", headerInputPrice + sumPrice);
			                targetHeader.put("AMOUNT", (headerInputPrice + sumPrice) * needQuantity);
			            }
			        }
			    }
			    indexOf++;
			}
			
			int cnt = 3;
			Double sumTot = 0.000;
			Double sumTitleTot = 0.000;
			
			for (int i = 0; i < itemList.size(); i++) {
			    JSONObject itemObject = (JSONObject) itemList.get(i); // Get JSONObject at index 'i'

			    cnt += 1;

				Row subItemRow1 = sheet1.createRow(cnt);
				Cell subItemCell1 = subItemRow1.createCell(0);
				subItemCell1.setCellValue(itemObject.get("BOM_LEVEL").toString());

				subItemCell1 = subItemRow1.createCell(1);
				subItemCell1.setCellValue(itemObject.get("CHILD_CODE").toString());

				subItemCell1 = subItemRow1.createCell(2);
				subItemCell1.setCellValue(itemObject.get("BOM_FLAG_NAME").toString());

				subItemCell1 = subItemRow1.createCell(3);
				subItemCell1.setCellValue(itemObject.get("MATERIAL_FLAG_NAME").toString());

				subItemCell1 = subItemRow1.createCell(4);
				subItemCell1.setCellValue(itemObject.get("SUB_ASSY_FLAG").toString().equals("1") ? "✔" : "");

				subItemCell1 = subItemRow1.createCell(5);
				subItemCell1.setCellValue(itemObject.get("MATERIAL_NAME").toString());

				subItemCell1 = subItemRow1.createCell(6);
				subItemCell1.setCellValue(itemObject.get("MATERIAL_SPEC").toString());

				subItemCell1 = subItemRow1.createCell(7);
				subItemCell1.setCellValue(itemObject.get("MANUFACTORY").toString());

				subItemCell1 = subItemRow1.createCell(8);
				subItemCell1.setCellValue(itemObject.get("PART_NO").toString());

				subItemCell1 = subItemRow1.createCell(9);
				subItemCell1.setCellValue(itemObject.get("ORIGIN_GBN").toString());

				subItemCell1 = subItemRow1.createCell(10);
				subItemCell1.setCellValue(itemObject.get("ORIGIN_GBN").toString());

				subItemCell1 = subItemRow1.createCell(11);
				subItemCell1.setCellValue(itemObject.get("UNIT_NAME").toString());

				subItemCell1 = subItemRow1.createCell(12);
				subItemCell1.setCellStyle(decimalStyle);

				double needQuantity = 0.0;
				Object needQuantityObj = itemObject.get("NEED_QUANTITY");
				if (needQuantityObj instanceof Number) {
				    needQuantity = ((Number) needQuantityObj).doubleValue();
				} else if (needQuantityObj instanceof String) {
				    needQuantity = Double.parseDouble((String) needQuantityObj);
				}
				subItemCell1.setCellValue(needQuantity);

				subItemCell1 = subItemRow1.createCell(13);
				subItemCell1.setCellStyle(decimalStyle);

				double unitWeight = 0.0;
				Object unitWeightObj = itemObject.get("UNIT_WEIGHT");
				if (unitWeightObj instanceof Number) {
					unitWeight = ((Number) unitWeightObj).doubleValue();
				} else if (unitWeightObj instanceof String) {
					unitWeight = Double.parseDouble((String) unitWeightObj);
				}
				subItemCell1.setCellValue(unitWeight);

				subItemCell1 = subItemRow1.createCell(14);
				subItemCell1.setCellValue(itemObject.get("CUSTOMER_NAME").toString());
//
				subItemCell1 = subItemRow1.createCell(15);
				subItemCell1.setCellStyle(decimalStyle);

				double inputUprice = 0.0;
				Object inputUpriceObj = itemObject.get("INPUT_UPRICE");
				if (inputUpriceObj instanceof Number) {
					inputUprice = ((Number) inputUpriceObj).doubleValue();
				} else if (inputUpriceObj instanceof String) {
					inputUprice = Double.parseDouble((String) inputUpriceObj);
				}
				subItemCell1.setCellValue(inputUprice);

				subItemCell1 = subItemRow1.createCell(16);
				subItemCell1.setCellStyle(decimalStyle);

				double afInputUprice = 0.0;
				Object afInputUpriceObj = itemObject.get("AF_INPUT_UPRICE");
				if (afInputUpriceObj instanceof Number) {
					afInputUprice = ((Number) afInputUpriceObj).doubleValue();
				} else if (afInputUpriceObj instanceof String) {
					afInputUprice = Double.parseDouble((String) afInputUpriceObj);
				}
				subItemCell1.setCellValue(afInputUprice);

				subItemCell1 = subItemRow1.createCell(17);
				subItemCell1.setCellStyle(decimalStyle);

				double price = 0.0;
				Object priceObj = itemObject.get("PRICE");
				if (priceObj instanceof Number) {
					price = ((Number) priceObj).doubleValue();
				} else if (priceObj instanceof String) {
					price = Double.parseDouble((String) priceObj);
				}
				subItemCell1.setCellValue(price);

				subItemCell1 = subItemRow1.createCell(18);
				subItemCell1.setCellStyle(decimalStyle);

				double amount = 0.0;
				Object amountObj = itemObject.get("AMOUNT");
				if (amountObj instanceof Number) {
					amount = ((Number) amountObj).doubleValue();
				} else if (amountObj instanceof String) {
					amount = Double.parseDouble((String) amountObj);
				}
				subItemCell1.setCellValue(amount);
				
				sumTot += amount;

				subItemCell1 = subItemRow1.createCell(19);
				subItemCell1.setCellValue(itemObject.get("ETC").toString());

				subItemCell1 = subItemRow1.createCell(20);
				subItemCell1.setCellValue(itemObject.get("BASE_NAME").toString());

				subItemCell1 = subItemRow1.createCell(21);
				subItemCell1.setCellValue(itemObject.get("OPTIME").toString().equals("") ? "" : itemObject.get("OPTIME").toString().substring(0, 4) + "/"
						+ itemObject.get("OPTIME").toString().substring(4, 6) + "/" + itemObject.get("OPTIME").toString().substring(6, 8));

				subItemCell1 = subItemRow1.createCell(22);
				subItemCell1.setCellValue(itemObject.get("DELETE_FLAG").toString().equals("1") ? "✔" : "");
			}
			
//			while (rs.next()) {
//				cnt += 1;
//
//				Row subItemRow1 = sheet1.createRow(cnt);
//				Cell subItemCell1 = subItemRow1.createCell(0);
//				subItemCell1.setCellValue(rs.getString("BOM_LEVEL"));
//
//				subItemCell1 = subItemRow1.createCell(1);
//				subItemCell1.setCellValue(rs.getString("CHILD_CODE"));
//
//				subItemCell1 = subItemRow1.createCell(2);
//				subItemCell1.setCellValue(rs.getString("BOM_FLAG_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(3);
//				subItemCell1.setCellValue(rs.getString("MATERIAL_FLAG_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(4);
//				subItemCell1.setCellValue(rs.getString("SUB_ASSY_FLAG").equals("1") ? "✔" : "");
//
//				subItemCell1 = subItemRow1.createCell(5);
//				subItemCell1.setCellValue(rs.getString("MATERIAL_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(6);
//				subItemCell1.setCellValue(rs.getString("MATERIAL_SPEC"));
//
//				subItemCell1 = subItemRow1.createCell(7);
//				subItemCell1.setCellValue(rs.getString("MANUFACTORY"));
//
//				subItemCell1 = subItemRow1.createCell(8);
//				subItemCell1.setCellValue(rs.getString("PART_NO"));
//
//				subItemCell1 = subItemRow1.createCell(9);
//				subItemCell1.setCellValue(rs.getString("ORIGIN_GBN"));
//
//				subItemCell1 = subItemRow1.createCell(10);
//				subItemCell1.setCellValue(rs.getString("ORIGIN_GBN"));
//
//				subItemCell1 = subItemRow1.createCell(11);
//				subItemCell1.setCellValue(rs.getString("UNIT_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(12);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("NEED_QUANTITY"));
//
//				subItemCell1 = subItemRow1.createCell(13);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("UNIT_WEIGHT"));
//
//				subItemCell1 = subItemRow1.createCell(14);
//				subItemCell1.setCellValue(rs.getString("CUSTOMER_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(15);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("INPUT_UPRICE"));
//
//				subItemCell1 = subItemRow1.createCell(16);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("AF_INPUT_UPRICE"));
//
//				subItemCell1 = subItemRow1.createCell(17);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("PRICE"));
//
//				subItemCell1 = subItemRow1.createCell(18);
//				subItemCell1.setCellStyle(decimalStyle);
//				subItemCell1.setCellValue(rs.getDouble("AMOUNT"));
//				
//				sumTot += rs.getDouble("AMOUNT");
//
//				subItemCell1 = subItemRow1.createCell(19);
//				subItemCell1.setCellValue(rs.getString("ETC"));
//
//				subItemCell1 = subItemRow1.createCell(20);
//				subItemCell1.setCellValue(rs.getString("BASE_NAME"));
//
//				subItemCell1 = subItemRow1.createCell(21);
//				subItemCell1.setCellValue(rs.getString("OPTIME").equals("") ? "" : rs.getString("OPTIME").substring(0, 4) + "/"
//						+ rs.getString("OPTIME").substring(4, 6) + "/" + rs.getString("OPTIME").substring(6, 8));
//
//				subItemCell1 = subItemRow1.createCell(22);
//				subItemCell1.setCellValue(rs.getString("DELETE_FLAG").equals("1") ? "✔" : "");
//			}
			
			cnt += 1;
			
			headerRow = sheet1.createRow(cnt);
			
			HSSFCellStyle decimalStyle1 = workbook.createCellStyle();
			decimalStyle1.setFont(commonFont);
			decimalStyle1.setBorderTop(BorderStyle.THIN);
			decimalStyle1.setBorderBottom(BorderStyle.THIN);
			decimalStyle1.setBorderLeft(BorderStyle.THIN);
			decimalStyle1.setBorderRight(BorderStyle.THIN);
			decimalStyle1.setFillForegroundColor(IndexedColors.YELLOW.getIndex());
			decimalStyle1.setFillPattern(FillPatternType.SOLID_FOREGROUND);
			decimalStyle1.setDataFormat(format.getFormat("#,##0.000"));

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle);
				if (i == 17) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("합계");
				} else if (i == 18) {
					mergedHeaderCell.setCellStyle(decimalStyle1);
					mergedHeaderCell.setCellValue(sumTot);
				}
			}
			
			sumTitleTot += sumTot;

			cnt += 1;
			
			HSSFCellStyle headerSubStyle2 = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle2.setFont(commonFont);
			headerSubStyle2.setBorderTop(BorderStyle.THIN);
			headerSubStyle2.setBorderBottom(BorderStyle.THIN);
			headerSubStyle2.setBorderLeft(BorderStyle.THIN);
			headerSubStyle2.setBorderRight(BorderStyle.THIN);
			headerSubStyle2.setFillForegroundColor(IndexedColors.LAVENDER.getIndex());
			headerSubStyle2.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			// 헤더 재료비
			headerRow = sheet1.createRow(cnt);
			mergeData = new CellRangeAddress(cnt, cnt, 0, 22); // 4개행 병합
			sheet1.addMergedRegion(mergeData);

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle2);
				if (i == 0) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("조립비용");
				}
			}

			HSSFCellStyle headerSubStyle3 = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle3.setFont(commonFontSub1);
			headerSubStyle3.setBorderTop(BorderStyle.THIN);
			headerSubStyle3.setBorderBottom(BorderStyle.THIN);
			headerSubStyle3.setBorderLeft(BorderStyle.THIN);
			headerSubStyle3.setBorderRight(BorderStyle.THIN);
			headerSubStyle3.setAlignment(HorizontalAlignment.CENTER); // 가운데맞춤
			headerSubStyle3.setVerticalAlignment(VerticalAlignment.CENTER); // 버티컬 가운데 맞춤'
			headerSubStyle3.setFillForegroundColor(IndexedColors.LAVENDER.getIndex());
			headerSubStyle3.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			cnt += 1;

			Row subRow2 = sheet1.createRow(cnt);
			mergeData = new CellRangeAddress(cnt, cnt, 2, 3); // 4개행 병합
			sheet1.addMergedRegion(mergeData);

			Cell subCell2 = subRow2.createCell(0);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("공정순서");

			subCell2 = subRow2.createCell(1);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("품목코드");

			subCell2 = subRow2.createCell(2);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("공정명");

			subCell2 = subRow2.createCell(3);
			subCell2.setCellStyle(headerSubStyle3);

			subCell2 = subRow2.createCell(4);
			subCell2.setCellStyle(headerSubStyle3);

			subCell2 = subRow2.createCell(5);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("공정생산품명");

			subCell2 = subRow2.createCell(6);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("규격");

			subCell2 = subRow2.createCell(7);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("작업장");

			subCell2 = subRow2.createCell(8);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("단위");

			subCell2 = subRow2.createCell(9);
			subCell2.setCellStyle(headerSubStyle3);

			subCell2 = subRow2.createCell(10);
			subCell2.setCellStyle(headerSubStyle3);

			subCell2 = subRow2.createCell(11);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("단위소요량");

			subCell2 = subRow2.createCell(12);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("외주공정");

			subCell2 = subRow2.createCell(13);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("최종공정");

			subCell2 = subRow2.createCell(14);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("공수(sec)");

			subCell2 = subRow2.createCell(15);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("임율(원/sec)");

			subCell2 = subRow2.createCell(16);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("외주임율(원/sec)");

			subCell2 = subRow2.createCell(17);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("사내임율(원/sec)");

			subCell2 = subRow2.createCell(18);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("조립비(원)");

			subCell2 = subRow2.createCell(19);
			subCell2.setCellStyle(headerSubStyle3);

			subCell2 = subRow2.createCell(20);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("최종등록자");

			subCell2 = subRow2.createCell(21);
			subCell2.setCellStyle(headerSubStyle3);
			subCell2.setCellValue("최종등록일");

			subCell2 = subRow2.createCell(22);
			subCell2.setCellStyle(headerSubStyle3);

			sql = "EXEC SP_WSA423_02_LIST2" + "\r\n" + "@FACTORY_CODE='"
					+ (String) request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," + "\r\n"
					+ "@ITEM_CODE='" + (String) request.getParameter("ITEM_CODE").toString().trim().replace("'", "''")
					+ "'";

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);

			sumTot = 0.000;
			while (rs.next()) {
				cnt += 1;

				Row subItemRow1 = sheet1.createRow(cnt);
				mergeData = new CellRangeAddress(cnt, cnt, 2, 3); // 4개행 병합
				sheet1.addMergedRegion(mergeData);

				Cell subItemCell1 = subItemRow1.createCell(0);
				subItemCell1.setCellValue(rs.getString("WORK_SEQ"));

				subItemCell1 = subItemRow1.createCell(1);
				subItemCell1.setCellValue(rs.getString("PROD_CODE"));

				subItemCell1 = subItemRow1.createCell(2);
				subItemCell1.setCellValue(rs.getString("WORK_NAME"));

				subItemCell1 = subItemRow1.createCell(5);
				subItemCell1.setCellValue(rs.getString("MATERIAL_NAME"));

				subItemCell1 = subItemRow1.createCell(6);
				subItemCell1.setCellValue(rs.getString("MATERIAL_SPEC"));

				subItemCell1 = subItemRow1.createCell(7);
				subItemCell1.setCellValue(rs.getString("WORKCENTER_NAME"));

				subItemCell1 = subItemRow1.createCell(8);
				subItemCell1.setCellValue(rs.getString("UNIT_NAME"));

				subItemCell1 = subItemRow1.createCell(11);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("REQ_QTY"));

				subItemCell1 = subItemRow1.createCell(12);
				subItemCell1.setCellValue(rs.getString("OUT_SOURCING_FLAG").equals("1") ? "✔" : "");

				subItemCell1 = subItemRow1.createCell(13);
				subItemCell1.setCellValue(rs.getString("LAST_WORK_FLAG").equals("1") ? "✔" : "");

				subItemCell1 = subItemRow1.createCell(14);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("MAN_HOUR"));

				subItemCell1 = subItemRow1.createCell(15);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("MAN_RATE"));

				subItemCell1 = subItemRow1.createCell(16);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("OUT_MAN_RATE"));

				subItemCell1 = subItemRow1.createCell(17);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("IN_MAN_RATE"));

				subItemCell1 = subItemRow1.createCell(18);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("LABOR_COST"));
				
				sumTot += rs.getDouble("LABOR_COST");

				subItemCell1 = subItemRow1.createCell(20);
				subItemCell1.setCellValue(rs.getString("CHANGE_MAN_NAME"));

				subItemCell1 = subItemRow1.createCell(21);
				subItemCell1.setCellValue(rs.getString("OPTIME2").equals("") ? "" : rs.getString("OPTIME2").substring(0, 4) + "/"
						+ rs.getString("OPTIME2").substring(4, 6) + "/" + rs.getString("OPTIME2").substring(6, 8));
			}
			
			cnt += 1;
			
			headerRow = sheet1.createRow(cnt);
			
			HSSFCellStyle decimalStyle2 = workbook.createCellStyle();
			decimalStyle2.setFont(commonFont);
			decimalStyle2.setBorderTop(BorderStyle.THIN);
			decimalStyle2.setBorderBottom(BorderStyle.THIN);
			decimalStyle2.setBorderLeft(BorderStyle.THIN);
			decimalStyle2.setBorderRight(BorderStyle.THIN);
			decimalStyle2.setFillForegroundColor(IndexedColors.LAVENDER.getIndex());
			decimalStyle2.setFillPattern(FillPatternType.SOLID_FOREGROUND);
			decimalStyle2.setDataFormat(format.getFormat("#,##0.000"));

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle2);
				if (i == 17) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("합계");
				} else if (i == 18) {
					mergedHeaderCell.setCellStyle(decimalStyle2);
					mergedHeaderCell.setCellValue(sumTot);
				}
			}

			sumTitleTot += sumTot;

			HSSFCellStyle headerSubStyle4 = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle4.setFont(commonFont);
			headerSubStyle4.setBorderTop(BorderStyle.THIN);
			headerSubStyle4.setBorderBottom(BorderStyle.THIN);
			headerSubStyle4.setBorderLeft(BorderStyle.THIN);
			headerSubStyle4.setBorderRight(BorderStyle.THIN);
			headerSubStyle4.setFillForegroundColor(IndexedColors.AQUA.getIndex());
			headerSubStyle4.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			cnt += 1;

			// 헤더 재료비
			headerRow = sheet1.createRow(cnt);
			mergeData = new CellRangeAddress(cnt, cnt, 0, 22); // 4개행 병합
			sheet1.addMergedRegion(mergeData);

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle4);
				if (i == 0) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("기타노무비");
				}
			}

			HSSFCellStyle headerSubStyle5 = workbook.createCellStyle(); // 전체 헤더
			headerSubStyle5.setFont(commonFontSub1);
			headerSubStyle5.setBorderTop(BorderStyle.THIN);
			headerSubStyle5.setBorderBottom(BorderStyle.THIN);
			headerSubStyle5.setBorderLeft(BorderStyle.THIN);
			headerSubStyle5.setBorderRight(BorderStyle.THIN);
			headerSubStyle5.setAlignment(HorizontalAlignment.CENTER); // 가운데맞춤
			headerSubStyle5.setVerticalAlignment(VerticalAlignment.CENTER); // 버티컬 가운데 맞춤'
			headerSubStyle5.setFillForegroundColor(IndexedColors.AQUA.getIndex());
			headerSubStyle5.setFillPattern(FillPatternType.SOLID_FOREGROUND);

			cnt += 1;

			Row subRow3 = sheet1.createRow(cnt);
			mergeData = new CellRangeAddress(cnt, cnt, 0, 15); // 4개행 병합
			sheet1.addMergedRegion(mergeData);

			Cell subCell3 = subRow3.createCell(0);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("기타노무비 항목명");

			subCell3 = subRow3.createCell(1);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(2);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(3);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(4);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(5);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(6);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(7);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(8);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(9);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(10);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(11);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(12);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(13);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(14);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(15);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(16);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("공수(sec)");

			subCell3 = subRow3.createCell(17);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("임율(원/sec)");

			subCell3 = subRow3.createCell(18);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("금액(원)");

			subCell3 = subRow3.createCell(19);
			subCell3.setCellStyle(headerSubStyle5);

			subCell3 = subRow3.createCell(20);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("최종등록자");

			subCell3 = subRow3.createCell(21);
			subCell3.setCellStyle(headerSubStyle5);
			subCell3.setCellValue("최종등록일");

			subCell3 = subRow3.createCell(22);
			subCell3.setCellStyle(headerSubStyle5);

			sql = "EXEC SP_WSA423_02_LIST3" + "\r\n" + "@FACTORY_CODE='"
					+ (String) request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," + "\r\n"
					+ "@ITEM_CODE='" + (String) request.getParameter("ITEM_CODE").toString().trim().replace("'", "''")
					+ "'";

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);

			sumTot = 0.000;
			while (rs.next()) {
				cnt += 1;

				Row subItemRow1 = sheet1.createRow(cnt);
				mergeData = new CellRangeAddress(cnt, cnt, 0, 15); // 4개행 병합
				sheet1.addMergedRegion(mergeData);

				Cell subItemCell1 = subItemRow1.createCell(0);
				subItemCell1.setCellValue(rs.getString("COL_NAME"));

				subItemCell1 = subItemRow1.createCell(16);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("MAN_HOUR"));

				subItemCell1 = subItemRow1.createCell(17);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("MAN_RATE"));

				subItemCell1 = subItemRow1.createCell(18);
				subItemCell1.setCellStyle(decimalStyle);
				subItemCell1.setCellValue(rs.getDouble("AMT"));
				
				sumTot += rs.getDouble("AMT");

				subItemCell1 = subItemRow1.createCell(20);
				subItemCell1.setCellValue(rs.getString("CHANGE_MAN_NAME"));

				subItemCell1 = subItemRow1.createCell(21);
				subItemCell1.setCellValue(rs.getString("OPTIME2").equals("") ? "" : rs.getString("OPTIME2").substring(0, 4) + "/"
						+ rs.getString("OPTIME2").substring(4, 6) + "/" + rs.getString("OPTIME2").substring(6, 8));
			}
			
			cnt += 1;
			
			headerRow = sheet1.createRow(cnt);
			
			HSSFCellStyle decimalStyle3 = workbook.createCellStyle();
			decimalStyle3.setFont(commonFont);
			decimalStyle3.setBorderTop(BorderStyle.THIN);
			decimalStyle3.setBorderBottom(BorderStyle.THIN);
			decimalStyle3.setBorderLeft(BorderStyle.THIN);
			decimalStyle3.setBorderRight(BorderStyle.THIN);
			decimalStyle3.setFillForegroundColor(IndexedColors.AQUA.getIndex());
			decimalStyle3.setFillPattern(FillPatternType.SOLID_FOREGROUND);
			decimalStyle3.setDataFormat(format.getFormat("#,##0.000"));

			for (int i = 0; i < 23; i++) {
				Cell mergedHeaderCell = headerRow.createCell(i);
				mergedHeaderCell.setCellStyle(headerSubStyle4);
				if (i == 17) { // 첫 번째 셀에만 값 설정
					mergedHeaderCell.setCellValue("합계");
				} else if (i == 18) {
					mergedHeaderCell.setCellStyle(decimalStyle3);
					mergedHeaderCell.setCellValue(sumTot);
				}
			}

			sumTitleTot += sumTot;
			
			HSSFCellStyle decimalStyle4 = workbook.createCellStyle();
			decimalStyle4.setFont(commonFont);
			decimalStyle4.setBorderTop(BorderStyle.THIN);
			decimalStyle4.setBorderBottom(BorderStyle.THIN);
			decimalStyle4.setBorderLeft(BorderStyle.THIN);
			decimalStyle4.setBorderRight(BorderStyle.THIN);
			decimalStyle4.setFillForegroundColor(IndexedColors.PINK.getIndex());
			decimalStyle4.setFillPattern(FillPatternType.SOLID_FOREGROUND);
			decimalStyle4.setDataFormat(format.getFormat("#,##0.000"));

			Cell mergedHeaderTitleCell = headerTitleRow.createCell(1);
			mergedHeaderTitleCell.setCellStyle(decimalStyle4);
			mergedHeaderTitleCell.setCellValue(sumTitleTot);

			File folder = new File(EXCEL_DIRECTORY);

			// 파일 존재 여부 판단
			if (folder.isDirectory()) {
				log.info("OK 파일 있습니다.");
			} else {
				log.info("그런 파일 없습니다.");
				String mkFolder = EXCEL_DIRECTORY;
				File desti = new File(mkFolder);
				desti.mkdirs();
			}

			File file = new File(EXCEL_DIRECTORY, fileName);

			FileOutputStream fileOutput = new FileOutputStream(file);
			workbook.write(fileOutput);

			String browser = req.getHeader("User-Agent");
			if (browser.indexOf("MSIE") > -1) {
				fileName = URLEncoder.encode(fileName, "UTF-8").replaceAll("\\+", "%20");
			} else if (browser.indexOf("Trident") > -1) { // IE11
				fileName = URLEncoder.encode(fileName, "UTF-8").replaceAll("\\+", "%20");
			} else if (browser.indexOf("Firefox") > -1) {
				fileName = "\"" + new String(fileName.getBytes("UTF-8"), "8859_1") + "\"";
			} else if (browser.indexOf("Opera") > -1) {
				fileName = "\"" + new String(fileName.getBytes("UTF-8"), "8859_1") + "\"";
			} else if (browser.indexOf("Chrome") > -1) {
				StringBuffer sb = new StringBuffer();
				for (int i = 0; i < fileName.length(); i++) {
					char c = fileName.charAt(i);
					if (c > '~') {
						sb.append(URLEncoder.encode("" + c, "UTF-8"));
					} else {
						sb.append(c);
					}
				}
				fileName = sb.toString();
			} else if (browser.indexOf("Safari") > -1) {
				fileName = "\"" + new String(fileName.getBytes("UTF-8"), "8859_1") + "\"";
			} else {
				fileName = "\"" + new String(fileName.getBytes("UTF-8"), "8859_1") + "\"";
			}

			res.setContentType("application/octet-stream");
			res.setContentLength((int) file.length());// 콘텐트 크기 지정
			res.setHeader("Content-Disposition", "attachment; filename=" + fileName);
			res.setHeader("Content-Transfer-Encoding", "binary");
			res.setHeader("Pragma", "no-cache;");
			res.setHeader("Expires", "-1;");

			BufferedOutputStream bos = new BufferedOutputStream(res.getOutputStream());
			BufferedInputStream bis = new BufferedInputStream(new FileInputStream(file));

			byte[] buffer1 = new byte[1024];
			int len = -1;
			while ((len = bis.read(buffer1)) != -1) {
				bos.write(buffer1, 0, len);
			}

			fileOutput.close();
			workbook.close();
			bis.close();
			bos.close();

			deleteAllFiles(EXCEL_DIRECTORY);

		} catch (Exception e) {
			// throw new ServletException(e);

			try {
				if (conn != null) {
					conn.rollback();
				}
			} catch (Exception exConn) {
			}

			strSuccess = "false";
			strMsg = e.toString();
			if (strMsg.contains(":") == true) {
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;

		} finally {
			try {
				if (rs != null) {
					rs.close();
				}
			} catch (Exception exRs) {
			}
			try {
				if (stmt != null) {
					stmt.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (stmtRead != null) {
					stmtRead.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (conn != null) {
					conn.close();
				}
			} catch (Exception exConn) {
			}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		if (strSuccess == "false" || strSuccess.equals("false")) {

			response.setContentType("text/html; charset=UTF-8");
			PrintWriter out = response.getWriter();
			out.print(returnObject);
			out.flush();
			out.close();
		}
	}

	public void deleteAllFiles(String path) {
		File file = new File(path);
		// 폴더내 파일을 배열로 가져온다.
		File[] tempFile = file.listFiles();

		if (tempFile.length > 0) {
			for (int i = 0; i < tempFile.length; i++) {
				if (tempFile[i].isFile()) {
					tempFile[i].delete();
				} else {
					// 재귀함수
					deleteAllFiles(tempFile[i].getPath());
				}
				tempFile[i].delete();
			}
			file.delete();
		}
	}
}
