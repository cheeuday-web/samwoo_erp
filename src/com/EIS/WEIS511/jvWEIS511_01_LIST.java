package com.EIS.WEIS511;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/EIS/WEIS511/jvWEIS511_01_LIST")
public class jvWEIS511_01_LIST extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {

        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        String strMsg = "";
        String systemMsg = "";
        String strSuccess = "true";

        JSONObject returnObject = new JSONObject();
        JSONArray rootNodes = new JSONArray();

        try {

            ServletContext sc = this.getServletContext();
            Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            conn = ds.getConnection();

            request.setCharacterEncoding("UTF-8");

            String factoryCode = getParam(request, "FACTORY_CODE");
            String dateFrom = getParam(request, "DATE_FROM");
            String dateTo = getParam(request, "DATE_TO");
            String plantCode = getParam(request, "PLANT_CODE");
            String searchName = getParam(request, "SEARCH_NAME");
            String opmanCode = getParam(request, "OPMAN_CODE");
            if (opmanCode.isEmpty()) opmanCode = "0000";

            String sql = "EXEC SP_WEIS511_01_LIST ?, ?, ?, ?, ?, ?";
            log.info("SP_WEIS511_01_LIST params: {}, {}, {}, {}, {}, {}",
                    factoryCode, dateFrom, dateTo, plantCode, searchName, opmanCode);

            stmt = conn.prepareStatement(sql);
            stmt.setString(1, factoryCode);
            stmt.setString(2, dateFrom);
            stmt.setString(3, dateTo);
            stmt.setString(4, plantCode);
            stmt.setString(5, searchName);
            stmt.setString(6, opmanCode);
            rs = stmt.executeQuery();

            // 전체 노드 저장 (고유 id 기반)
            Map<String, JSONObject> nodeMap = new LinkedHashMap<>();
            // 자식 고유 id → 부모 고유 id 매핑 - 하나의 자식이 여러 부모를 가질 수 있음
            Map<String, Set<String>> childToParentMap = new LinkedHashMap<>();

            while (rs.next()) {

                String pCode = safeString(rs.getString("P_MATERIAL_CODE"));
                String pName = safeString(rs.getString("P_MATERIAL_NAME"));
                String pSpec = safeString(rs.getString("P_MATERIAL_SPEC"));
                String pFlag = safeString(rs.getString("P_MATERIAL_FLAG_NAME"));
                String matLot = safeString(rs.getString("MAT_LOT_INFO"));

                String cCode = safeString(rs.getString("C_MATERIAL_CODE"));
                String cName = safeString(rs.getString("C_MATERIAL_NAME"));
                String cSpec = safeString(rs.getString("C_MATERIAL_SPEC"));
                String cFlag = safeString(rs.getString("C_MATERIAL_FLAG_NAME"));
                String prodLot = safeString(rs.getString("PROD_LOT_INFO"));

                String levelNo = safeString(rs.getString("LEVEL_NO"));
                String prodDate = formatDate(rs.getString("PROD_DATE"));
                String inputDate = formatDate(rs.getString("INPUT_DATE"));
                double outputQty = parseDouble(rs.getString("OUTPUT_QTY"));
                double prodQty = parseDouble(rs.getString("PROD_QTY"));

                String customerName = safeString(rs.getString("CUSTOMER_NAME"));

                /* ===============================
                   부모 노드 (투입 기준) - 고유 id 생성
                   =============================== */
                String parentUniqueId = pCode + "|" + matLot;

                JSONObject parentNode = nodeMap.get(parentUniqueId);
                if (parentNode == null) {
                    parentNode = new JSONObject();
                    parentNode.put("id", parentUniqueId);
                    parentNode.put("text", buildText(pName, matLot, pCode, inputDate, customerName, true));
                    parentNode.put("MATERIAL_CODE", pCode);
                    parentNode.put("MATERIAL_NAME", pName);
                    parentNode.put("MATERIAL_SPEC", pSpec);
                    parentNode.put("MATERIAL_FLAG_NAME", pFlag);
                    parentNode.put("LOT_INFO", matLot);
                    parentNode.put("LEVEL_NO", levelNo);
                    parentNode.put("OUTPUT_QTY", outputQty);
                    parentNode.put("PROD_QTY", prodQty);
                    parentNode.put("PROD_DATE", prodDate);
                    parentNode.put("INPUT_DATE", inputDate);
                    parentNode.put("CUSTOMER_NAME", customerName);
                    parentNode.put("expanded", true);
                    parentNode.put("children", new JSONArray());
                    nodeMap.put(parentUniqueId, parentNode);
                }

                /* ===============================
                   자식 노드 (생산품) - 고유 id 생성
                   =============================== */
                if (!cCode.isEmpty() && !prodLot.isEmpty()) {
                    String childUniqueId = cCode + "|" + prodLot;

                    JSONObject childNode = nodeMap.get(childUniqueId);
                    if (childNode == null) {
                        childNode = new JSONObject();
                        childNode.put("id", childUniqueId);
                        childNode.put("text", buildText(cName, prodLot, cCode));
                        childNode.put("MATERIAL_CODE", cCode);
                        childNode.put("MATERIAL_NAME", cName);
                        childNode.put("MATERIAL_SPEC", cSpec);
                        childNode.put("MATERIAL_FLAG_NAME", cFlag);
                        childNode.put("LOT_INFO", prodLot);
                        childNode.put("LEVEL_NO", String.valueOf(Integer.parseInt(levelNo) + 1));
                        childNode.put("OUTPUT_QTY", outputQty);
                        childNode.put("PROD_QTY", prodQty);
                        childNode.put("PROD_DATE", prodDate);
                        childNode.put("INPUT_DATE", inputDate);
                        childNode.put("CUSTOMER_NAME", customerName);
                        childNode.put("expanded", true);
                        childNode.put("children", new JSONArray());
                        nodeMap.put(childUniqueId, childNode);
                    }

                    // 자식 고유 id → 부모 고유 id 연결 정보 (다중 부모 지원)
                    if (!childToParentMap.containsKey(childUniqueId)) {
                        childToParentMap.put(childUniqueId, new HashSet<>());
                    }
                    childToParentMap.get(childUniqueId).add(parentUniqueId);
                }
            }

            /* ===============================
               트리 연결 (다중 부모 지원 - 깊은 복사)
               =============================== */
            for (Map.Entry<String, Set<String>> entry : childToParentMap.entrySet()) {
                String childUniqueId = entry.getKey();
                Set<String> parentUniqueIds = entry.getValue();
                
                JSONObject originalChild = nodeMap.get(childUniqueId);
                
                // 모든 부모에게 이 자식을 추가 (각 부모마다 독립적인 복사본 생성)
                int parentCount = 0;
                for (String parentUniqueId : parentUniqueIds) {
                    JSONObject parent = nodeMap.get(parentUniqueId);

                    if (parent != null && originalChild != null) {
                        JSONArray parentChildren = (JSONArray) parent.get("children");
                        
                        // 중복 자식 추가 방지
                        boolean exists = false;
                        for (Object existingChild : parentChildren) {
                            JSONObject existingNode = (JSONObject) existingChild;
                            if (existingNode.get("id").toString().startsWith(childUniqueId)) {
                                exists = true;
                                break;
                            }
                        }
                        
                        if (!exists) {
                            // 모든 부모에거 복사본 추가 (첫 번째도 복사본 사용)
                            JSONObject childToAdd = deepCloneNode(originalChild);
                            
                            if (parentCount > 0) {
                                // 두 번째 이상의 그룹에서는 id에 카운트 추가
                                String clonedId = childUniqueId + "_" + parentCount;
                                childToAdd.put("id", clonedId);
                                updateClonedNodeIds(childToAdd, parentCount);
                            }
                            
                            // 부모의 레벨에 맞게 자식 레벨 조정
                            adjustChildLevelNo(childToAdd, parent);
                            parentCount++;
                            
                            parentChildren.add(childToAdd);
                            parent.put("leaf", false);
                        }
                    }
                }
            }

            /* ===============================
               루트 노드 판정 (부모가 없는 노드들)
               =============================== */
            for (JSONObject node : nodeMap.values()) {
                String nodeId = (String) node.get("id");
                // 자식 맵에 없으면 루트
                if (!childToParentMap.containsKey(nodeId)) {
                    rootNodes.add(node);
                }
            }

            // leaf 처리
            for (JSONObject node : nodeMap.values()) {
                JSONArray children = (JSONArray) node.get("children");
                if (children == null || children.isEmpty()) {
                    node.put("leaf", true);
                }
            }

        } catch (Exception e) {

            try { if (conn != null) conn.rollback(); } catch (Exception ignore) {}

            strSuccess = "false";
            systemMsg = e.toString();

            if (systemMsg.contains(":")) {
                strMsg = systemMsg.split(":")[1];
            } else {
                strMsg = systemMsg;
            }

            if (systemMsg.contains("NullPointerException")) {
                strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
            } else if (systemMsg.contains("SQLServerException")) {
                strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
            }

        } finally {
            try { if (rs != null) rs.close(); } catch (Exception ignore) {}
            try { if (stmt != null) stmt.close(); } catch (Exception ignore) {}
            try { if (conn != null) conn.close(); } catch (Exception ignore) {}
        }

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("children", rootNodes);

        response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
        out.print(returnObject);
        out.flush();
        out.close();
    }

    /* ===============================
       공통 유틸
       =============================== */

    private String getParam(ServletRequest request, String name) {
        String value = request.getParameter(name);
        return value == null ? "" : value.trim();
    }

    private String safeString(String value) {
        return value == null ? "" : value.trim();
    }

    private double parseDouble(String value) {
        try {
            return value == null || value.trim().isEmpty() ? 0 : Double.parseDouble(value.trim());
        } catch (Exception e) {
            return 0;
        }
    }

    private String formatDate(String value) {
        String v = safeString(value);
        if (v.length() >= 8) {
            return v.substring(0, 4) + "-" + v.substring(4, 6) + "-" + v.substring(6, 8);
        }
        return v;
    }

    private String buildText(String name, String lotNo, String code, String inputDate, String customerName, boolean showDetails) {
        StringBuilder sb = new StringBuilder();
        
        if (!safeString(name).isEmpty() && !safeString(lotNo).isEmpty()) {
            sb.append(name).append(" (LOT: ").append(lotNo).append(")");
        } else if (!safeString(name).isEmpty()) {
            sb.append(name);
        } else if (!safeString(code).isEmpty() && !safeString(lotNo).isEmpty()) {
            sb.append(code).append(" (LOT: ").append(lotNo).append(")");
        } else {
            sb.append(safeString(code).isEmpty() ? "-" : code);
        }
        
        if (showDetails) {
            if (!safeString(inputDate).isEmpty()) {
                sb.append(" | 입고: ").append(inputDate);
            }
            if (!safeString(customerName).isEmpty()) {
                sb.append(" | 매입처: ").append(customerName);
            }
        }
        
        return sb.toString();
    }

    private String buildText(String name, String lotNo, String code) {
        return buildText(name, lotNo, code, "", "", false);
    }

    /* ===============================
       복사된 노드의 LEVEL_NO 조정
       =============================== */
    @SuppressWarnings("unchecked")
    private void adjustChildLevelNo(JSONObject node, JSONObject parent) {
        // 부모의 LEVEL_NO를 기반으로 자식 레벨 계산
        String parentLevelStr = (String) parent.get("LEVEL_NO");
        int parentLevel = 1;
        try {
            parentLevel = Integer.parseInt(parentLevelStr);
        } catch (Exception e) {
            parentLevel = 1;
        }
        
        // 현재 노드의 LEVEL_NO를 부모 + 1로 설정
        node.put("LEVEL_NO", String.valueOf(parentLevel + 1));
        
        // 자식 노드들도 재귀적으로 조정
        JSONArray children = (JSONArray) node.get("children");
        if (children != null && !children.isEmpty()) {
            for (Object childObj : children) {
                if (childObj instanceof JSONObject) {
                    JSONObject child = (JSONObject) childObj;
                    adjustChildLevelNo(child, node);
                }
            }
        }
    }

    /* ===============================
       깊은 복사된 노드의 모든 id 업데이트
       =============================== */
    @SuppressWarnings("unchecked")
    private void updateClonedNodeIds(JSONObject node, int cloneIndex) {
        // 자신의 id 업데이트 (이미 parent에서 했으면 스킵)
        if (node.get("id") != null) {
            String currentId = (String) node.get("id");
            if (!currentId.endsWith("_" + cloneIndex)) {
                node.put("id", currentId + "_" + cloneIndex);
            }
        }
        
        // 자식 노드들의 id 재귀적으로 업데이트
        JSONArray children = (JSONArray) node.get("children");
        if (children != null) {
            for (Object childObj : children) {
                if (childObj instanceof JSONObject) {
                    JSONObject child = (JSONObject) childObj;
                    String childId = (String) child.get("id");
                    if (childId != null && !childId.endsWith("_" + cloneIndex)) {
                        child.put("id", childId + "_" + cloneIndex);
                    }
                    updateClonedNodeIds(child, cloneIndex);
                }
            }
        }
    }

    /* ===============================
       깊은 복사 (노드 트리용)
       =============================== */
    @SuppressWarnings("unchecked")
    private JSONObject deepCloneNode(JSONObject original) {
        JSONObject cloned = new JSONObject();
        
        for (Object keyObj : original.keySet()) {
            String key = (String) keyObj;
            Object value = original.get(key);
            
            if (value == null) {
                cloned.put(key, null);
            } else if (value instanceof JSONObject) {
                cloned.put(key, deepCloneNode((JSONObject) value));
            } else if (value instanceof JSONArray) {
                JSONArray originalArray = (JSONArray) value;
                JSONArray clonedArray = new JSONArray();
                for (Object item : originalArray) {
                    if (item instanceof JSONObject) {
                        clonedArray.add(deepCloneNode((JSONObject) item));
                    } else {
                        clonedArray.add(item);
                    }
                }
                cloned.put(key, clonedArray);
            } else {
                cloned.put(key, value);
            }
        }
        
        return cloned;
    }
}