/***************************************************************************
 * 프로그램명 : 기준정보>표준BOM관리>표준BOM 역전개 일괄반영
 * 파  일  명 : jvWCO505_AllSave.java
 * 작  성  자 : System
 * 작  성  일 : 2026.02.25
 * 수정이력
 *    1.
 *       - 수정자   : Copilot
 *       - 수정내역 : 기준 구성품의 최신 하위구성을 선택 BOM에 일괄 반영하도록 변경

 * 설      명 : 표준 BOM 역전개 대상 BOM에 최신 하위구성을 일괄 반영
 ***************************************************************************/
package com.CO.WCO500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/CO/WCO500/jvWCO505_AllSave")
public class jvWCO505_AllSave extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String strMsg = "";
		String strSuccess = "true";

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"),
					sc.getInitParameter("username"),
					sc.getInitParameter("password"));

			request.setCharacterEncoding("UTF-8");
			conn.setAutoCommit(false);

			String sourceMaterialCode = sanitize(request.getParameter("SOURCE_MATERIAL_CODE"));
			String opmanCode = sanitize(request.getParameter("OPMAN_CODE"));
			String targetData = request.getParameter("TARGET_DATA");

			if (sourceMaterialCode.length() == 0 || opmanCode.length() == 0 || targetData == null) {
				throw new Exception("필수 파라미터가 누락되었습니다.");
			}

			List<String> targetMaterialCodes = parseTargetMaterialCodes(targetData, sourceMaterialCode);
			if (targetMaterialCodes.isEmpty()) {
				throw new Exception("반영할 BOM이 선택되지 않았습니다.");
			}

			List<BomItem> sourceBomItems = loadBomItems(conn, sourceMaterialCode);

			int processedCount = 0;
			int skippedCount = 0;
			int insertedCount = 0;

			for (String targetMaterialCode : targetMaterialCodes) {
				List<BomItem> targetBomItems = loadBomItems(conn, targetMaterialCode);
				if (!containsSourceAnchor(targetBomItems, sourceMaterialCode)) {
					skippedCount++;
					continue;
				}

				List<BomItem> rebuiltBomItems = rebuildTargetBom(
						targetBomItems,
						sourceBomItems,
						sourceMaterialCode,
						targetMaterialCode);

				replaceBomItems(conn, targetMaterialCode, targetBomItems, rebuiltBomItems, opmanCode);

				processedCount++;
				insertedCount += rebuiltBomItems.size();
			}

			conn.commit();

			strMsg = "최신 BOM구성 반영이 완료되었습니다. (처리 BOM: "
					+ processedCount
					+ "개, 제외 BOM: "
					+ skippedCount
					+ "개, 저장 구성품: "
					+ insertedCount
					+ "개)";

		} catch (Exception e) {

			try {
				if (conn != null) {
					conn.rollback();
				}
			} catch (Exception exConn) {
			}

			strSuccess = "false";
			strMsg = e.toString();
			if (strMsg.contains(":")) {
				String[] string = strMsg.split(":", 2);
				strMsg = string[1];
			}

		} finally {
			try { if (rs != null) { rs.close(); } } catch (Exception exRs) {}
			try { if (stmt != null) { stmt.close(); } } catch (Exception exStmt) {}
			try { if (conn != null) { conn.close(); } } catch (Exception exConn) {}
		}

		JSONObject returnObject = new JSONObject();
		returnObject.put("success", strSuccess);
		returnObject.put("data", "");
		returnObject.put("message", strMsg);

		response.setContentType("application/json; charset=UTF-8");
		PrintWriter out = response.getWriter();
		out.print(returnObject.toJSONString());
		out.flush();
		out.close();
	}

	private List<String> parseTargetMaterialCodes(String targetData, String sourceMaterialCode) throws Exception {
		JSONParser parser = new JSONParser();
		JSONArray targetArray = (JSONArray) parser.parse(targetData);
		Set<String> targetCodes = new LinkedHashSet<String>();

		for (int i = 0; i < targetArray.size(); i++) {
			Object targetObject = targetArray.get(i);
			if (targetObject == null) {
				continue;
			}

			String materialCode = sanitize(targetObject.toString());
			if (materialCode.length() == 0 || materialCode.equals(sourceMaterialCode)) {
				continue;
			}

			targetCodes.add(materialCode);
		}

		return new ArrayList<String>(targetCodes);
	}

	private boolean containsSourceAnchor(List<BomItem> targetBomItems, String sourceMaterialCode) {
		for (int i = 0; i < targetBomItems.size(); i++) {
			if (sourceMaterialCode.equals(targetBomItems.get(i).childCode)) {
				return true;
			}
		}
		return false;
	}

	private List<BomItem> rebuildTargetBom(
			List<BomItem> targetBomItems,
			List<BomItem> sourceBomItems,
			String sourceMaterialCode,
			String targetMaterialCode) {

		List<BomItem> rebuiltBomItems = new ArrayList<BomItem>();

		for (int index = 0; index < targetBomItems.size(); index++) {
			BomItem targetItem = targetBomItems.get(index);
			rebuiltBomItems.add(targetItem.copy());

			if (!sourceMaterialCode.equals(targetItem.childCode)) {
				continue;
			}

			int anchorLevel = targetItem.bomLevel;

			index++;
			while (index < targetBomItems.size() && targetBomItems.get(index).bomLevel > anchorLevel) {
				index++;
			}
			index--;

			for (int sourceIndex = 0; sourceIndex < sourceBomItems.size(); sourceIndex++) {
				BomItem sourceItem = sourceBomItems.get(sourceIndex).copy();
				sourceItem.itemCode = targetMaterialCode;
				sourceItem.colSeq = 0;
				sourceItem.bomLevel = anchorLevel + sourceItem.bomLevel;
				sourceItem.isNewRow = true;
				rebuiltBomItems.add(sourceItem);
			}
		}

		for (int i = 0; i < rebuiltBomItems.size(); i++) {
			rebuiltBomItems.get(i).viewSeq = i + 1;
		}

		return rebuiltBomItems;
	}

	private List<BomItem> loadBomItems(Connection conn, String materialCode) throws Exception {
		List<BomItem> bomItems = new ArrayList<BomItem>();
		Statement stmtRead = null;
		ResultSet rsRead = null;

		String sql = "EXEC SP_WCO503_01_LIST"
				+ "\r\n" + "@ITEM_CODE='" + materialCode + "'"
				+ "\r\n" + ", @ALTER_ITEM_CODE=''";

		try {
			stmtRead = conn.createStatement();
			rsRead = stmtRead.executeQuery(sql);

			while (rsRead.next()) {
				BomItem bomItem = new BomItem();
				bomItem.itemCode = sanitize(rsRead.getString("ITEM_CODE"));
				bomItem.colSeq = getInt(rsRead, "COL_SEQ", 0);
				bomItem.parentCode = sanitize(rsRead.getString("PARENT_CODE"));
				bomItem.childCode = sanitize(rsRead.getString("CHILD_CODE"));
				bomItem.bomLevel = getInt(rsRead, "BOM_LEVEL", 0);
				bomItem.bomFlag = sanitize(rsRead.getString("BOM_FLAG"));
				bomItem.viewSeq = getInt(rsRead, "VIEW_SEQ", 0);
				bomItem.needQuantity = getDouble(rsRead, "NEED_QUNTINITY", 0);
				bomItem.subAssyFlag = toFlag(rsRead.getObject("SUB_ASSY_FLAG"));
				bomItem.caOutFlag = toFlag(rsRead.getObject("CA_OUT_FLAG"));
				bomItem.etc = sanitize(rsRead.getString("ETC"));
				bomItems.add(bomItem);
			}
		} finally {
			try { if (rsRead != null) { rsRead.close(); } } catch (Exception exRs) {}
			try { if (stmtRead != null) { stmtRead.close(); } } catch (Exception exStmt) {}
		}

		return bomItems;
	}

	private void replaceBomItems(
			Connection conn,
			String targetMaterialCode,
			List<BomItem> targetBomItems,
			List<BomItem> rebuiltBomItems,
			String opmanCode)
			throws Exception {

		PreparedStatement stmtDelete = null;
		PreparedStatement stmtInsert = null;

		try {
			Set<Integer> retainedColSeqSet = new HashSet<Integer>();
			int nextColSeq = 0;

			for (int i = 0; i < targetBomItems.size(); i++) {
				BomItem targetBomItem = targetBomItems.get(i);
				if (targetBomItem.colSeq > nextColSeq) {
					nextColSeq = targetBomItem.colSeq;
				}
			}

			for (int i = 0; i < rebuiltBomItems.size(); i++) {
				BomItem bomItem = rebuiltBomItems.get(i);
				if (!bomItem.isNewRow && bomItem.colSeq > 0) {
					retainedColSeqSet.add(Integer.valueOf(bomItem.colSeq));
				}
			}

			String deleteSql = "DELETE FROM TCO501 WHERE ITEM_CODE = ? AND COL_SEQ = ?";
			stmtDelete = conn.prepareStatement(deleteSql);

			for (int i = 0; i < targetBomItems.size(); i++) {
				BomItem targetBomItem = targetBomItems.get(i);
				if (!retainedColSeqSet.contains(Integer.valueOf(targetBomItem.colSeq))) {
					stmtDelete.setString(1, targetMaterialCode);
					stmtDelete.setInt(2, targetBomItem.colSeq);
					stmtDelete.addBatch();
				}
			}
			stmtDelete.executeBatch();

			for (int index = 0; index < rebuiltBomItems.size(); index++) {
				BomItem bomItem = rebuiltBomItems.get(index);
				if (bomItem.bomLevel == 0) {
					continue;
				}

				if (bomItem.isNewRow || bomItem.colSeq <= 0) {
					nextColSeq++;
					bomItem.colSeq = nextColSeq;
				}
				bomItem.viewSeq = index + 1;

				String sql = "EXEC SP_WCO503_01_IUD "
						+ "\r\n" + " @ITEM_CODE            = '" + bomItem.itemCode + "'"
						+ "\r\n" + ",@COL_SEQ            =  " + bomItem.colSeq
						+ "\r\n" + ",@PARENT_CODE        = '" + bomItem.parentCode + "'"
						+ "\r\n" + ",@CHILD_CODE         = '" + bomItem.childCode + "'"
						+ "\r\n" + ",@BOM_LEVEL          =  " + bomItem.bomLevel
						+ "\r\n" + ",@BOM_FLAG           = '" + defaultIfEmpty(bomItem.bomFlag, "003") + "'"
						+ "\r\n" + ",@VIEW_SEQ           =  " + bomItem.viewSeq
						+ "\r\n" + ",@NEED_QUNTINITY     =  " + bomItem.needQuantity
						+ "\r\n" + ",@SUB_ASSY_FLAG      =  '" + bomItem.subAssyFlag + "'"
						+ "\r\n" + ",@CA_OUT_FLAG        =  '" + bomItem.caOutFlag + "'"
						+ "\r\n" + ",@ETC                =  '" + bomItem.etc + "'"
						+ "\r\n" + ",@OPMAN_CODE         =  '" + opmanCode + "'"
						+ "\r\n" + ",@IUD                =  'IU'";

				stmtInsert = conn.prepareStatement(sql);
				stmtInsert.executeUpdate();
				stmtInsert.close();
				stmtInsert = null;
			}
		} finally {
			try { if (stmtInsert != null) { stmtInsert.close(); } } catch (Exception exStmt) {}
			try { if (stmtDelete != null) { stmtDelete.close(); } } catch (Exception exStmt) {}
		}
	}

	private int getInt(ResultSet rs, String columnName, int defaultValue) {
		try {
			String value = rs.getString(columnName);
			if (value == null || value.trim().length() == 0) {
				return defaultValue;
			}
			return Integer.parseInt(value.trim());
		} catch (Exception ex) {
			return defaultValue;
		}
	}

	private double getDouble(ResultSet rs, String columnName, double defaultValue) {
		try {
			String value = rs.getString(columnName);
			if (value == null || value.trim().length() == 0) {
				return defaultValue;
			}
			return Double.parseDouble(value.trim());
		} catch (Exception ex) {
			return defaultValue;
		}
	}

	private String toFlag(Object value) {
		if (value == null) {
			return "0";
		}

		String text = value.toString().trim();
		if (text.equalsIgnoreCase("true") || text.equals("1")) {
			return "1";
		}

		return "0";
	}

	private String sanitize(String value) {
		if (value == null) {
			return "";
		}
		return value.trim().replace("'", "''");
	}

	private String defaultIfEmpty(String value, String defaultValue) {
		if (value == null || value.trim().length() == 0) {
			return defaultValue;
		}
		return value;
	}

	private static class BomItem {
		String itemCode = "";
		int colSeq = 0;
		String parentCode = "";
		String childCode = "";
		int bomLevel = 0;
		String bomFlag = "003";
		int viewSeq = 0;
		double needQuantity = 0;
		String subAssyFlag = "0";
		String caOutFlag = "0";
		String etc = "";
		boolean isNewRow = false;

		BomItem copy() {
			BomItem copiedItem = new BomItem();
			copiedItem.itemCode = this.itemCode;
			copiedItem.colSeq = this.colSeq;
			copiedItem.parentCode = this.parentCode;
			copiedItem.childCode = this.childCode;
			copiedItem.bomLevel = this.bomLevel;
			copiedItem.bomFlag = this.bomFlag;
			copiedItem.viewSeq = this.viewSeq;
			copiedItem.needQuantity = this.needQuantity;
			copiedItem.subAssyFlag = this.subAssyFlag;
			copiedItem.caOutFlag = this.caOutFlag;
			copiedItem.etc = this.etc;
			copiedItem.isNewRow = this.isNewRow;
			return copiedItem;
		}
	}
}
