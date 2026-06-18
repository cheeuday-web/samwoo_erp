<%@page import="com.sun.tools.javac.code.Attribute.Array"%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix = "fmt" uri = "http://java.sun.com/jsp/jstl/fmt" %> 
<jsp:useBean id="RmaRcptService" class="com.report.service.AS.RmaRcptService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>RMA 접수증</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>

<style type="text/css">
@import url(https://fonts.googleapis.com/earlyaccess/notosanskr.css);

body {
	width: 100%;
	height: 100%;
	margin: 0;
	padding: 0;
	font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
}

* {
	box-sizing: border-box;
	-moz-box-sizing: border-box;
	margin: 0;
	padding: 0;
}

ul li {
	list-style: none;
}

.clear {
	clear: both;
}

.page {
	width: 21cm;
	min-height: 29.7cm;
	padding: 1cm;
	margin: 1cm auto;
	border-radius: 5px;
	box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

@page {
	size: A4;
	margin: 0;
}

.tit {
	margin-bottom: 0mm;
	margin-top: 3mm;
}

.tit h1 {
	text-align: center;
	font-size: 20px;
	height: 15px;
	letter-spacing: 5px;
	width: 100%;
	margin-bottom: 20px;
	position: relative;
	clear: both;
}

.check_txt ul li {
	float: left;
	font-size: 11px;
	width: 100%;
	text-align: center;
	margin-bottom: 10px;
	color: red;
	font-weight: 400
}

.base_table table, .base_table02 table, .base_table03 table,
	.base_table04 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 15px;
}

.base_table th, .base_table02 th, .base_table03 th, .base_table04 th {
	border: 1px solid #ccc;
	background: #f4f3ee;
	padding: 5px;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 400;
	color: #000;
}

.base_table td, .base_table02 td, .base_table03 td, .base_table04 td {
	border: 1px solid #ccc;
	padding: 5px;
	font-size: 11px;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}

.base_table td font {
	margin-right: 15px;
}

.base_table04 th {
	height: 28px !important;
}

.base_table th {
	text-align: right;
}

.base_table02 td, .base_table03 td {
	text-align: center;
}

.base_table th:nth-child(1) {
	width: 130px;
}

.base_table td:nth-child(2) {
	width: 250px;
}

.base_table th:nth-child(3) {
	width: 140px;
}

.base_table td:nth-child(4) {
	width: 250px;
}

.base_table02 th:nth-child(1) {
	width: 150px;
}

.base_table02 th:nth-child(2) {
	width: 400px;
}

.base_table02 th:nth-child(3) {
	width: 400px;
}

.base_table03 th:nth-child(1) {
	width: 170px;
}

.base_table03 th:nth-child(2) {
	width: 200px;
}

.base_table03 th:nth-child(3) {
	width: 200px;
}

.base_table03 th:nth-child(4) {
	width: 150px;
}

.base_table03 th:nth-child(5) {
	width: 250px;
}

.base_table04 th:nth-child(1) {
	width: 160px;
}

.base_table04 td:nth-child(2) {
	width: 300px;
}

.base_table04 th:nth-child(3) {
	width: 160px;
}

.base_table04 td:nth-child(4) {
	width: 300px;
}

.input_v_c input {
	vertical-align: -2px;
}

.mg_1p {
	margin-bottom: 1mm;
}

.bg_g {
	background: #e3e3e3;
}

.foot04 {
	float: left;
	width: 100%;
	font-size: 12px;
	text-align: center;
	font-weight: 400;
}

.foot05 {
	float: left;
	width: 100%;
	font-size: 10px;
	text-align: right;
	margin-top: -15px;
}

.btn {
	margin: 0 0 10px 0;
}

.btn button {
	background: #333;
	border: 1px solid #000;
	color: #FFF;
	font-size: 15px;
	padding: 5px 10px;
}

.btn a:hover button {
	background: #999;
	border: 1px solid #666;
	color: #FFF;
	font-size: 15px;
	padding: 5px 10px;
}

h3 {
	display: block;
	width: 100px;
}

.tr {
	display: block;
	text-align: right;
}

.tl {
	display: block;
	text-align: left;
}

.tr_n {
	display: block;
	float: left;
	width: 50px;
	text-align: right;
}

.tl_n {
	display: block;
	float: left;
	text-align: left;
}

.tt01 {
	font-size: 12px;
	font-weight: 500;
}

@media print {
	.page {
		margin: 0;
		border: initial;
		border-radius: initial;
		width: initial;
		min-height: initial;
		box-shadow: initial;
		background: initial;
		page-break-after: always;
	}
}
</style>
</head>
<body>
	<%
	  	request.setCharacterEncoding("utf-8");
	
	  	RmaRcptModel mainModel = RmaRcptService.RmaRcptMainService(request);
	  	if (mainModel.getRmaNo() == null) {		
	%>
			<script>alert("테이터가 없습니다."); window.close();</script>
	<%
			return;
		}
	  	
	  	ArrayList<RmaRcptModel> subList1 = RmaRcptService.RmaRcptSubService1(request);
	  	ArrayList<RmaRcptModel> subList2 = RmaRcptService.RmaRcptSubService2(request);
	%>
	<div class="page">		
		<div class="btn no-print-page">
			<%
				if (request.getParameter("LANG_CD").equals("ko_KR")) {
			%>
				<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
				<a onclick="javascript:self.close()"><button>닫기</button></a>
			<%
				} else {
			%>
				<a onclick="printDiv('printableArea')"><button>Print</button></a> 
				<a onclick="javascript:self.close()"><button>Close</button></a>
			<%
				}
			%>
		</div>		
		<div class="tit">
			<h1>RMA접수증</h1>
		</div>
		<div class="base_table mg_1p clear">
			<table>
				<tr> 
					<th>RMA번호</th>
					<td colspan="4"><span class="tt01">
							<%=mainModel.getRmaNo() %> | <%=mainModel.getProdSn() %></span></td>
				</tr>
				<tr>
					<th>입고담당자</th>
					<td><%=mainModel.getRecpNm() %></td>
					<th>AS담당자</th>
					<td><%=mainModel.getAsEngiNm() %></td> 
				</tr>
				<tr>
					<th>접수구분</th>
					<td><%=mainModel.getRecvNm() %></td> 
					<th>고객정보</th>
					<td colspan="2"><%=mainModel.getCustNm() %></td>
				</tr>
				<tr>
					<th>고객명/아이디</th>
					<td><%=mainModel.getUsrNm() %></td>
					<th>기업명</th>
					<td colspan="2"><%=mainModel.getVdNm() %> <%=mainModel.getUsrNm() %></td>
				</tr>

				<tr>
					<th>택배요금</th>
					<td><%=mainModel.getTransPayNm() %></td> 
					<th>구매일/구매처</th>
					<td colspan="2"> / <%=mainModel.getVdNm() %></td>
				</tr>
				<tr>
					<th>보증구분</th>
					<td><%=mainModel.getWtNm() %></td>
					<th>처리약속일</th>
					<td></td>
					<%-- <fmt:parseDate value="<%=mainModel.getRsltAppDt() %>" var="rsltAppDate" pattern="yyyyMMdd"/>
					<td colspan="2"><fmt:formatDate  value="${rsltAppDate}" pattern="yyyy-MM-dd"/></td> --%>
				</tr>
				<tr>
					<th>고객제품종류</th>
					<td><%=mainModel.getProdNm() %></td>
					<th>시리얼번호</th>
					<td colspan="2"><%=mainModel.getProdSn() %></td>
				</tr>
				<tr>
					<th>받는이 전화번호</th>
					<td><%=mainModel.getDlvrPhoneNo() %></td>
					<th>받는이 휴대폰번호</th>
					<td colspan="2"><%=mainModel.getDlvrHpNo() %></td>
				</tr>
				<tr>
					<th style="height: 50px;">배송 주소지</th>
					<td colspan="4"><%=mainModel.getDlvrAddr() %></td>
				</tr>
				<tr>
					<th>입고일</th>
					<fmt:parseDate value="<%=mainModel.getRmaRcptDt() %>" var="rmaRcptDate" pattern="yyyyMMdd"/>
					<td colspan="4"><fmt:formatDate  value="${rmaRcptDate}" pattern="yyyy-MM-dd"/></td>
				</tr>
				<tr>
					<th>액서사리</th>
					<td colspan="4"><%=mainModel.getAccyNm() %></td>
				</tr>
				<tr>
					<th>입고특이사항</th>
					<td colspan="4"></td>
					<%-- <td colspan="4"><%=mainModel.getInRem() %></td> --%>
				</tr>
			</table>
		</div>

		<div class="base_table02 mg_1p clear">
			<table>
				<tr>
					<th>고장구분</th>
					<th>고장상세</th>
					<th>비고</th>
				</tr>
				<%
					for (int i=0; i<subList1.size(); i++) {
				%>
						<tr>
							<td><%=subList1.get(i).getMfNm() %></td>
							<td><%=subList1.get(i).getMfNm1() %></td>
							<td><%=subList1.get(i).getRem() %></td>
						</tr>
				<%
					}
				%>
			</table>
		</div>

		<%
			if (mainModel.getCostCd().equals("10")) {
		%>
			<div class="base_table03 mg_1p clear">
				<table>
					<tr>
						<th>고장구분</th>
						<th>고장부위</th>
						<th>처리내용</th>
						<th>사용자재</th>
						<th>부품비</th>
					</tr>
					<%
						for (int i=0; i<subList2.size(); i++) {
					%>
							<tr>
								<td><%=subList2.get(i).getDfNm() %></td>
								<td><span class="tl"><%=subList2.get(i).getDfNm1() %></span></td>
								<td><%=subList2.get(i).getRsltNm() %></td>
								<td><span class="tl"><%=subList2.get(i).getItemCd() %></span></td>
								<td><span class="tr"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#" value="<%=subList2.get(i).getItemAmt() %>" /></span></td>
							</tr>
					<%
						}
					%>
				</table>
			</div>
		<%
			}
		%>
		

		<div class="base_table mg_1p clear">
			<table>
				<tr>
					<th>처리내용</th>
					<td colspan="4"><%=mainModel.getHandleRem() %></td>
				</tr>
				<tr>
					<th>처리지연</th>
					<td></td>
					<%-- <td><%=mainModel.getDelayNm() %></td> --%>
					<th>처리지연특이사항</th>
					<td></td>
					<%-- <td><%=mainModel.getDelayRem() %></td> --%>
				</tr>
				<tr>
					<th>발송 및 비용구분</th>
					<td><%=mainModel.getSendNm() %></td>
					<th>송장번호/등록시간</th>
					<td colspan="2"><%=mainModel.getTrackingNo() %></td>
				</tr>
				<tr>
					<th>유상/무상</th>
					<td><%=mainModel.getCostNm() %></td>
					<th>결재수단</th>
					<td colspan="2"></td>
				</tr>

				<tr>
					<th>유상건 특이사항</th>
					<td colspan="3"></td>
					<%-- <td colspan="3"><%=mainModel.getCostRem() %></td> --%>
				</tr>
				<tr>
					<th>입금은행/입금자</th>
					<td><%=mainModel.getDmdBank() %> / <%=mainModel.getDmdUsr() %></td>
					<th>세금계산서</th>
					<td colspan="2"><%=mainModel.getTaxBillFlag() %></td>
				</tr>
				<tr>
					<th>입금금액/날짜</th>
					<fmt:parseDate value="<%=mainModel.getDmdDt() %>" var="dmdDate" pattern="yyyyMMdd"/>
					<td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#" value="<%=mainModel.getDmdAmt() %>" /> / <fmt:formatDate  value="${dmdDate}" pattern="yyyy-MM-dd"/></td>
					<th>입금특이사항</th>
					<td colspan="2"><%=mainModel.getDmdRem() %></td>
				</tr>
				<tr>
					<th>레벨수리비/상품비</th>
					<td><span class="tl_n"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#" value="<%=mainModel.getLvlAmt() %>" /> /</span><span class="tr_n"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#"  value="<%=mainModel.getPartAmt() %>" /> <%=mainModel.getCur() %></span></td>
					<th>수리금액/청구금액</th>
					<td colspan="2"><span class="tl_n"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#" value="<%=mainModel.getTotAmt() %>" /> /</span><span class="tr_n"> <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#"  value="<%=mainModel.getReqAmt() %>" /> <%=mainModel.getCur() %></span></td>
				</tr>
				<tr>
					<th>부품비</th>
					<td colspan="4"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00#"  value="<%=mainModel.getPartAmt() %>" /> <%=mainModel.getCur()%></td>
				</tr>
				<tr>
					<th>처리형태</th>
					<td><%=mainModel.getHandleNm() %></td>
					<th>불량구분</th>
					<td><%=mainModel.getBadNm() %></td>
				</tr>
				<tr>
					<th>부품여부</th>
					<td><%=mainModel.getPartUseFlag() %></td>
					<th>예외특별처리</th>
					<td><%=mainModel.getSpecialLNm() %></td>
				</tr>
			</table>
		</div>

		<!-- <footer>
			<div class="foot04">1 / 1</div>
		</footer> -->
	</div>
</body>
</html>