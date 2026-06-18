<%@ page language="java" contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<% request.setCharacterEncoding("utf-8"); %>
<%@ page import="java.util.*" %>
<%@ page import="java.text.*" %>
<%@ page import="org.json.simple.*" %>
<%@ page import="org.json.simple.parser.JSONParser" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page import="com.report.model.MA.WMA300.*" %>
<jsp:useBean id="dao" class="com.report.service.MA.WMA300.WMA369_service" />

	<!DOCTYPE html>
	<html lang="ko">

	<head>
		<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<title>거래명세서</title>

		<style>
			@page {
				size: A4;
				margin: 0;
			}

			body {
				margin: 0;
				padding: 0;
				font-family: "Malgun Gothic", Arial, sans-serif;
				background: #525659;
				/* 다크한 배경으로 프리미엄 느낌 */
			}

			/* ===== 상단 버튼 영역 (고정형) ===== */
			.toolbar {
				position: sticky;
				top: 0;
				z-index: 1000;
				width: 100%;
				background: #323639;
				padding: 10px 20px;
				box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
				display: flex;
				justify-content: center;
				box-sizing: border-box;
			}

			.toolbar-inner {
			    width: 210mm;
			    max-width: 100%;
			    margin: 0 auto; /* ⭐ 추가하면 완벽 */
			    display: flex;
			    justify-content: flex-end;
			    gap: 10px;
			}

			.toolbar button {
				padding: 8px 20px;
				font-size: 14px;
				font-weight: bold;
				cursor: pointer;
				border: none;
				border-radius: 4px;
				transition: all 0.2s;
			}

			.btn-print {
				background: #1a73e8;
				color: white;
			}

			.btn-print:hover {
				background: #1557b0;
			}

			.btn-cancel {
				background: #f1f3f4;
				color: #3c4043;
			}

			.btn-cancel:hover {
				background: #e8eaed;
			}

			/* ===== A4 미리보기 프레임 ===== */
			.preview-wrapper {
			    display: flex;
			    flex-direction: column;
			    align-items: center;
			    padding: 40px 0;
			    overflow-x: auto;
			}

			/* A4 실제 크기 */
			.page {
			    width: 210mm;
			    height: 297mm;
			    margin: 0 auto 30px auto; /* ⭐ 가운데 정렬 핵심 */
			    padding: 15mm;
			    box-sizing: border-box;
			    position: relative;
			    background: white;
			    box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
			    page-break-after: always;
			    overflow: hidden;
			}

			/* 헤더 */
			.header {
				display: flex;
				justify-content: space-between;
				align-items: flex-start;
				margin-bottom: 10px;
			}

			.report-title {
				font-size: 28px;
				font-weight: bold;
				letter-spacing: 5px;
				margin-bottom: 10px;
				text-decoration: underline;
			}

			/* 거래처 및 기간 정보 한 줄 표시 */
			.info-line {
				display: flex;
				justify-content: space-between;
				align-items: flex-end;
				/* border-bottom: 2px solid #000; */
				padding-bottom: 5px;
				margin-bottom: 15px;
			}

			.company {
				font-size: 20px;
				font-weight: bold;
			}

			.period {
				font-size: 14px;
			}

			.sign-box {
				border-collapse: collapse;
			}

			.sign-box td {
				border: 1px solid #000;
				width: 60px;
				text-align: center;
				font-size: 11px;
			}

			/* 테이블 */
			table.data-table {
				width: 100%;
				border-collapse: collapse;
				font-size: 11px;
				border: 2px solid #000;
			}

			.data-table th,
			.data-table td {
				border: 1px solid #000;
				padding: 3px 4px;      /* ← 같이 줄여야 효과 있음 */
				height: 32px;          
				line-height: 1.2;
				
			}

			.data-table th {
				background: #eeeeee;
				text-align: center;
				font-weight: bold;
			}

			.right {
				text-align: right;
				padding-right: 5px !important;
			}

			.center {
				text-align: center;
			}

			.total-row td {
				font-weight: bold;
				background: #fafafa;
			}

			/* 페이지 번호 */
			.footer {
				position: absolute;
				bottom: 10mm;
				left: 0;
				right: 0;
				text-align: center;
				font-size: 12px;
				color: #666;
			}

			/* 인쇄 시 숨김 */
			@media print {
				body {
					background: white !important;
				}

				.no-print,
				.toolbar {
					display: none !important;
				}

				.preview-wrapper {
					padding: 0 !important;
					display: block !important;
				}

				.page {
					margin: 0 !important;
					box-shadow: none !important;
					width: 210mm !important;
					height: 297mm !important;
				}
			}
		</style>
	</head>
	
	<%
		request.setCharacterEncoding("UTF-8");
		ServletContext sc=this.getServletContext(); 
		
		String FACTORY_CODE = request.getParameter("FACTORY_CODE");
		String ACCOUNT_DATE_FR = request.getParameter("ACCOUNT_DATE_FR");	
		String ACCOUNT_DATE_TO = request.getParameter("ACCOUNT_DATE_TO");
		String INPUT_DATE_FR = request.getParameter("INPUT_DATE_FR");
		String INPUT_DATE_TO = request.getParameter("INPUT_DATE_TO");
		String CUSTOMER_CODE = request.getParameter("CUSTOMER_CODE");
		String PLANT_CODE = request.getParameter("PLANT_CODE");
		String WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE");
		String INPUT_GBN = request.getParameter("INPUT_GBN");
		
		ArrayList<WMA369_MODEL> data = dao.SP_WMA369_PRT(FACTORY_CODE, ACCOUNT_DATE_FR, ACCOUNT_DATE_TO, INPUT_DATE_FR, INPUT_DATE_TO, CUSTOMER_CODE, PLANT_CODE, WAREHOUSE_CODE, INPUT_GBN, sc); 
		/* ArrayList<WMA369_MODEL> data = new ArrayList<>() ; */
		System.out.println("--");
		System.out.println(FACTORY_CODE);
		/* System.out.println(data); */
		/* System.out.println(data1); */
		System.out.println("----");
	%>
	
	<body>

		<!-- ✅ 버튼 영역 -->
		<div class="toolbar no-print">
			<div class="toolbar-inner">
				<button class="btn-print" onclick="doPrint()">인쇄하기</button>
				<button class="btn-cancel" onclick="doCancel()">창 닫기</button>
			</div>
		</div>

		<div class="preview-wrapper">
			<div id="printArea"></div>
		</div>

		<script>
			// 파라미터 받기
			var paramFrDate = '<%= request.getParameter("ACCOUNT_DATE_FR") != null ? request.getParameter("ACCOUNT_DATE_FR") : "" %>';
			var paramToDate = '<%= request.getParameter("ACCOUNT_DATE_TO") != null ? request.getParameter("ACCOUNT_DATE_TO") : "" %>';

			// ===== 버튼 기능 =====
			function doPrint() {
				window.print();
			}

			function doCancel() {
				if (window.opener) {
					window.close();
				} else {
					history.back();
				}
			}
			
			function formatDate(str) {

			    if (!str) return '';

			    str = String(str);   //  강제 문자열 변환

			    if (str.length !== 8) return str;

			    return str.substring(0,4) + '/'
			         + str.substring(4,6) + '/'
			         + str.substring(6,8);
			}
			
			// ===== 샘플 데이터 (실제 데이터 연동 시 이 부분을 수정하세요) =====
			var data = [
			<%
			    for (int i = 0; i < data.size(); i++) {
			    	WMA369_MODEL  rec = data.get(i);
			%>
			    {
			    	custCode: "<%= rec.getCUSTOMER_CODE()%>",
			    	custName: "<%= rec.getCUSTOMER_NAME()%>",
			        orderNo: "<%= rec.getORDER_NO() %>",
			        code: "<%= rec.getMATERIAL_CODE() %>",
			        name: "<%= rec.getMATERIAL_NAME() %>",
			        spec: "<%= rec.getMATERIAL_SPEC() %>",
			        qty: <%= rec.getSETTLE_UNIT_QTY() %>,
			        price: <%= rec.getINPUT_UPRICE() %>,
			        inputDate: <%= rec.getINPUT_DATE() %>,
			    }
			    <%= (i < data.size() - 1) ? "," : "" %>
			<%
			    }
			%>
			];
			// ============================================================
			var ROWS_PER_PAGE = 20; // A4 한 페이지에 적절한 행 수 조절

			function numberFormat(x) {
				return x.toLocaleString();
			}
			
			function createPages() {

			    var container = document.getElementById('printArea');
			    container.innerHTML = '';

			    if (data.length === 0) {
			        container.innerHTML = '<div class="page">데이터가 없습니다.</div>';
			        return;
			    }

			    var totalSum = 0;

			    // ===============================
			    // 1️⃣ 고객 기준 + 페이지 분리
			    // ===============================
			    var pages = [];
			    var currentPage = [];
			    var currentCust = data[0].custCode;
			    var currentCustName = data[0].custName;   //고객사명
			    var isFirstPageOfCustomer = true;
			    var currentCustomerTotal = 0;

			    for (var i = 0; i < data.length; i++) {

			        var row = data[i];

			        // 고객 변경 시 강제 새 페이지
			        if (row.custCode !== currentCust) {

			            pages.push({
			                data: currentPage,
			                custCode: currentCust,
			                custName: currentCustName,
			                firstPage: isFirstPageOfCustomer,
			                lastPage: true,
			                customerTotal: currentCustomerTotal
			            });

			            currentPage = [];
			            currentCust = row.custCode;
			            currentCustName = row.custName;
			            isFirstPageOfCustomer = true;
			            currentCustomerTotal = 0;
			        }

			        currentPage.push(row);
			        //합계누적
			        currentCustomerTotal += (row.qty * row.price);
			        
			        
			        // 한 페이지 최대 행수 도달 시
			        if (currentPage.length === ROWS_PER_PAGE) {

			            pages.push({
			                data: currentPage,
			                custCode: currentCust,
			                custName: currentCustName,
			                firstPage: isFirstPageOfCustomer,
			                lastPage: false,
			                customerTotal: 0
			            });
			            currentPage = [];
			            isFirstPageOfCustomer = false;
			        }
			    }
				
			    //합계초기화
			    /* currentCustomerTotal = 0; */
				
			    if (currentPage.length > 0) {
			        pages.push({
			            data: currentPage,
			            custCode: currentCust,
			            custName: currentCustName,
			            firstPage: isFirstPageOfCustomer,
			            lastPage: true,
			            customerTotal: currentCustomerTotal
			        });
			    }

			    var totalPage = pages.length;
			    // ===============================
			    // 2️. 출력
			    // ===============================
			    for (var p = 0; p < totalPage; p++) {

			        var pageObj = pages[p];
			        var pageData = pageObj.data;

			        var html = '';
			        html += '<div class="page">';
			        html += '<div class="header">';


			        // ⭐ 고객의 첫 페이지일 때만 결재란 출력
			        if (pageObj.firstPage) {
				        html += '<div class="report-title"></div>';
			            html += '<table class="sign-box">';
			            html += '<tr><td>담당</td><td>검토</td><td>승인</td></tr>';
			            html += '<tr><td height="50"></td><td></td><td></td></tr>';
			            html += '</table>';
			        }

			        html += '</div>';

			        html += '<div class="info-line">';
			        html += '<div class="company">' + pageObj.custName + '</div>';
			        html += '<div class="period">매입기간 ' + formatDate(paramFrDate) + ' ~ ' + formatDate(paramToDate) + '</div>';
			        html += '</div>';

			        html += '<table class="data-table">';
			        html += '<thead><tr>';
			        /* html += '<th style="width:25px;">순번</th>'; */
			        html += '<th style="width:45px;">고객코드</th>';
			        html += '<th style="width:70px;">발주번호</th>';
			        html += '<th style="width:45px;">품목코드</th>';
			        html += '<th>품목명1</th>';
			        html += '<th style="width:100px;">규격</th>';
			        html += '<th style="width:45px;">수량</th>';
			        html += '<th>단가</th>';
			        html += '<th>금액</th>';
			        html += '<th>입고일1</th>';
			        html += '</tr></thead><tbody>';

			        for (var i = 0; i < pageData.length; i++) {

			            var r = pageData[i];
			            var amount = r.qty * r.price;
			            totalSum += amount;

			            html += '<tr>';
			            /* html += '<td class="center">' + (i + 1) + '</td>'; */
			            html += '<td class="center">' + r.custName + '</td>';
			            html += '<td class="center">' + r.orderNo + '</td>';
			            html += '<td class="center">' + r.code + '</td>';
			            html += '<td>' + r.name + '</td>';
			            html += '<td>' + r.spec + '</td>';
			            html += '<td class="right">' + numberFormat(r.qty) + '</td>';
			            html += '<td class="right">' + numberFormat(r.price) + '</td>';
			            html += '<td class="right">' + numberFormat(amount) + '</td>';
			            html += '<td class="center">' + formatDate(r.inputDate) + '</td>';
			            html += '</tr>';
			        }

			        var emptyRows = ROWS_PER_PAGE - pageData.length;
			        
			        for (var j = 0; j < emptyRows; j++) {
			            html += '<tr>';
			            for (var k = 0; k < 9; k++) html += '<td>&nbsp;</td>';
			            html += '</tr>';
			        }
			        
				     // ⭐ 거래처 마지막 페이지일 때만 합계 출력
			        if (pageObj.lastPage) {

			            html += '<tr class="total-row">';
			            html += '<td colspan="6" class="center">거래처 합계</td>';
			            html += '<td colspan="3" class="right">'
			                    + numberFormat(pageObj.customerTotal)
			                    + ' 원</td>';
			            html += '</tr>';
			        }

			        html += '</tbody></table>';
			        html += '<div class="footer">' + (p + 1) + ' / ' + totalPage + '</div>';
			        html += '</div>';
			        

			        container.insertAdjacentHTML('beforeend', html);
			        

			    }
			}		
			window.onload = createPages;
		</script>

	</body>

	</html>