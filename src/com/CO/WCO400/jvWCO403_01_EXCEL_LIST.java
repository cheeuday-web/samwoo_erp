package com.CO.WCO400;

import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;

import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/CO/WCO400/jvWCO403_01_EXCEL_LIST")
public class jvWCO403_01_EXCEL_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

			JSONArray itemList = new JSONArray();
			
		try {	
			DataFormatter formatter = new DataFormatter();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			List<FileItem> multiparts = new ServletFileUpload(new DiskFileItemFactory()).parseRequest((HttpServletRequest) request);
			Workbook tempWorkbook = null;
			for (FileItem item : multiparts) {	//일반 파리미터도 multiparts안에 들어있기 떄문에, formfield가 아닌 filefield를 찾아 workbook에 담아준다.
				
				if (!item.isFormField()) {
					tempWorkbook = WorkbookFactory.create(item.getInputStream());
					break;
				}
			}

			try (Workbook workbook = tempWorkbook) {
				Sheet sheet = workbook.getSheetAt(0);				
				// 행을 가져옵니다.
				int rows = 0;
				for (Row row : sheet) {
					if (rows > 0) {
						// cell (행의 각 열) 을 가져옵니다.
				        String record = "";
				        String value = null;
				        
				        int cells = row.getPhysicalNumberOfCells();
				        int columnindex = 0;
				        JSONObject cellJson = new JSONObject();
						for(columnindex = 0; columnindex<=cells; columnindex++){
							Cell cell = row.getCell(columnindex);
							
							if (cell != null) {
								if (cell.getCellType() == CellType.STRING) {
									value = cell.getStringCellValue().trim();
								} else if (cell.getCellType() == CellType.NUMERIC) {
									if( DateUtil.isCellDateFormatted(cell)) {
										Date date = cell.getDateCellValue();
										value = new SimpleDateFormat("yyyy-MM-dd").format(date);
									} else {
										value = String.valueOf(cell.getNumericCellValue());
									}

								} else { 
									value = formatter.formatCellValue(cell);
								}
														
								cellJson.put(columnindex, value);
							}
				        }

						if (cellJson.get(1) != null && !cellJson.get(1).equals("")) {
							JSONObject tempJson = new JSONObject();
							tempJson.put("SEQ", 						cellJson.get(0));
							tempJson.put("KO", 						cellJson.get(1));
							tempJson.put("EN", 					cellJson.get(2));
							tempJson.put("CN", 							cellJson.get(3));
							tempJson.put("VN", 							cellJson.get(4));
							tempJson.put("TH", 						cellJson.get(5));
							
							itemList.add(tempJson);
						}
					}
					rows += 1;
				}
				workbook.close();
			}
		} catch (Exception e) {
			throw new ServletException(e);
		} finally {

		}

		JSONObject tempJson = new JSONObject();
		tempJson.put("success", true);
		tempJson.put("data", itemList);
		PrintWriter out = response.getWriter();
		out.print(tempJson);
		out.flush();
	}
}
