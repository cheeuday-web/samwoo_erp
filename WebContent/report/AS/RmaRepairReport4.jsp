<%@page import="com.sun.tools.javac.code.Attribute.Array"%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="RmaRepairService"
	class="com.report.service.AS.RmaRepairService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>PROFORMA INVOICE</title>
<link rel="shortcut icon" type="image/x-icon"
	href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js?ver=0.1"></script>

<style type="text/css">
@import url(https://fonts.googleapis.com/earlyaccess/notosanskr.css);

body {
	width: 100%;
	height: 100%;
	margin: 0;
	padding: 0;
	font: 11px "맑은 고딕", Malgun Gothic, Tahoma;
}

* {
	box-sizing: border-box;
	-moz-box-sizing: border-box;
	margin: 0;
	padding: 0;
}

table tr td {
	padding: 1px;
}

table {
	border-collapse: collapse;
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

.subpage {
	padding: 0.5cm;
	/* height: 276mm; */
}

.ft03_s {
	text-align: center;
	margin-bottom: 10px;
}

.ft04_s {
	text-align: left;
	margin-bottom: 5px;
}

.ft05_s {
	text-align: right;
	margin-bottom: 5px;
	font-weight: 600;
}

.ft07_s {
	padding-top: 15px;
}

.fl14 {
	line-height: 14px;
}

.fl16 {
	line-height: 16px;
}

.tit_right .font01 {
	width: 250px;
	text-align: left;
	padding: 3px;
	height: 16px;
	font-size: 10px;
	font-weight: 600;
}

.tit_right .font02 {
	width: 250px;
	text-align: left;
	padding: 3px;
	height: 20px;
	font-size: 10px;
	font-weight: 600;
}

.check_txt ul {
	font-size: 12px;
	font-weight: 400
}

.check_txt ul li {
	display: inline;
	margin-right: 40px;
}

.check_txt ul li b {
	width: 110px;
}

.base_table {
	border-collapse: collapse;
	table-layout: fixed;
	border: 1px solid #999;
	width: 100%;
}

.base_table th {
	border: 1px solid #999;
	padding: 5px 10px;
	text-align: left;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
	width: 150px;
}

.base_table td {
	border-bottom: 1px solid #999;
	padding: 5px 10px;
	font-size: 11px;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
	width: 80%;
}

/* .base_table th:nth-child(1) {
	width: 20%;
}

.base_table td:nth-child(2) {
	width: 90%;
}

.base_table th:nth-child(3) {
	width: 20%;
}

.base_table td:nth-child(4) {
	width: 90%;
} */
.base_table02 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 5px;
	border: 1px solid #999;
}

.base_table02 th {
	border: 1px solid #999;
	background-color: #f0d3b9;
	padding: 5px 3px;
	text-align: center;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
}

.base_table02 td {
	border: 1px solid #999;
	padding: 5px 3px;
	font-size: 11px;
	text-align: center;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}

.base_table02 th:nth-child(1) {
	width: 70px;
}

.base_table02 th:nth-child(2) {
	width: 150px;
}

.base_table02 th:nth-child(3) {
	width: 100px;
}

.base_table02 th:nth-child(4) {
	width: 100px;
}

.base_table02 th:nth-child(5) {
	width: 100px;
}

.base_table02 th:nth-child(6) {
	width: 100px;
}

.base_table02 th:nth-child(7) {
	width: 100px;
}

.input_v_c input {
	vertical-align: -2px;
}

.mg_1p {
	margin-bottom: 1%;
}

.bg_g {
	background: #e3e3e3;
}

.stamp {
	position: relative;
	overflow: visible !important;
}

.stamp img {
	position: absolute;
	right: 3px;
	margin-top: -70px;
}

.tr {
	text-align: right;
}

.bol {
	display: block;
}

.tl {
	text-align: left;
}

.tc {
	text-align: center;
}

.fw6 {
	font-weight: 600;
}

.fs10 {
	font-size: 10px;
}

.pd_f10 {
	padding-left: 10px;
}

.wd_15 {
	width: 13px;
	display: inline-block;
}

.wd_16 {
	width: 60px;
	display: inline-block;
}

.ft08_s {
	text-align: right;
	padding-right: 100px;
	font-weight: 600;
	padding-bottom: 20px;
	margin-top: 24px;
}

.ft09_s {
	text-align: right;
	padding-right: 70px;
	padding-bottom: 20px;
}

.logo {
	position: relative;
	overflow: visible !important;
	display: both;
}

.logo img {
	position: absolute;
	right: 3px;
	margin-top: 10px;
}

.foot02 {
	font-size: 9px;
	height: 25px;
}

.foot03 {
	float: left;
	width: 33%;
	font-size: 11px;
}

.foot04 {
	float: left;
	width: 33%;
	text-align: center;
	font-size: 11px;
}

.foot05 {
	float: right;
	width: 33%;
	text-align: right;
	font-size: 11px;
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
	padding-bottom: 2px;
	padding-top: 10px;
}

.txt_post {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
	word-wrap: break-word;
	line-height: 1.2em;
	height: 130px;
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
	.page-divide {
		page-break-after: always;
	}
}

.top {
	width: 100%;
	border-top: 1px solid #999;
	padding-top: 10px;
}

.ttitle {
	width: 100%;
	text-align: center;
	font-size: 24px;
	height: 43px;
	border-top: 2px solid #999;
	border-bottom: 2px solid #999;
	font-weight: 600;
	padding: 3px 0px;
	position: relative;
}

.ttitle td {
	font-weight: 600;
	text-align: center;
}
</style>
</head>
<body>
	<div class="page">
		<div class="btn no-print-page">
			<a onclick="printDiv('printableArea')"><button>Print</button></a> <a
				onclick="exportHtml('RmaRepairReport2')"><button>Convert
					Excel</button></a> <a onclick="javascript:self.close()"><button>Close</button></a>
		</div>
		
		<div class="subpage">
			<table>
				<tr>
					<td style="height: 20px;" colspan="9"></td>
				</tr>
				<tr>
					<td><span style="color: #fff;">-</span></td>
					<td colspan="7">
		<%
			request.setCharacterEncoding("utf-8");

			String sysId = request.getParameter("SYS_ID");
			String langCd = request.getParameter("LANG_CD");
			String compCd = request.getParameter("COMP_CD");
			String piItems = request.getParameter("PI_ITEMS");

			if (piItems == null) {		
		%>
				<script>alert("테이터가 없습니다."); window.close();</script>
		<%
				return;
			} 
			String[] arr = piItems.split(",");
			
			RmaRepairModel mainModel = null;
			ArrayList<RmaRepairModel> subList1 = null;

			int cnt = 1;
			for (String piNo : arr) {
				mainModel = RmaRepairService.RmaRepairMainService_Multi(sysId, langCd, compCd, piNo.toString());
				subList1 = RmaRepairService.RmaRepairSubService2_Multi(sysId, langCd, compCd, piNo.toString());

				if (cnt == 1) {
		%>
		<%
			} else {
		%>
		<div class="page-divide"></div>
			<div style="padding-top: 60px;"></div>
		<%
			}
		%>
						<table width="100%" class="top">
							<tr>
								<td style="height: 8px;" colspan="7"></td>
							</tr>
							<tr>
								<td style="font-size: 10px;" colspan="5"><span
									style="font-size: 11px;" class="fw6 fl16"> <%=mainModel.getCompanyNm()%></span><br>
									<%=mainModel.getAddr1()%><br> <%=mainModel.getAddr2()%><br>
									T: <%=mainModel.getTelNo()%><br> F: <%=mainModel.getFaxNo()%><br>
									Email: <%=mainModel.getEmail()%></td>
								<td style="text-align: right; float: right; width: 300px;"
									colspan="2"><img
									src="https://f1lab.co.kr:444/wf_ftp/image/logo.gif" /></td>
							</tr>
							<tr>
								<td style="height: 15px;"></td>
							</tr>
						</table>


						<table class="ttitle">
							<tr>
								<td colspan="7">PROFORMA INVOICE</td>
							</tr>
						</table>


						<table width="100%">
							<tr>
								<td style="height: 8px;" colspan="7"></td>
							</tr>
							<tr>
								<td style="font-size: 10px;" colspan="5">Customer: <%=mainModel.getVdNm()%><br>Your
									PO No.: <%=mainModel.getPoNo()%><br>PI No.: <%=mainModel.getPiNo()%>


								</td>
								<fmt:setLocale value="en" />
								<fmt:parseDate value="<%=mainModel.getPiDate()%>" var="piDate"
									pattern="yyyyMMdd" />
								<td
									style="text-align: right; font-size: 10px; vertical-align: top;"
									colspan="2">
									<!-- 오늘 날짜를 생성해서 변환한다. --> <%-- <c:set var="nowDate" value="<%=new java.util.Date()%>" /> --%>
									Date : <fmt:formatDate value="${piDate}" dateStyle="long" />
								</td>
							</tr>
							<tr>
								<td colspan="7" style="text-align: center; font-size: 10px;">In
									Compliancd with your esteemed inquiry of mobilecomputer
									accessories,<br />We are pleased to offer you as follows;
								</td>
							</tr>
							<tr>
								<td colspan="7" style="text-align: left; font-size: 10px;">Manufacturer:
									Bluebird Inc</td>
							</tr>
							<tr>
								<td colspan="7" style="height: 5px;"></td>
							</tr>

						</table>

						<table class="base_table">
							<tr>
								<th colspan="2">1. Shipment Date</th>
								<td colspan="5"><%=mainModel.getShipmentDate()%></td>
							</tr>
							<tr>
								<th colspan="2">2. Destination</th>
								<td colspan="5"><%=mainModel.getDestination()%></td>
							</tr>
							<tr>
								<th colspan="2">3. Payment</th>
								<td colspan="5"><%=mainModel.getJibul()%></td>
							</tr>
							<tr>
								<th colspan="2">4. ValidDate</th>
								<!-- String형을 Date 형식으로 변환해서 validDate이라는 변수에 저장한 후, 다시 원하는 포맷에 맞게 바꿔줌 -->
								<fmt:setLocale value="en" />
								<fmt:parseDate value="<%=mainModel.getValidate()%>"
									var="validDate" pattern="yyyyMMdd" />
								<td style="text-align: left; mso-number-format: \@;" colspan="5"><fmt:formatDate
										value="${validDate}" dateStyle="long" /></td>
							</tr>
							<tr>
								<th colspan="2">5. Packing</th>
								<td colspan="5"><%=mainModel.getPacking()%></td>
							</tr>
							<tr>
								<th colspan="2">6. Trade Terms</th>
								<td colspan="5"><%=mainModel.getIncoNm()%></td>
							</tr>
							<tr>
								<th colspan="2">7. Delivery</th>
								<td colspan="5"><%=mainModel.getTransNm()%></td>
							</tr>
						</table>


						<table width="100%">
							<tr>
								<td style="height: 14px;"></td>
							</tr>
							<tr>
								<td colspan="7" style="text-align: right; width: 100%;"><span
									style="font-size: 10px;" class="ft05_s"><%=mainModel.getCur() %>
										/ Unit</span></td>
							</tr>
						</table>
				

			<table class="base_table02">
				<tr>
					<th>Model</th>
					<th>S/N</th>
					<th>Warrenty</th>
					<th>Parts</th>
					<th>Reason</th>
					<th>Parts Cost</th>
					<th>Technician Fee</th>
				</tr>
				<c:set var="sum1" value="0" />
				<c:set var="sum2" value="0" />
				<c:set var="sum3" value="0" />
				<%
					int pageSize = subList1.size();
					if (pageSize > 14) {
						pageSize = 14;
					}
					for (int i=0; i<pageSize; i++) {
				%>
				<tr>
					<td><%=subList1.get(i).getProdCd() %></td>
					<td><%=subList1.get(i).getProdSn() %></td>
					<td><%=subList1.get(i).getWtClsName() %></td>
					<td><%=subList1.get(i).getDfNm() %></td>
					<td><%=subList1.get(i).getDfNm1() %></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="<%=subList1.get(i).getRepairAmt() %>" /></span></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="<%=subList1.get(i).getLvlAmt() %>" /></span></td>

					<c:set var="repairAmt" value="<%=subList1.get(i).getRepairAmt() %>" />
					<c:set var="lvlAmt" value="<%=subList1.get(i).getLvlAmt() %>" />
					<c:set var="sum1" value="${sum1 + repairAmt}" />
					<c:set var="sum2" value="${sum2 + lvlAmt}" />
				</tr>

				<%
							if (pageSize == subList1.size()) {
								if (i == pageSize-1) {
						%>
				<tr>
					<td>Total</td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="${sum1}" /></span></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="${sum2}" /></span></td>
				</tr>
				<%
								}
							}
						%>
				<%
					}
				%>
			</table>

			<%
				if (pageSize == subList1.size()) {
			%>




			<table width="100%">
				<tr>
					<td style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: right;"><span
						class="ft05_s"><c:set var="sum3" value="${sum1 + sum2}" />
							<span style="padding-right: 20px;"> Total Price <%=mainModel.getCur() %></span>
							<span class="fw6"><fmt:formatNumber type="number"
									maxFractionDigits="3" pattern="#,##0" value="${sum3}" /></span></td>
				</tr>
			</table>


			<%
								if (subList1.size() > 6) {
							%>
			<div class="page-divide"></div>
			<div style="padding-top: 30px;"></div>
			<%
								}
							%>



			<table width="100%">
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· Notice</h3>
					</td>
				</tr>
				<tr>
					<td style="font-size: 11px;" class="pd_f10" colspan="7">if the
						repair confirmation is not received or the payment is not remitted
						within 7 business days according to the Repair <br>Proforma
						Invoice, the devices will be returned to the orginal sender's
						address
					</td>
				</tr>
				</tr>
				<tr>
					<td colspan="7" style="height: 5px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· Bank Information</h3>
					</td>
				</tr>
				<tr>

					<td style="vertical-align: middle;" class="pd_f10" colspan="5">
						<span class="wd_16">Name</span> : <span
						style="margin-left: 10px; font-size: 11px;">Kookmin Bank
							Apgujeong - Seo Branch </span><br> <span class="wd_16">Address</span>
						: <span style="margin-left: 10px; font-size: 11px;">585-13,
							Shinsa-Dong, Gangam-gu, Seoul, Korea</span><br> <span class="wd_16">Account
							No</span> : <span style="margin-left: 10px; font-size: 11px;">112668-05-100079</span><br>
						<span class="wd_16">Swift Code</span> : <span
						style="margin-left: 10px; font-size: 11px;">CZNBKRSE</span><br>
						<span class="wd_16">Beneficiary</span> : <span
						style="margin-left: 10px; font-size: 11px;">Bluebird Inc.</span>
					</td>
					<td style="text-align: right;" class="pd_f10" colspan="3"><img
						src="https://f1lab.co.kr:444/wf_ftp/image/sign_bluebird2.png" />
					</td>
				</tr>


			</table>
			
			
			<table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table>




			<%
					
				} else {
			%>
			<div class="page-divide"></div>
			<div style="padding-top: 30px;"></div>
			<%
				int tSize = 1;
				int emptySize = 0;
				if (subList1.size() > 30) {
					emptySize = subList1.size() % 30;
					
					tSize = subList1.size() / 30;
					tSize = (emptySize > 0) ? tSize + 1 : tSize;
				}
				for (int i=0; i<tSize; i++) {
			%>
			<table class="base_table02">
				<tr>
					<th>Model</th>
					<th>S/N</th>
					<th>Warrenty</th>
					<th>Parts</th>
					<th>Reason</th>
					<th>Parts Cost</th>
					<th>Technician Fee</th>
				</tr>
				<%
								int iRow = 0;
								int dSize = 0;
								if (i == 0) {
									iRow = pageSize;
									dSize = 30 + iRow;
								} else {
									dSize = 30;
									if (i > 0) {
										iRow = (dSize * i) + pageSize;
										dSize = iRow + dSize;
									}
								}
								for (int j=iRow; j<dSize; j++) {
									if (j < subList1.size()) {
							%>
				<tr>
					<td><%=subList1.get(j).getProdCd() %></td>
					<td><%=subList1.get(j).getProdSn() %></td>
					<td><%=subList1.get(j).getWtClsName() %></td>
					<td><%=subList1.get(j).getDfNm() %></td>
					<td><%=subList1.get(j).getDfNm1() %></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="<%=subList1.get(j).getRepairAmt() %>" /></span></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="<%=subList1.get(j).getLvlAmt() %>" /></span></td>

					<c:set var="repairAmt" value="<%=subList1.get(j).getRepairAmt() %>" />
					<c:set var="lvlAmt" value="<%=subList1.get(j).getLvlAmt() %>" />
					<c:set var="sum1" value="${sum1 + repairAmt}" />
					<c:set var="sum2" value="${sum2 + lvlAmt}" />
				</tr>
				<%
									}
									
									if (j == subList1.size()-1) {
							%>
				<tr>
					<td>Total</td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="${sum1}" /></span></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0.00"
								value="${sum2}" /></span></td>
				</tr>
				<%	
									}
								}
								
								if (i > 0) {
							%>
				<div class="page-divide"></div>
				<div style="padding-top: 30px;"></div>
				<%
								}
							%>

			</table>
			<%
			}
		%>



			<table width="100%">
				<tr>
					<td style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: right;"><span
						class="ft05_s"><c:set var="sum3" value="${sum1 + sum2}" />
							<span style="padding-right: 20px;"> Total Price <%=mainModel.getCur() %></span>
							<span class="fw6"><fmt:formatNumber type="number"
									maxFractionDigits="3" pattern="#,##0" value="${sum3}" /></span></td>
				</tr>
			</table>



			<table width="100%">
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· Notice</h3>
					</td>
				</tr>
				<tr>
					<td style="font-size: 11px;" class="pd_f10" colspan="7">if the
						repair confirmation is not received or the payment is not remitted
						within 7 business days according to the Repair<br> Proforma
						Invoice, the devices will be returned to the orginal sender's
						address
					</td>
				</tr>
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· Bank Information</h3>
					</td>
				</tr>



				<tr>
					<td style="vertical-align: top;" style="val" class="pd_f10"
						colspan="5"><span class="wd_16">Name</span> : <span
						style="margin-left: 10px; font-size: 11px;">Kookmin Bank
							Apgujeong - Seo Branch </span><br> <span class="wd_16">Address</span>
						: <span style="margin-left: 10px; font-size: 11px;">585-13,
							Shinsa-Dong, Gangam-gu, Seoul, Korea</span><br> <span class="wd_16">Account
							No</span> : <span style="margin-left: 10px; font-size: 11px;">112668-05-100079</span><br>
						<span class="wd_16">Swift Code</span> : <span
						style="margin-left: 10px; font-size: 11px;">CZNBKRSE</span><br>
						<span class="wd_16">Beneficiary</span> : <span
						style="margin-left: 10px; font-size: 11px;">Bluebird Inc.</span></td>
					<td style="text-align: right;" class="pd_f10" colspan="3"><img
						src="https://f1lab.co.kr:444/wf_ftp/image/sign_bluebird2.png" />dd

					</td>
				</tr>
				
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>

			</table>
			
			<table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table><table><tr><td></td></tr></table>
			
			
			
			<%
				}
			%>
		</div>
		<%	  	
		  	cnt++;
		}
  	%>
	</div>
</body>
</html>