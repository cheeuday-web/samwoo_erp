<%@page import="com.report.service.AS.RmaInvoiceService"%>
<%@page import="com.sun.tools.javac.code.Attribute.Array"%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="RmaInvoiceService" class="com.report.service.AS.RmaInvoiceService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Invoice</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>

<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');

body {
	width: 100%;
	height: 100%;
	margin: 0;
	padding: 0;
	font-family: 'Roboto', sans-serif;
	font: 12px;
}

* {
	box-sizing: border-box;
	-moz-box-sizing: border-box;
	margin: 0;
	padding: 0;
}

.clear {
	clear: both;
}

table tr td {
	padding: 1px;
}

table {
	border-collapse: collapse;
}

.tr {
	text-align: right;
}

.bol {
	display: block;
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

.top {
	width: 100%;
	margin-bottom: 20px;
	padding-top: 0px;
}

.tit {
	width: 100%;
	margin-top: 20px;
	display: block;
	height: 70px;
}

h1 {
	width: 100%;
	text-align: right;
	font-size: 24px;
	border-bottom: 2px solid #999;
	padding: 3px 0px;
	font-weight: 700;
	height: 70px;
	padding-top: 30px;
	position: relative;
}

.ft01_s {
	font-weight: 700;
	font-size: 15px;
	padding-top: 10px;
	display: block;
}

.ft02_s {
	font-weight: 700;
	font-size: 13px;
	text-align: center;
	padding-top: 10px;
	display: block;
}

.ft03_s {
	text-align: center;
	margin-bottom: 10px;
	height: 25px;
	border-bottom: 1px solid #999;
	font-size: 11px;
	padding-top: 5px;
}

.ft03_s .ft03_s_01 {
	width: 100px;
	display: inline-block;
}

.ft03_s .ft03_s_02 {
	width: 100px;
	display: inline-block;
}

.ft03_s .ft03_s_03 {
	width: 140px;
	display: inline-block;
}

.ft03_s .ft03_s_04 {
	width: 60px;
	display: inline-block;
}

.ft03_s .ft03_s_05 {
	width: 40px;
	display: inline-block;
}

.ft03_s .ft03_s_06 {
	width: 80px;
	text-align: right;
	display: inline-block;
}

.ft03_s .ft03_s_07 {
	width: 80px;
	text-align: right;
	display: inline-block;
}

.ft04_s {
	text-align: center;
	margin-bottom: 10px;
	height: 25px;
	border-bottom: 2px solid #999;
	font-weight: 700;
	font-size: 14px;
}

.ft04_s .ft04_s_01 {
	width: 420px;
	text-align: left;
	display: inline-block;
}

.ft04_s .ft04_s_02 {
	width: 95px;
	text-align: left;
	display: inline-block;
}

.ft04_s .ft04_s_03 {
	width: 100px;
	text-align: right;
	display: inline-block;
}

.ft05_s {
	text-align: left;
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

.ft07_s {
	text-align: left;
	float: left;
	width: 70%;
	font-weight: 600;
	font-size: 26px;
	font-weight: 700;
}

.ft08_s {
	text-align: right;
	float: left;
	padding-right: 90px;
	font-weight: 600;
	padding-bottom: 20px;
	font-size: 20px;
	font-weight: 500;
	margin-top: 24px;
}

.ft09_s {
	text-align: right;
	padding-right: 150px;
	padding-bottom: 20px;
	font-size: 12px;
}

.ft10_s {
	text-align: right;
	padding-right: 130px;
	padding-bottom: 5px;
	font-size: 12px;
	margin-top: 20px;
	border-bottom: 1px solid #999;
	width: 250px;
	text-align: left;
	margin-left: 400px;
}

.ft11_s {
	text-align: right;
	padding-bottom: 5px;
	font-size: 12px;
	margin-top: 80px;
	width: 250px;
	text-align: center;
	margin-left: 400px;
}

.base_table02 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 5px;
	border: 2px solid #999;
}

.base_table02 th {
	border: 1px solid #b3b3b3;
	background-color: #f0d3b9;
	padding: 5px 10px;
	text-align: center;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
}

.base_table02 td {
	border: 1px solid #ccc;
	padding: 5px 10px;
	font-size: 11px;
	text-align: center;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}

.base_table02 th:nth-child(1) {
	width: 5%;
}

.base_table02 th:nth-child(2) {
	width: 20%;
}

.base_table02 th:nth-child(3) {
	width: 20%;
}

.base_table02 th:nth-child(4) {
	width: 30%;
}

.base_table02 th:nth-child(5) {
	width: 10%;
}

.base_table02 th:nth-child(6) {
	width: 10%;
}

.base_table02 th:nth-child(7) {
	width: 5%;
}

.base_table02 th:nth-child(8) {
	width: 5%;
}

.logo {
	position: relative;
	overflow: visible !important;
	display: both;
	background-color: #666;
}

.logo img {
	position: absolute;
	left: 0px;
	margin-top: 10px;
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
	padding-bottom: 10px;
	padding-top: 15px;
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

.base_table {
	border-top: 1px dotted #d4d4d4;
	height: 470px;
}

.left_box {
	width: 338px;
	float: left;
	border-right: 1px dotted #d4d4d4;
}

.right_box {
	width: 338px;
	float: left;
}

.left_box .lib {
	font-size: 12px;
	line-height: 14px;
	padding: 5px 2px;
	border-bottom: 1px dotted #d4d4d4;
}

.left_box .lib h5 {
	font-weight: 700;
	font-size: 11px;
	line-height: 22px;
}

.left_box .lib p {
	padding-left: 20px;
	font-size: 11px;
}

.right_box .lib p {
	padding-left: 20px;
	font-size: 11px;
}

.size25 {
	width: 168px !important;
	float: left;
}

.size10 {
	width: 112px !important;
	float: left;
}

.right_box .lib {
	font-size: 12px;
	line-height: 14px;
	padding: 5px 5px;
	border-bottom: 1px dotted #d4d4d4;
}

.right_box .lib h5 {
	font-weight: 700;
	font-size: 11px;
	line-height: 22px;
}

.right_box .lib p {
	padding-left: 20px;
}

.p-white-space {
	white-space: pre-wrap !important;
	white-space: -moz-pre-wrap; /* Mozilla, since 1999 */
	white-space: -pre-wrap; /* Opera 4-6 */
	white-space: -o-pre-wrap; /* Opera 7 */
	word-wrap: break-word;
}

.stamp {
	position: relative;
	overflow: visible !important;
}

.stamp img {
	position: absolute;
	right: 3px;
	margin-top: 70px;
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
</style>
</head>
<body>	
	<%
	  	request.setCharacterEncoding("utf-8");
	
	  	RmaInvoiceModel mainModel = RmaInvoiceService.RmaInvoiceMainService(request);
	  	if (mainModel.getInvoiceNo() == null) {		
	%>
			<script>alert("테이터가 없습니다."); window.close();</script>
	<%
			return;
		} 

	  	ArrayList<RmaInvoiceModel> subList1 = RmaInvoiceService.RmaInvoiceSubService1(request);
	%>
	<div class="page">
		<div class="btn no-print-page">
			<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
			<a onclick="javascript:self.close()"><button>닫기</button></a>
		</div>		
		<div class="subpage">
			<div class="top">
				<div class="logo">
					<img src="../resources/images/logo.gif" />
				</div>
				<h1>Non-COMMERCIAL INVOICE</h1>
			</div>



			<div class="base_table mg_1p clear">
				<div class="left_box">

					<div style="height: 120px;" class="lib">
						<h5>(1) Shipper/Exporter</h5>

						<p><%=mainModel.getShipper() %></p><p class="p-white-space"><%=mainModel.getShipperAddress() %></p>
					</div>

					<div style="height: 130px;" class="lib">
						<h5>(2) For Account& Rist of Messrs.</h5>

						<p><%=mainModel.getForAccount() %></p><p class="p-white-space"><%=mainModel.getAccountAddress() %></p>
					</div>



					<div style="height: 63px;" class="lib">
						<h5>(3) Notify Party</h5>

						<p><%=mainModel.getNotifyParty() %></p>
					</div>


					<div style="height: 50px;" class="lib size25">
						<h5>(4) Port of Loading</h5>
						<p><%=mainModel.getPortLoading() %></p>
					</div>

					<div style="height: 50px; border-left: 1px dotted #d4d4d4;"
						class="lib size25">
						<h5>(5) Final Destination</h5>
						<p><%=mainModel.getFinalDestination() %></p>
					</div>


					<div style="height: 50px;" class="lib size25">
						<h5>(6) Carrier</h5>
						<p><%=mainModel.getCarrier() %></p>
					</div>

					<div style="height: 50px; border-left: 1px dotted #d4d4d4;"
						class="lib size25">
						<h5>(7) SAILING ON OR ABOUT</h5>
						<fmt:setLocale value="en"  /> 
						<fmt:parseDate value="<%=mainModel.getSalingAbout() %>" var="saleDate" pattern="yyyyMMdd"/>
						<p><fmt:formatDate  value="${saleDate}" dateStyle="long" /></p>
					</div>




					<div style="height: 60px;" class="lib size25">
						<h5>(16) Number of PKGS</h5>
						<p></p>
					</div>

					<div style="height: 60px; border-left: 1px dotted #d4d4d4;"
						class="lib size25">
						<h5>(17) Description of Goods</h5>
						<p></p>
					</div>
				</div>





				<div class="right_box">

					<div class="lib">
						<h5>(8) No. & Date of invoice</h5>
						<fmt:setLocale value="en"  /> 
						<fmt:parseDate value="<%=mainModel.getInvoiceDate() %>" var="invoiceDate" pattern="yyyyMMdd"/>
						<p style="display:inline-block;width:30%;"><%=mainModel.getInvoiceNo() %> <div style="text-align:right;display:inline-block;width:70%;font-size:11px;"><fmt:formatDate  value="${invoiceDate}"  dateStyle="long" /></div></p>
					</div>

					<div class="lib">
						<h5>(9) No. of PI</h5>
						<p><%=mainModel.getPiNo() %></p>
					</div>

					<div class="lib">
						<h5>(10) Country of Origin</h5>
						<p><%=mainModel.getCountryOrgin() %></p>
					</div>

					<div class="lib">
						<h5>(11) Payment Terms</h5>
						<p></p>
					</div>
					<div class="lib">
						<h5>(12) Delivery Terms</h5>
						<p>DAP</p>
					</div>

					<div class="lib">
						<h5>(13) Tracking No.</h5>
						<p><%=mainModel.getTrackingNo() %></p>
					</div>

					<div class="lib">
						<h5>(14) Remarks</h5>
						<p class="p-white-space"><%=mainModel.getRemarks() %></p>
					</div>

					<div style="height: 70px;" class="lib">
						<h5>(15) Bill to</h5>
						<p></p>
					</div>


					<div style="height: 60px;" class="lib size10">
						<h5>(18) Q'ty</h5>
						<p></p>
					</div>



					<div style="height: 60px; border-left: 1px dotted #d4d4d4;"
						class="lib size10">
						<h5>(19) Unit-price</h5>
						<p></p>
					</div>
					<div style="height: 60px; border-left: 1px dotted #d4d4d4;"
						class="lib size10">
						<h5>(20) Amount</h5>
						<p></p>
					</div>
				</div>
			</div>
			<br/>
			<div class="ft05_s">MOBILE COMPUTER & ACCESSORY</div>
			<div class="base_table02 mg_1p clear">
				<table>
					<tr>
						<th>No</th>
						<th>HS Code</th>
						<th>Product Code</th>
						<th>Serial No</th>
						<th>CUR</th>
						<th>QTY</th>
						<th>Unit Price</th>
						<th>Amount</th>
					</tr>					
					<c:set var = "sum1" value = "0" />
					<c:set var = "cur" value = "" />
					<%
						int pageSize = subList1.size();
						if (pageSize > 17) {
							pageSize = 17;
						}
						for (int i=0; i<pageSize; i++) {
					%>
							<tr>
								<td><%=i+1 %></td>
								<td><%=subList1.get(i).getHsCode() %></td>
								<td><%=subList1.get(i).getProdNm() %></td>
								<td><%=subList1.get(i).getProdSn() %></td>
								<td><%=subList1.get(i).getCur() %></td>
								<td>1 EA</td>
								<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(i).getTotAmt() %>" /></span></td>	
								<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(i).getTotAmt() %>" /></span></td>								
								<c:set var= "totAtm" value="<%=subList1.get(i).getTotAmt() %>" />
								<c:set var= "sum1" value="${sum1 + totAtm}" />						
								<c:set var= "cur" value="<%=subList1.get(i).getCur() %>" />
							</tr>
					<%
								if (pageSize == subList1.size()) {
									if (i == pageSize-1) {
							%>
										<tr>
											<td></td>
											<td>Grand Total</td>
											<td></td>
											<td></td>
											<td></td>
											<td></td>
											<td></td>
											<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="${sum1}" /></span></td>
										</tr>
							<%
									}
								}
							%>
					<%
						}
					%>
					
				</table>
			</div>
			
			<%
				if (pageSize == subList1.size()) {
			%>				
			<div class="page-divide"></div>
			<div style="padding-top:30px;"></div>
					<div class="ft07_s">PACKING LIST : <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="<%=mainModel.getCtn() %>" />CTN/<fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="<%=mainModel.getKg() %>" />KG</div>

					<div class="stamp">
						<img src="../resources/images/sign_bluebird.png" />
					</div>
				</div>
			<%
					return;
				}
			%>
			
			<div class="page-divide"></div>
			<div style="padding-top:30px;"></div>
			<%
				int tSize = 1;
				int emptySize = 0;
				if (subList1.size() > 45) {
					emptySize = subList1.size() % 45;
					
					tSize = subList1.size() / 45;
					tSize = (emptySize > 0) ? tSize + 1 : tSize;
				}
				
				for (int i=0; i<tSize; i++) {
			%>
					<div class="base_table02 mg_1p clear">
					<table>
						<tr>
							<th>No</th>
							<th>HS Code</th>
							<th>Product Code</th>
							<th>Serial No</th>
							<th>CUR</th>
							<th>QTY</th>
							<th>Unit Price</th>
							<th>Amount</th>
						</tr>							
						<%
							int iRow = 0;
							int dSize = 0;
							if (i == 0) {
								iRow = pageSize;
								dSize = 45 + iRow;
							} else {
								dSize = 45;
								if (i > 0) {
									iRow = (dSize * i) + pageSize;
									dSize = iRow + dSize;
								}
							}
							
							for (int j=iRow; j<dSize; j++) {
								if (j < subList1.size()) {
						%>
								<tr>
									<td><%=j+1 %></td>
									<td><%=subList1.get(j).getHsCode() %></td>
									<td><%=subList1.get(j).getProdNm() %></td>
									<td><%=subList1.get(j).getProdSn() %></td>
									<td><%=subList1.get(j).getCur() %></td>
									<td>1 EA</td>
									<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(j).getTotAmt() %>" /></span></td>	
									<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(j).getTotAmt() %>" /></span></td>								
									<c:set var= "totAtm" value="<%=subList1.get(j).getTotAmt() %>" />
									<c:set var= "sum1" value="${sum1 + totAtm}" />						
									<c:set var= "cur" value="<%=subList1.get(j).getCur() %>" />
								</tr>
								
								<%
									}
								}
								
								if (i > 0) {
							%>
									<div class="page-divide"></div>
									<div style="padding-top:30px;"></div>
							<%
								}
								
								if (i == tSize-1) {
							%>
									<tr>
										<td></td>
										<td>Grand Total</td>
										<td></td>
										<td></td>
										<td></td>
										<td></td>
										<td></td>
										<td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="${sum1}" /></span></td>
									</tr>
							<%
								}
							%>
						
					</table>
				</div>
			<%
				}
			%>
				<div class="ft07_s">PACKING LIST : <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="<%=mainModel.getCtn() %>" />CTN/<fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="<%=mainModel.getKg() %>" />KG</div>

				<div class="stamp">
					<img src="../resources/images/sign_bluebird.png" />
				</div>
		</div>
	</div>
</body>
</html>