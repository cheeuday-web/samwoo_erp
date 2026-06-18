<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*" %> 
<%@ page import="com.report.model.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="dao" class="com.report.service.DAO" />
<%
	ServletContext sc = this.getServletContext();

	String EA_EXE_ID = "";
	String EA_BUS_NO = "";
	String EMPLOYEE_NO = "";
	
	EA_EXE_ID = request.getParameter("EA_EXE_ID");
	EA_BUS_NO = request.getParameter("EA_BUS_NO");
	EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
	
	// 근태 리스트 가져오기
	ArrayList<MODEL> arr_List3 = null;	
	arr_List3 = dao.SP_WEB_FrmEA131_05_LIST(request, sc);
	
	// 신청자별로 먼저 그룹화, 그 안에서 근태구분별로 그룹화
	Map<String, Map<String, List<MODEL>>> attendanceByEmployeeAndType = new LinkedHashMap<String, Map<String, List<MODEL>>>();
	Map<String, String> employeeNoMap = new LinkedHashMap<String, String>();
	
	if(arr_List3 != null) {
		for(MODEL item : arr_List3) {
			String employeeName = item.getParam1();
			String employeeNo = item.getParam8();
			String type = item.getParam3();
			
			if(!employeeNoMap.containsKey(employeeName)) {
				employeeNoMap.put(employeeName, employeeNo);
			}
			
			if(!attendanceByEmployeeAndType.containsKey(employeeName)) {
				attendanceByEmployeeAndType.put(employeeName, new LinkedHashMap<String, List<MODEL>>());
			}
			
			Map<String, List<MODEL>> typeMap = attendanceByEmployeeAndType.get(employeeName);
			if(!typeMap.containsKey(type)) {
				typeMap.put(type, new ArrayList<MODEL>());
			}
			
			typeMap.get(type).add(item);
		}
	}
%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="shortcut icon" type="image/x-icon" href="../resources/img/icon.ico" />
<title>근태 신청서</title>
<link rel="stylesheet" href="../resources/css/report.css" />
<style type="text/css">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Malgun Gothic', '맑은 고딕', Arial, sans-serif;
    background-color: #f5f5f5;
    padding: 20px;
    font-size: 13px;
}

.page-container {
    max-width: 800px;
    margin: 0 auto;
    background-color: white;
    padding: 30px 40px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

.page-break {
    page-break-after: always;
    margin-bottom: 40px;
    padding-bottom: 40px;
    border-bottom: 2px dashed #ccc;
}

.page-break:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
}

.title-approval-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 30px 0;
}

.title {
    font-size: 28px;
    font-weight: bold;
    letter-spacing: 10px;
    text-align: center;
    flex: 1;
}

.approval-box {
    margin-left: 20px;
}

.approval-table {
    border: 2px solid #000;
    border-collapse: collapse;
}

.approval-table th,
.approval-table td {
    border: 1px solid #000;
    text-align: center;
    font-size: 11px;
    padding: 4px;
}

.approval-table th.approval-label {
    background-color: #f0f0f0;
    font-weight: bold;
    width: 35px;
    writing-mode: vertical-rl;
    text-orientation: upright;
    letter-spacing: 3px;
    padding: 8px 5px;
}

.approval-table .position-row td {
    width: 60px;
    height: 20px;
    font-size: 11px;
}

.approval-table .sign-row td {
    height: 60px;
    vertical-align: middle;
}

.approval-table .name-row td,
.approval-table .date-row td {
    height: 22px;
    font-size: 11px;
}

.approval-table img {
    max-width: 50px;
    max-height: 50px;
}

.info-table {
    width: 100%;
    border: 2px solid #000;
    border-collapse: collapse;
    margin-bottom: 15px;
}

.info-table th,
.info-table td {
    border: 1px solid #000;
    padding: 8px 12px;
    font-size: 13px;
}

.info-table th {
    background-color: #f5f5f5;
    font-weight: bold;
    text-align: center;
    width: 120px;
}

.info-table td {
    text-align: left;
}

.period-table {
    width: 100%;
    border: 2px solid #000;
    border-collapse: collapse;
    margin-bottom: 15px;
}

.period-table th,
.period-table td {
    border: 1px solid #000;
    padding: 8px;
    font-size: 13px;
}

.period-table th {
    background-color: #f5f5f5;
    font-weight: bold;
    text-align: center;
    width: 120px;
}

.period-table td {
    text-align: center;
}

.category-table {
    width: 100%;
    border: 2px solid #000;
    border-collapse: collapse;
    margin-bottom: 15px;
}

.category-table th,
.category-table td {
    border: 1px solid #000;
    padding: 8px;
    font-size: 13px;
}

.category-table th {
    background-color: #f5f5f5;
    font-weight: bold;
    text-align: center;
    width: 120px;
}

.category-table .sub-header {
    background-color: #f5f5f5;
    font-weight: bold;
    text-align: center;
    width: 80px;
}

.category-table td {
    text-align: center;
}

.category-table .radio-cell {
    font-size: 16px;
}

.reason-table {
    width: 100%;
    border: 2px solid #000;
    border-collapse: collapse;
    margin-bottom: 15px;
}

.reason-table th,
.reason-table td {
    border: 1px solid #000;
    padding: 12px;
    font-size: 13px;
}

.reason-table th {
    background-color: #f5f5f5;
    font-weight: bold;
    width: 80px;
    vertical-align: top;
}

.reason-table td {
    height: 200px;
    vertical-align: top;
}

.reason-table .note-cell {
    height: 100px;
}

.bottom-text {
    text-align: center;
    margin: 30px 0;
    font-size: 14px;
}

.footer { 
    	font-size: 12px;
    position: fixed;
    width: 100%; /* 50%에서 100%로 변경 */
    bottom: 0px;
    text-align: center;
        display: none;
    left: 0;
    right: 0;
    margin: 0 auto;
}

@media print {
    body {
        background-color: white;
        padding: 0;
    }
    
    .page-container {
        box-shadow: none;
        padding: 20px;
    }
    
    .btn {
        display: none;
    }
    
    .no-print {
        display: none;
    }
    
    .page-break {
        page-break-after: always;
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    
    .page-break:last-child {
        page-break-after: auto;
    }
	
    .footer { 
    	font-size: 12px;
        position: fixed;
        width: 100%; /* 50%에서 100%로 변경 */
        text-align: center;
        bottom: 0px;
        display: block;
        left: 0; /* 왼쪽 기준을 0으로 설정 */
        right: 0; /* 오른쪽 기준을 0으로 설정 */
        margin: 0 auto; /* 수평 가운데 정렬 */
    }
}
</style>

<script type="text/javascript">
function printDiv() {
    window.print();
}
</script>
</head>

<body>
<div class="page-container">
    <div class="btn no-print">
        <button onclick="printDiv()">인쇄</button>
        <button onclick="javascript:self.close()">닫기</button>
    </div>

    <div id="printableArea">
        <%
            ArrayList<MODEL> arr_param = null;	
            arr_param = dao.REPORT_01_LIST_EXE(request, sc, "1");
            
            int totalPages = 0;
            for(Map.Entry<String, Map<String, List<MODEL>>> empEntry : attendanceByEmployeeAndType.entrySet()) {
                totalPages += empEntry.getValue().size();
            }
            
            int currentPage = 0;
            
            for(Map.Entry<String, Map<String, List<MODEL>>> empEntry : attendanceByEmployeeAndType.entrySet()) {
                String employeeName = empEntry.getKey();
                String employeeNo = employeeNoMap.get(employeeName);
                Map<String, List<MODEL>> typeMap = empEntry.getValue();
                
                ArrayList<MODEL> employeeInfo = null;
                MODEL empModel = null;
                
                try {
                    employeeInfo = dao.SP_WEB_FrmEA131_00_LIST(request, sc);
                    if(employeeInfo != null && employeeInfo.size() > 0) {
                        empModel = employeeInfo.get(0);
                    }
                } catch(Exception e) {
                    List<MODEL> firstTypeList = typeMap.values().iterator().next();
                    if(firstTypeList != null && firstTypeList.size() > 0) {
                        empModel = firstTypeList.get(0);
                    }
                }
                
                for(Map.Entry<String, List<MODEL>> typeEntry : typeMap.entrySet()) {
                    String attendanceType = typeEntry.getKey();
                    List<MODEL> typeList = typeEntry.getValue();
                    currentPage++;
                    
                    // 일 단위로만 표시할 근태 타입인지 확인 (연차, 월차, 휴가)
                    boolean isDayOnlyType = attendanceType.contains("연차") || attendanceType.contains("월차") || attendanceType.contains("휴가");
                    
                    if(empModel == null && typeList != null && typeList.size() > 0) {
                        empModel = typeList.get(0);
                    }
        %>
        
        <div class="<%= (currentPage < totalPages) ? "page-break" : "" %>">
            <div class="title-approval-section">
                <div class="title">근태신청서</div>
                <div class="approval-box">
                    <table class="approval-table">
                        <tr>
                            <th rowspan="4" class="approval-label">결재</th>
                            <%
                                for(int i = 0; i < arr_param.size(); i++){
                                    try{
                                        MODEL MODEL_param = arr_param.get(i);
                            %>
                                        <td><%=MODEL_param.getParam1() %></td>
                            <%  
                                    }catch(Exception e){
                            %>
                                        <td>&nbsp;</td>
                            <% 
                                    }			            		      		
                                }        	
                            %>
                        </tr>
                        <tr class="sign-row">
                            <%
                                for(int i = 0; i < arr_param.size(); i++){
                                    try{
                                        MODEL MODEL_param = arr_param.get(i);
                                        if (MODEL_param.getParam2().equals("")) {
                            %>
                                            <td></td>
                            <%
                                        } else {
                                            if (MODEL_param.getParam6().equals("1") || MODEL_param.getParam2() == "1") {
                            %>
                                                <td><img src="data:image/png;base64,<%=MODEL_param.getParam5() %>"/></td>
                            <%
                                            } else {
                            %>
                                                <td><img src='<%=MODEL_param.getParam2() %>'></td>
                            <%
                                            }
                                        }
                                    }catch(Exception e){
                            %>
                                        <td></td>
                            <% 
                                    }
                                }
                            %>
                        </tr>
                        <tr class="name-row">
                            <%
                                for(int i = 0; i < arr_param.size(); i++){
                                    try{
                                        MODEL MODEL_param = arr_param.get(i);
                            %>
                                        <td><%=MODEL_param.getParam3() %></td>
                            <%
                                    }catch(Exception e){
                            %>
                                        <td>&nbsp;</td>
                            <% 
                                    }				            		      		
                                }       	
                            %>
                        </tr>
                        <tr class="date-row">
                            <%
                                for(int i = 0; i < arr_param.size(); i++){
                                    try{
                                        MODEL MODEL_param = arr_param.get(i);
                            %>
                                        <td><%=MODEL_param.getParam4() %></td>
                            <%  
                                    }catch(Exception e){
                            %>
                                        <td>&nbsp;</td>
                            <% 
                                    }			            		      		
                                }        	
                            %>
                        </tr>
                    </table>
                </div>
            </div>

            <table class="info-table">
			    <%
			        MODEL infoModel = typeList.get(0);
			    %>
			    <tr>
			        <th rowspan="5" style="width: 60px;">신<br>청<br>자</th>
			        <th>문서번호</th>
			        <td colspan="3"><%=EA_EXE_ID %></td>
			    </tr>
			    <tr>
			        <th>성 명</th>
			        <td colspan="3"><%=infoModel.getParam1()%></td>
			    </tr>
			    <tr>
			        <th>부 서</th>
			        <td colspan="3"><%=infoModel.getParam9() != null ? infoModel.getParam9() : "" %></td>
			    </tr>
			    <tr>
			        <th>직 급</th>
			        <td colspan="3"><%=infoModel.getParam10() != null ? infoModel.getParam10() : "" %></td>
			    </tr>
			    <tr>
			        <th>비상연락처</th>
			        <td colspan="3"><%=infoModel.getParam11() != null ? infoModel.getParam11() : "" %></td>
			    </tr>
			</table>

            <table class="period-table">
                <tr>
                    <th>근태기간</th>
                    <td colspan="3">
                        <%
                            if(typeList != null && typeList.size() > 0) {
                                List<String> dateRanges = new ArrayList<String>();
                                
                                if(isDayOnlyType) {
                                    // 연차/월차/휴가: 날짜 연속성 확인, 일 단위만 표시
                                    java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("yyyyMMdd");
                                    List<java.util.Date> dates = new ArrayList<java.util.Date>();
                                    
                                    for(MODEL item : typeList) {
                                        String date = item.getParam2();
                                        if(date != null && date.length() >= 8) {
                                            try {
                                                dates.add(sdf.parse(date));
                                            } catch(Exception e) {}
                                        }
                                    }
                                    
                                    Collections.sort(dates);
                                    
                                    int i = 0;
                                    while(i < dates.size()) {
                                        java.util.Date startDate = dates.get(i);
                                        java.util.Date endDate = startDate;
                                        int count = 1;
                                        
                                        while(i + 1 < dates.size()) {
                                            long diff = dates.get(i + 1).getTime() - dates.get(i).getTime();
                                            long dayDiff = diff / (1000 * 60 * 60 * 24);
                                            
                                            if(dayDiff == 1) {
                                                endDate = dates.get(i + 1);
                                                count++;
                                                i++;
                                            } else {
                                                break;
                                            }
                                        }
                                        
                                        String startDateStr = sdf.format(startDate);
                                        String endDateStr = sdf.format(endDate);
                                        
                                        String startFormatted = startDateStr.substring(0,4) + ". " + startDateStr.substring(4,6) + ". " + startDateStr.substring(6,8);
                                        
                                        if(count == 1) {
                                            dateRanges.add(startFormatted + " (1일)");
                                        } else {
                                            String endFormatted = endDateStr.substring(0,4) + ". " + endDateStr.substring(4,6) + ". " + endDateStr.substring(6,8);
                                            dateRanges.add(startFormatted + " ~ " + endFormatted + " (" + count + "일)");
                                        }
                                        
                                        i++;
                                    }
                                } else {
                                    // 반차/조퇴/기타(연장, 특근 등): 날짜 + 시간 + 소요시간
                                    for(MODEL item : typeList) {
                                        String date = item.getParam2();
                                        String startTime = item.getParam4();
                                        String endTime = item.getParam5();
                                        
                                        if(date != null && date.length() >= 8) {
                                            String dateFormatted = date.substring(0,4) + ". " + date.substring(4,6) + ". " + date.substring(6,8);
                                            
                                            if(startTime != null && startTime.length() >= 4 && endTime != null && endTime.length() >= 4) {
                                                String startTimeFormatted = startTime.substring(0,2) + ":" + startTime.substring(2,4);
                                                String endTimeFormatted = endTime.substring(0,2) + ":" + endTime.substring(2,4);
                                                
                                                // 소요 시간 계산
                                                try {
                                                    int startHour = Integer.parseInt(startTime.substring(0,2));
                                                    int startMin = Integer.parseInt(startTime.substring(2,4));
                                                    int endHour = Integer.parseInt(endTime.substring(0,2));
                                                    int endMin = Integer.parseInt(endTime.substring(2,4));
                                                    
                                                    int totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
                                                    
                                                    if(totalMinutes < 0) {
                                                        totalMinutes += 24 * 60;
                                                    }
                                                    
                                                    int hours = totalMinutes / 60;
                                                    int minutes = totalMinutes % 60;
                                                    
                                                    String durationStr = "";
                                                    if(attendanceType.contains("반차")) {
                                                        durationStr = " (0.5일)";
                                                    } else {
                                                        // 조퇴, 기타(연장, 특근 등)
                                                        if(minutes > 0) {
                                                            durationStr = " (" + hours + "시간 " + minutes + "분)";
                                                        } else {
                                                            durationStr = " (" + hours + "시간)";
                                                        }
                                                    }
                                                    
                                                    dateRanges.add(dateFormatted + " " + startTimeFormatted + " ~ " + endTimeFormatted + durationStr);
                                                } catch(Exception e) {
                                                    dateRanges.add(dateFormatted + " " + startTimeFormatted + " ~ " + endTimeFormatted);
                                                }
                                            }
                                        }
                                    }
                                }
                                
                                for(int idx = 0; idx < dateRanges.size(); idx++) {
                                    out.print(dateRanges.get(idx));
                                    if(idx < dateRanges.size() - 1) {
                                        out.print(", ");
                                    }
                                }
                            }
                        %>
                    </td>
                </tr>
            </table>

            <table class="category-table">
                <tr>
                    <th rowspan="2">구분</th>
                    <td class="sub-header">연/월차</td>
                    <td class="sub-header">반차</td>
                    <td class="sub-header">휴가</td>
                    <td class="sub-header">조퇴</td>
                    <td class="sub-header">기타</td>
                </tr>
                <tr>
                    <td class="radio-cell"><%= attendanceType.contains("연차") || attendanceType.contains("월차") ? "○" : "" %></td>
                    <td class="radio-cell"><%= attendanceType.contains("반차") ? "○" : "" %></td>
                    <td class="radio-cell"><%= attendanceType.contains("휴가") ? "○" : "" %></td>
                    <td class="radio-cell"><%= attendanceType.contains("조퇴") ? "○" : "" %></td>
                    <td class="radio-cell"><%= !attendanceType.contains("연차") && !attendanceType.contains("월차") && !attendanceType.contains("반차") && !attendanceType.contains("휴가") && !attendanceType.contains("조퇴") ? "○" : "" %></td>
                </tr>
            </table>

            <table class="reason-table">
                <tr>
                    <th>사유</th>
                    <td>
                        <%
                            if(typeList != null && typeList.size() > 0) {
                                MODEL MODEL_param = typeList.get(0);
                        %>
                                <%=MODEL_param.getParam7()%>
                        <%
                            }
                        %>
                    </td>
                </tr>
            </table>

            <table class="reason-table">
                <tr>
                    <th>비고</th>
                    <td class="note-cell"></td>
                </tr>
            </table>

            <div class="bottom-text">
                위와 같이 근태신청서를 제출합니다.
            </div>

            <div class="footer">

            </div>
        </div>
        
        <%
                }
            }
        %>
    </div>
        <div class="footer">삼우전자정밀(주)</div>
</div>
</body>
</html>