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
<title>수리견적서</title>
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

.clear {
	clear: both;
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

.ttitle {
	width: 100%;
	text-align: center;
	font-size: 24px;
	height: 43px;
	border-top: 2px solid #999;
	border-bottom: 2px solid #999;
	font-weight: 600;
	padding: 3px 0px;
	margin-bottom: 10px;
	position: relative;
}

.ttitle td {
	font-weight: 600;
	text-align: center;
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

.base_table table {
	border-collapse: collapse;
	table-layout: fixed;
	border: 1px solid #999;
}

.base_table th {
	border-bottom: 1px solid #999;
	border-right: 1px solid #999;
	border-left: 1px solid #999;
	padding: 5px 10px;
	text-align: left;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
}

.base_table td {
	border-bottom: 1px solid #999;
	padding: 5px 10px;
	font-size: 11px;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}

.base_table th:nth-child(1) {
	width: 80px;
}

.base_table td:nth-child(2) {
	width: 200px;
}

.base_table th:nth-child(3) {
	width: 70px;
}

.base_table td:nth-child(4) {
	width: 330px;
}

.base_table02 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 5px;
	border: 1px solid #999;
}

.base_table02 th {
	border: 1px solid #999;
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
	border: 1px solid #999;
	padding: 5px 2px;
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
	width: 80px;
}

.base_table02 th:nth-child(7) {
	width: 80px;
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
	font-size: 11px;
}

.wd_15 {
	width: 13px;
	display: inline-block;
	margin-left: 10px;
}

.wd_16 {
	width: 55px;
	margin-left: 10px;
	display: inline-block;
	font-size: 11px;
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
	font-size: 13px;
	padding-bottom: 2px;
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
	border-top: 2px solid #999;
	margin-bottom: 20px;
	padding-top: 10px;
}
</style>
</head>
<body>
	<div class="page">
		<div class="btn no-print-page">
			<a onclick="printDiv('printableArea')"><button>인쇄</button></a> <a
				onclick="exportHtml('RmaRepairReport')"><button>엑셀로 저장</button></a>
			<a onclick="javascript:self.close()"><button>닫기</button></a>
		</div>

		<div class="subpage">
			<table>

				<tr>
					<td style="height: 10px;" colspan="9"></td>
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
		%> <script>
			alert("테이터가 없습니다.");
			window.close();
		</script> <%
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
								<td colspan="5"><span class="fw6 fl16"> <%=mainModel.getCompanyNm()%></span><br>
									<%=mainModel.getAddr1()%><br> <%=mainModel.getAddr2()%><br>
									T: <%=mainModel.getTelNo()%><br> F: <%=mainModel.getFaxNo()%><br>
									Email: <%=mainModel.getEmail()%></td>
								<td style="text-align: right; float: right;" colspan="2"><img
									src="https://f1lab.co.kr:444/wf_ftp/image/logo.gif" /></td>
							</tr>
							<tr>
								<td style="height: 8px;" colspan="7"></td>
							</tr>
						</table>




						<table class="ttitle">
							<tr>
								<td colspan="7">수 리 견 적 서</td>
							</tr>
						</table>



						<table width="100%">
							<tr>
								<td style="height: 8px;" colspan="7"></td>
							</tr>
							<tr>
								<td colspan="5">업체명 (고객명): <%=mainModel.getVdNm()%>


								</td>
								<td style="text-align: right;" colspan="2">
									<!-- 오늘 날짜를 생성해서 변환한다. --> <%-- <c:set var="nowDate" value="<%=new java.util.Date()%>" /> --%>
									<fmt:parseDate value="<%=mainModel.getPiDate()%>" var="piDate"
										pattern="yyyyMMdd" /> 날짜 : <fmt:formatDate value="${piDate}"
										pattern="yyyy년 MM월 dd일" />
								</td>
							</tr>
							<tr>
								<td colspan="7" style="text-align: center;">아래와 같이 유상견적
									드립니다.</td>
							</tr>
							<tr>
								<td colspan="7" style="text-align: left;">제조업체: (주)켐트로닉스</td>
							</tr>
							<tr>
								<td colspan="7" style="height: 5px;"></td>
							</tr>

						</table>

						<div class="base_table">
							<table>
								<tr>
									<th>1. 담당자</th>
									<td colspan="3"><%=mainModel.getUserName()%></td>
									<th>전화번호</th>
									<td style="mso-number-format: \@" colspan="2"><%=mainModel.getUserTelNo()%></td>
								</tr>
								<tr>
									<th>2. 지불조건</th>
									<td colspan="6"><%=mainModel.getJibul()%></td>
								</tr>
								<tr>
									<th>3. 유효기간</th>
									<!-- String형을 Date 형식으로 변환해서 validDate이라는 변수에 저장한 후, 다시 원하는 포맷에 맞게 바꿔줌 -->
									<fmt:parseDate value="<%=mainModel.getValidate()%>"
										var="validDate" pattern="yyyyMMdd" />
									<td colspan="6"><fmt:formatDate value="${validDate}"
											pattern="yyyy-MM-dd" /><span
										style="width: 300px; text-align: right; display: inline-block;">(참고:
											견적서 발행일로 부터 1주일) </span></td>
								</tr>
							</table>
						</div>


			<table width="100%">
				<tr>
					<td style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7">· 유의사항 : 입금확인 후 <span
						style="text-decoration: underline #999;" class="fw6"> 2일</span> 이내
						수리 완료 후 배송 됩니다.
					</td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: right; width: 100%;"><span
						style="font-size: 10px;" class="ft05_s">WON / Unit</span></td>
				</tr>
			</table>

			<table class="base_table02">
				<tr>
					<th>모델</th>
					<th>시리얼번호</th>
					<th>보증구분</th>
					<th>부품</th>
					<th>사유(구분)</th>
					<th>단가</th>
					<th>기술료</th>
				</tr>
				<c:set var="sum1" value="0" />
				<c:set var="sum2" value="0" />
				<c:set var="sum3" value="0" />
				<%
					int pageSize = subList1.size();
						if (pageSize > 14) {
							pageSize = 14;
						}
						for (int i = 0; i < pageSize; i++) {
				%>
				<tr>
					<td><%=subList1.get(i).getProdCd()%></td>
					<td><%=subList1.get(i).getProdSn()%></td>
					<td><%=subList1.get(i).getWtClsName()%></td>
					<td><%=subList1.get(i).getDfNm()%></td>
					<td><%=subList1.get(i).getDfNm1()%></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0"
								value="<%=subList1.get(i).getRepairAmt()%>" /></span></td>
					<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
								type="number" maxFractionDigits="3" pattern="#,##0"
								value="<%=subList1.get(i).getLvlAmt()%>" /></span></td>

					<c:set var="repairAmt" value="<%=subList1.get(i).getRepairAmt()%>" />
					<c:set var="lvlAmt" value="<%=subList1.get(i).getLvlAmt()%>" />
					<c:set var="sum1" value="${sum1 + repairAmt}" />
					<c:set var="sum2" value="${sum2 + lvlAmt}" />
				</tr>
				<%
					if (pageSize == subList1.size()) {
								if (i == pageSize - 1) {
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
					<td colspan="7" style="text-align: right;">(VAT 포함)</td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: right;"><span
						class="ft05_s"><c:set var="sum3" value="${sum1 + sum2}" />
							<span style="padding-right: 20px;"> 합계금액</span> <span class="fw6"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="${sum3}" /></span></td>
				</tr>
			</table>

			<%
				if (subList1.size() > 5) {
			%>
			<div class="page-divide"></div>
			<div style="padding-top: 30px;"></div>
			<%
				}
			%>

			<table width="100%">
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 은행정보</h3>
					</td>
				</tr>
				<tr>

					<td class="pd_f10" colspan="7"><span class="wd_16">은행명</span>
						: <span style="margin-left: 10px; font-size: 11px;">국민은행 </span><br>
						<span class="wd_16">계좌번호</span> : <span
						style="margin-left: 10px; font-size: 11px;">112601-01-003234</span>
						<br> <span class="wd_16">예금주</span> : <span
						style="margin-left: 10px; font-size: 11px;">(주)켐트로닉스</span></td>
				</tr>
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 세금계산서 발행 관련</h3>
					</td>
				</tr>
				<tr>
					<td style="font-size: 11px;" class="pd_f10" colspan="7"><span
						style="margin-left: 10px; font-size: 11px;">법인일 경우 사업자등록증
							사본, 개인명의 발행의 경우 신분증 사본을 (주)켐트로닉스로 팩스 발송 해 주시면 됩니다. </span><br> <span
						class="wd_16"> 전화번호</span>: 070-7730-8059<br> <span
						class="wd_16"> 팩스번호</span>: 031-731-4341</td>
				</tr>
				<tr>
					<td colspan="7" style="height: 10px;"></td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 유상견적 관련 유의사항</h3>
					</td>
				</tr>
				<tr>
					<td style="margin-left: 10px; font-size: 11px;" colspan="7"><span
						class="wd_15"> 1. </span>당사에서는 제품의 훼손 및 분힐에 우려가 있어 아래의 경우 당사 규정상
						임의 발송 또는 임의 처리 되오니 이점 양해바랍니다. <br> <span class="wd_15">
							2. </span>유상수리 안내 및 견적서 발송 후 5일 이내에 제품 수리 진행에 대한 확답이 없으시거나 단말기의 유상 <br>
						<span class="wd_15"> </span>청구 된 비용이 미입금 될 경우 고객님께서 접수 시 작성하여 주신
						주소로 재발송 될 수 있습니다. <br> <span class="wd_15"> 3. </span>접수일로 부터
						3개월 이상 센터에 보관 중인 제품의 경우 임의 처리 될 수 있으므로 빠른 시일 내에 찾아가 주시기 바랍니다. <br>
						<span class="wd_15"> 4. </span>저장된 데이터에 관하여 보증 및 복구해드리지 않으며 별도에
						Backup을 지원 하지 않습니다. <br> <span class="wd_15"> 5. </span>유상
						수리는 A/S 규정에 의해 비용이 책정되며, 고객님께는 유선상으로 안내드립니다. <br> <span
						class="wd_15"> </span>또한 유상 수리는 고객님의 동의와 수리비 입금 확인 후 수리가 진행됨을
						알려드립니다. <br></td>

				</tr>


			</table>

			<table width="100%">
				<tr>
					<td style="height: 20px;"></td>
				</tr>
				<tr>
					<td colspan="5"></td>
					<td class="ft08_s">Signed by:</td>
					<td style="text-align: right; width: 30px;" rowspan="2"><img
						src="https://f1lab.co.kr:444/wf_ftp/image/stamp.gif" /></td>
				</tr>
				<tr>
					<td colspan="5"></td>
					<td class="ft09_s">대표이사 이장원</td>
				</tr>

			</table>
			<table><tr><td></td></tr></table><table><tr><td></td></tr></table>
			
			
			
			
			<%
				} else {
			%>
			<div class="page-divide"></div>
			<div style="padding-top: 30px;"></div>
			<%
				int tSize = 1;
						int emptySize = 0;
						if (subList1.size() > 45) {
							emptySize = subList1.size() % 45;

							tSize = subList1.size() / 45;
							tSize = (emptySize > 0) ? tSize + 1 : tSize;
						}
						for (int i = 0; i < tSize; i++) {
			%>
			<div class="base_table02">
				<table>
					<tr>
						<th>모델</th>
						<th>시리얼번호</th>
						<th>보증구분</th>
						<th>부품</th>
						<th>사유(구분)</th>
						<th>단가</th>
						<th>기술료</th>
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
									for (int j = iRow; j < dSize; j++) {
										if (j < subList1.size()) {
					%>
					<tr>
						<td><%=subList1.get(j).getProdCd()%></td>
						<td><%=subList1.get(j).getProdSn()%></td>
						<td><%=subList1.get(j).getWtClsName()%></td>
						<td><%=subList1.get(j).getDfNm()%></td>
						<td><%=subList1.get(j).getDfNm1()%></td>
						<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="<%=subList1.get(j).getRepairAmt()%>" /></span></td>
						<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="<%=subList1.get(j).getLvlAmt()%>" /></span></td>

						<c:set var="repairAmt" value="<%=subList1.get(j).getRepairAmt()%>" />
						<c:set var="lvlAmt" value="<%=subList1.get(j).getLvlAmt()%>" />
						<c:set var="sum1" value="${sum1 + repairAmt}" />
						<c:set var="sum2" value="${sum2 + lvlAmt}" />
					</tr>
					<%
						}

										if (j == dSize - 1) {
					%>
					<%
						}
									}

									if (i > 0) {
					%>
					<div class="page-divide"></div>
					<div style="padding-top: 30px;"></div>
					<%
						}

									if (i == tSize - 1) {
					%>
					<tr>
						<td>합계</td>
						<td></td>
						<td></td>
						<td></td>
						<td></td>
						<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="${sum1}" /></span></td>
						<td style="text-align:right;"><span class="tr bol"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="${sum2}" /></span></td>
					</tr>
					<%
						}
					%>
				</table>
			</div>
			<%
				}
			%>





			<table width="100%">
				<tr>
					<td colspan="7" style="text-align: right;">(VAT 포함)</td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: right;"><span
						class="ft05_s"><c:set var="sum3" value="${sum1 + sum2}" />
							<span style="padding-right: 20px;"> 합계금액</span> <span class="fw6"><fmt:formatNumber
									type="number" maxFractionDigits="3" pattern="#,##0"
									value="${sum3}" /></span></td>
				</tr>
			</table>



			<table width="100%">
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 은행정보</h3>
					</td>
				</tr>
				<tr>

					<td style="" colspan="7"><span class="wd_16">은행명</span> : 국민은행
						<br> <span class="wd_16">계좌번호</span> : 112601-01-003234<br>
						<span class="wd_16">예금주</span> : (주)켐트로닉스</td>
				</tr>
				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 세금계산서 발행 관련</h3>
					</td>
				</tr>
				<tr>
					<td style="" colspan="7"><span
						style="margin-left: 10px; font-size: 10px;">법인일 경우 사업자등록증
							사본, 개인명의 발행의 경우 신분증 사본을 (주)켐트로닉스로<br> 팩스 발송 해 주시면 됩니다.
					</span><br> <span class="wd_16"> 전화번호</span>: 070-7730-8059<br>
						<span class="wd_16"> 팩스번호</span>: 031-731-4341</td>
				</tr>

				<tr>
					<td colspan="7" style="text-align: left;">
						<h3>· 유상견적 관련 유의사항</h3>
					</td>
				</tr>
				<tr>
					<td style="margin-left: 10px;" colspan="7"><span class="wd_15">
							1. </span>당사에서는 제품의 훼손 및 분힐에 우려가 있어 아래의 경우 당사 규정상 임의 발송 또는 임의 처리 되오니 <br>
						<span class="wd_15"> </span>이점 양해바랍니다. <br> <span
						class="wd_15"> 2. </span>유상수리 안내 및 견적서 발송 후 5일 이내에 제품 수리 진행에 대한
						확답이 없으시거나 단말기의 유상 <br> <span class="wd_15"> </span>청구 된 비용이
						미입금 될 경우 고객님께서 접수 시 작성하여 주신 주소로 재발송 될 수 있습니다. <br> <span
						class="wd_15"> 3. </span>접수일로 부터 3개월 이상 센터에 보관 중인 제품의 경우 임의 처리 될 수
						있으므로 빠른 시일 내에 <br> <span class="wd_15"> </span>찾아가 주시기 바랍니다.
						<br> <span class="wd_15"> 4. </span>저장된 데이터에 관하여 보증 및 복구해드리지
						않으며 별도에 Backup을 지원 하지 않습니다. <br> <span class="wd_15">
							5. </span>유상 수리는 A/S 규정에 의해 비용이 책정되며, 고객님께는 유선상으로 안내드립니다. <br> <span
						class="wd_15"> </span>또한 유상 수리는 고객님의 동의와 수리비 입금 확인 후 수리가 진행됨을
						알려드립니다. <br></td>

				</tr>


			</table>

			<table width="100%">
				<tr>
					<td style="height: 20px;"></td>
				</tr>
				<tr>
					<td colspan="5"></td>
					<td class="ft08_s">Signed by:</td>
					<td style="text-align: right; width: 30px;" rowspan="2"><img
						src="https://f1lab.co.kr:444/wf_ftp/image/stamp.gif" /></td>
				</tr>
				<tr>
					<td colspan="5"></td>
					<td class="ft09_s">대표이사 이장원</td>
				</tr>

			</table>
			<%
				}
			%>
		<%
			cnt++;
			}
		%>

		</td>
		<td></td>
		</tr>
		</table>
		</div>
	</div>
</html>