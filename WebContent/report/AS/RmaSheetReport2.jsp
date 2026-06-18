<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="RmaSheetService" class="com.report.service.AS.RmaSheetService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>RMA Sheet</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js?ver=0.1"></script>
</head>

<style type="text/css">
body {
	width: 100%;
	height: 100%;
	margin: 0;
	padding: 0;
	font: 12px "Noto Sans KR", Malgun Gothic, Tahoma;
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
	width: 297mm;
	/* height: 210mm; */
	padding: 20mm;
	margin: 15mm auto;
	border: 1px #D3D3D3 solid;
	border-radius: 5px;
	background: white;
	box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

@page {
	size: A4;
	margin: 0;
}

.ttile{
	width: 100%;
	text-align: center;
	font-size: 16px;
	border-top: 2px solid #999;
	border-bottom: 2px solid #999;
	font-family: 'Play', sans-serif;
	margin-top: 5px; font-weight:600;
	padding: 3px 0px; height:40px;
	position: relative;
}

.fl14 {
	line-height: 14px;
}

.fl16 {
	line-height: 16px;
}



.base_table02 table {
	border-collapse: collapse;
	margin-bottom: 5px;
	border: 2px solid #999; width:954px;
}

.base_table02 th {
	border: 1px solid #b3b3b3;
	background-color: #f9ebde;
	padding: 5px;
	text-align: center;
	font-family: 'Play', sans-serif;
	vertical-align: middle;
	font-size: 10px;
	line-height: 10px;
	font-weight: 500;
	color: #000;
}

.base_table02 th:last-child {
	border-right: 2px solid #b3b3b3;
}

.base_table02 td {
	border: 1px solid #b3b3b3;
	padding: 5px;
	font-size: 10px;
	text-align: center;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 400;
}

.base_table02 td:last-child {
	border-right: 2px solid #b3b3b3;
}

.base_table02 td:nth-child(1) {
	width: 20px;
}

.base_table02 td:nth-child(2) {
	width: 50px;
}

.base_table02 td:nth-child(3) {
	width: 50px;
}

.base_table02 td:nth-child(4) {
	width: 50px;
}

.base_table02 td:nth-child(5) {
	width: 50px;
}

.base_table02 td:nth-child(6) {
	width: 110px;
}

.base_table02 td:nth-child(7) {
	width: 80px;
}

.base_table02 td:nth-child(8) {
	width: 150px;
}

.base_table02 td:nth-child(9) {
	width: 60px;
}

.base_table02 td:nth-child(10) {
	width: 60px;
}

.input_v_c input {
	vertical-align: -2px;
}




.fs10 {
	font-size: 10px;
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


@media print {
	/*@page {
	      size: landscape;
	   }*/
	/* html, body {width:297mm; height:209mm;} */
	@page {
		size: landscape;
	}
	.page-divide {
	    page-break-after: always;  
	}
	.no-print-page02 {
		display: none;
	}
	html, body {
		width: 297mm;
		height: 209mm;
	}
	.page {
		width: 297mm;
		height: 209mm;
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

<body>
	<%
		request.setCharacterEncoding("utf-8");
	
		RmaSheetModel mainModel = RmaSheetService.RmaSheetMainService(request);
		if (mainModel.getRmaNo() == null) {
	%>
			<script>
				alert("테이터가 없습니다.");
				window.close();
			</script>
	<%
			return;
		}

	  	ArrayList<RmaSheetModel> subList1 = RmaSheetService.RmaSheetSubService1(request);
	%>

	<div class="page">
	<div class="btn no-print-page">
		<%
			if (request.getParameter("LANG_CD").equals("ko_KR")) {
		%>
			<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
			<a onclick="exportHtml('RmaSheetReport2')"><button>엑셀로 저장</button></a>
			<a onclick="javascript:self.close()"><button>닫기</button></a>
		<%
			} else {
		%>
			<a onclick="printDiv('printableArea')"><button>Print</button></a> 
			<a onclick="exportHtml('RmaSheetReport2')"><button>Convert Excel</button></a>
			<a onclick="javascript:self.close()"><button>Close</button></a>
		<%
			}
		%>
	</div>	
	<div class="subpage">
	 		<table>
			 <tr> <td style="height:15px;" colspan="12"></td> </tr><tr>
			<td><span style="color: #fff;">-</span></td> 
			<td colspan="11">
		<table class="ttile" > <tr> <td style="height:45px; text-align:center;" colspan="11">RMA Request Sheet & Report</td></tr></table>
		
		

					
			<table style="width:100%;" class="fs10"> 
			<tr style="height:15px;"> <td colspan="11"></td></tr>
			<tr>
				 <td style="width:350px;" colspan="4">
				     <span class="wt4"> RMA No.</span>  : <%=mainModel.getRmaNo() %> <br>
	                 <span class="wt4"> Company Name</span>  : <%=mainModel.getCompanyName() %> <br>
	                 <span class="wt4"> Contact Person</span>  : <%=mainModel.getContactPerson() %> <br>
	                 <span class="wt4">  E-Mail Address</span>  : <%=mainModel.getEmail() %> <br>
	                 <span class="wt4"> Telephone Number</span>  : <%=mainModel.getTelNumber() %> <br>
				 </td>
				 <td style="width:400px;vertical-align:top;" colspan="5">
				    <span class="wt3">  County </span>  : <%=mainModel.getCounty() %> <br>
	                <span class="wt3"> Address for Delivery </span>  <span class="wt5">: <%=mainModel.getAddressDelivery() %></span> 
				 </td>
				 <td style="text-align:right; vertical-align:top;" colspan="2">
				 <img src="https://f1lab.co.kr:444/wf_ftp/image/logo.gif" />
				 </td>
			</tr>
			<tr style="height:12px;">
			<td></td>
			</tr>
			</table>
			
			
			
			
	  <%
		  	int tSize = 1;
			int emptySize = 0;
			int pageSize = 12;
			if (subList1.size() > pageSize) {
				emptySize = subList1.size() % pageSize;
				
				tSize = subList1.size() / pageSize;
				tSize = (emptySize > 0) ? tSize + 1 : tSize;
			}
			
			for (int i=0; i<tSize; i++) {
	  %>
				<div class="base_table02">
					<table>
			           <tr>
			             <th style="background-color: #f0d3b9;" colspan="8">CUSTOMER USE ONLY</th>
			             <th style="background-color: #b9c9f0;" colspan="3">BLUEBIRD(OFFICE) USE ONLY</th>
			          </tr>
			          <tr>
			            <th>No.</th>
			            <th>Model</th>
			            <th>Serial No.</th>
			            <th>Warranty</th>
			            <th>OS Language</th>
			            <th>Accessories</th>
			            <th>Description of Problem</th>
			            <th>Please write down If Need Information <br>for Description of Problem</th>
			            <!-- <th style="background-color: #e2e8f7;">Received Date</th> -->
			            <th style="background-color: #e2e8f7;">Defective Part</th>
			            <th style="background-color: #e2e8f7;">Repair Solution</th>
			            <th style="background-color: #e2e8f7;">Repair Cost</th>
			          </tr>
			          	<%
				          	int iRow = 0;
							int dSize = pageSize;
							if (i > 0) {
								iRow = dSize * i;
								
								dSize = dSize * (i+1);
							} 
							
							for (int j=iRow; j<dSize; j++) {
								if (j < subList1.size()) {
						%>
								<tr>
									<td><%=j+1 %></td>
						            <td><%=subList1.get(j).getProdNm() %></td>
						            <td><%=subList1.get(j).getProdSn() %></td>
						            <td><%=subList1.get(j).getWtIo() %></td>
						            <td><%=subList1.get(j).getOsLangNm() %></td>
						            <td><%=subList1.get(j).getAccyNm() %></td>
						            <td><%=subList1.get(j).getMfNm1() %></td>
						            <td><%=subList1.get(j).getRem() %></td>
						            <fmt:parseDate value="<%=subList1.get(j).getRmaRcptDt() %>" var="rmaRcptDt" pattern="yyyyMMdd"/>
						            <%-- <td><fmt:formatDate  value="${rmaRcptDt}" pattern="yyyy/MM/dd"/></td> --%>
						            <td><%=subList1.get(j).getDefectivePart() %></td>
						            <td><%=subList1.get(j).getRepairSolution() %></td>
						            <td><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(j).getRepairCost() %>" /></span></td>
						            
									<c:set var= "reqAmt" value="<%=subList1.get(j).getRepairCost() %>" />
									<c:set var= "sum1" value="${sum1 + reqAmt}" />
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
						            <td>합계</td>
						            <td colspan="8"></td>
						            <td><span class="tr bol"><%=mainModel.getCur() %></span></td>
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
	    
		<table style="width:100%;">
		   <tr>
		     <td colspan="11" style="text-align:right; height:25px;">Bluebird Inc.</td>
		   </tr>
		</table>
		
		
		<table style="width:100%;">
		   <tr>
		     <td colspan="11">
			 1. BlueBird will be paid shipping Cost one way only when repair complete. <br>
	        2. Please fill out the 'Description of Problem' in detail. Otherwise, It will take longer than standard repair time <br>
	        3. Please do not send us any accessories which is not relate with repair service and Bluebird will not have responsible for them if lost.
			</td>
		   </tr>
		</table>
		
		
		
		
	
	      </td>

 </tr>
</table>


	</div>
</body>
</html>