<%-- <%@page import="com.sun.tools.javac.code.Attribute.Array"%> --%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="PartInvoiceService" class="com.report.service.AS.PartInvoiceService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>부품견적서</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>


<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
body {width:100%; height:100%;  margin:0; padding:0; font:11px "Roboto", Tahoma; font-weight: 300;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
.clear {clear:both;}
table tr td {padding:1px; }
table{border-collapse: collapse;}
.page {  width: 21cm;
  min-height: 29.7cm;
  padding: 1cm;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);}
  
  
@page {size:A4; margin:0;}

.subpage {
  padding: 0.5cm;
  /* height: 276mm; */
}


.tit {width:100%;  margin-top:20px;  display: block; height: 70px;}
.title {width:100%; text-align:center; font-size:22px; border-top:1px solid #999; border-bottom:1px solid #999;  padding:2px 0px;  position:relative;}

.tit_left {float: left; width:45%; padding-left: 45px;}

.font01{text-align:left; font-size:11px; line-height: 18px;}
.tit_right {float: right; text-align:right; width:35%; padding-top: 40px; }


.tit_right .font00{width:240px; text-align:right; padding:3px; height:15px; font-size:11px;}
.ft03_s {text-align: left; clear: both; font-size:10px;}
.ft04_s {text-align: left;  margin-left:36px;  border-top: 1px solid #ececec;border-bottom: 1px solid #ececec;}
.ft05_s {text-align: right; margin-bottom: 5px; font-weight: 500; font-size:10px;}
.ft07_s {padding-top: 15px;}

.tit_right .font01{width:250px; text-align:left; padding:3px; height:16px;font-size:10px; font-weight:500; }
.tit_right .font02{width:250px; text-align:left; padding:3px; height:20px;font-size:10px; font-weight:500; }

.base_table02 table {border-collapse: collapse; table-layout: fixed; margin-bottom: 5px; border:1px solid #999;}
.base_table02 th {border:1px solid #b3b3b3; background-color: #f0d3b9; padding:3px; text-align:LEFT;  vertical-align:middle; font-size:10px;  line-height:12px; font-weight:500; color:#000;}
.base_table02 td {border:1px solid #b3b3b3; padding:3px; font-size:10px; text-align:left;  line-height:12px; vertical-align:middle; color:#000; font-weight:300;}

.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1%;}

.tr{text-align: right;}
.bol{display: block;}
.tl{text-align: left;}
.tc{text-align: center;}
.fw6{font-weight: 500;}
.fw5{font-weight: 500;}

.fs10{font-size: 11px;font-family: 'Roboto', sans-serif;}


.logo {position:relative; overflow:visible !important; display: both; }
.logo img {position:absolute; right:3px;margin-top:0px;}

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

.ft10_s{text-align: left;  padding-right: 100px; padding-bottom: 5px; font-size: 12px; border-bottom: 1px solid #999;}
.ft11_s{text-align: right;  padding-bottom: 5px; font-size: 12px; margin-top: 5px;  width:200px; text-align:center; margin-left:360px;}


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

.top{width: 100%; margin-bottom: 10px; padding-top: 10px; line-height: 14px;}
.st01{width: 90px; display: inline-block; font-size: 11px;}
.st02{width: 125px; display: inline-block;}
.ft09{display: block; float: left; width:640px;  line-height: 16px; margin-top: 10px;font-size: 11px;padding: 10px 0px; border-top: 1px solid #ececec;  background-color:#999;
border-bottom: 1px solid #ececec; margin-bottom: 15px;}
</style>
</head>

<body>
<%
  	request.setCharacterEncoding("utf-8");

  	PartInvoiceModel mainModel = PartInvoiceService.PartInvoiceMainService(request);

  	if (mainModel.getPodNo() == null) {		
%>
		<script>alert("테이터가 없습니다."); window.close();</script>
<%
		return;
	}

  	ArrayList<PartInvoiceModel> subList1 = PartInvoiceService.PartInvoiceSubService1(request);
%>
<div class="page">
 	<div class="btn no-print-page">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
		<a onclick="exportHtml('PartInvoiceReport')"><button>엑셀로 저장</button></a>
		<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>	
<div class="subpage">


<table>
			 <tr> <td style="height:15px;" colspan="8"></td> </tr><tr>
			<td><span style="color: #fff;">-</span></td> 
			<td colspan="6">
			
	<table width="100%"><tr><td colspan="6" style="clear: both; text-align: center; font-weight: 700; font-size: 12px; margin-bottom: 20px; font-family: 'Roboto', sans-serif;">Bluebird Inc. <br>Manufacturer of All Linds of Mobilecomputers</td></tr></table>
	<table><tr><td></td></tr></table>
	<table class="fs10" width="100%"><tr>
			<td style="font-family: 'Roboto', sans-serif;" colspan="4">
			ADRS &nbsp;&nbsp;:&nbsp;&nbsp; 3F, 155, Irwon-ro, Gangnam-gu,<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Seoul 06355, Republic of Korea<br>
       TEL &nbsp;&nbsp;:&nbsp;&nbsp; 82 1577 0778 <br>
       FAX &nbsp;&nbsp;: &nbsp;&nbsp;82 2 548 0870
			</td>
			<td colspan="2" style="text-align:right;">
			<img src="https://f1lab.co.kr:444/wf_ftp/image/logo.gif" /> 
			</td>
	</tr></table>
	
	
	<table><tr style="height:20px;"><td></td></tr></table>
	
		<table class="title"><tr>
		  <td colspan="3" style="display: inline-block; width:70%;font-family: 'Roboto', sans-serif; text-align:center; font-size: 18px; font-weight: 500;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Proforma lnvoice&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </td>
		  <td colspan="3" style="display: inline-block;font-family: 'Roboto', sans-serif;  font-size: 12px;width:28%; text-align: right;"> Issuing Data :  <%=mainModel.getPiIssuDtMonthEng() %> ,<%=mainModel.getPiIssuDtDayEng() %>.<%=mainModel.getPiIssuDtYear() %></td>
		</tr></table>

<table><tr style="height:15px;"><td></td></tr></table>


        <table width="100%">
		<tr>
		<td colspan="5">
		        <table><tr>
				<td colspan="5" style="padding-left:25px;">
						<div class="font01"> <span class="st01">▶ Customer :</span>  <span class="fw5"> <%=mainModel.getVdNm() %></span>    </div>
						<div class="font01"> <span class="st01">▶ Pl No.</span>   <span class="fw5"> <%=mainModel.getPiNo() %></span>     </div>
						<div class="font01"> <span class="st01">▶ PO NO.</span>    <span class="fw5"> <%=mainModel.getPoNo() %></span>   </div>
						<div class="font01"> <span class="st01">▶ Manufacturer:</span>  <span class="fw4"> Bluebird Inc.</span>    </div>
						<div class="font01"> &nbsp;&nbsp;&nbsp;&nbsp;</div>

				</td>
				</tr></table>

		</td>
		<td style="text-align:right; font-size:11px;font-family: 'Roboto', sans-serif;"> <%=mainModel.getOrigin() %>
		</td>
		</tr>
		</table>
	
	

	
		 <table width="100%" class="ft03_s" >
		 <tr><td  style="font-family: 'Roboto', sans-serif;" colspan="6"> 
		  In compliance with your esteemed inquiry of mobilecomputers we are pleased to offer you as follow:
		 </td></tr></table>
	
	
	<table><tr style="height:10px;"><td></td></tr></table>
	
	
	    <table colspan="6"  style="height:150px; width:94%;" class="ft04_s">
	    <tr>
	 	<td  style="font-family: 'Roboto', sans-serif;" colspan="6"> 
	     	<span style="color: #fff; height:10px;">-</span>
			<div class="font01"> <span class="st02"> 1. Time of Shipment:</span>  <span class="fw4"> <%=mainModel.getShipDt() %></span>    </div>
			<div class="font01"> <span class="st02"> 2. Delivery to:</span>  <span class="fw4"> <%=mainModel.getDlvrNatNm() %>. <%=mainModel.getDlvrDtlAddr1() %> <%=mainModel.getDlvrDtlAddr2() %></span>     </div>
			<div class="font01"> <span class="st02"> 3. Terms of Price:</span>    <span class="fw4"> <%=mainModel.getIncoCd() %></span>   </div>
			<div class="font01"> <span class="st02"> 4. Purchaser:</span>  <span class="fw4"> <%=mainModel.getReqUsrNm() %></span>    </div>
			<div class="font01"> <span class="st02"> 5. Terms of Payment:</span>  <span class="fw4"> <%=mainModel.getPymtTermNm() %></span>    </div>
			<div class="font01"> <span class="st02"> 6. Time of Validity:</span>  <span class="fw4"> Until <%=mainModel.getValidityMonthEng() %> ,<%=mainModel.getValidityDayEng() %>.<%=mainModel.getValidityYear() %></span>    </div>
			<div class="font01"><span class="st02">7. Packing: </span>  <span class="fw4"> <%=mainModel.getPacking() %></span>    </div>
			<span style="color: #fff; height:10px;">-</span>
		</td>
		</tr></table>
		
		
		
		
		
		
		<table><tr style="height:15px;"><td></td></tr></table>
		
		
		
		


	


    <div style="display: block; width:35px; height: 10px;  margin-top: 0px; font-size: 14px; font-weight: 500;">NB</div>



         <table style="width:94%; line-height:16px;" class="ft04_s">
	    <tr>
	 	<td  style="font-family: 'Roboto', sans-serif;" colspan="6"> 
		<span style="color: #fff; height:10px;">-</span>
		<div class="font01"> a) This offer does not cover risk due to cause beyond our control after <br>
        &nbsp;&nbsp;&nbsp;  the goods have been delivered and the notification there of has been made. <br>
        b) Delivery is subject to delay caused directly or indirectly by war,strike,or <br>
        &nbsp;&nbsp;&nbsp;  other causes beyond our control <br>
        C)Bank information on T/T <br>
         1) NAME : Kookmin Bank Apgujeong - Seo Branch <br>
         2) Address : 833, Nonhyeon-ro, Gangnam-gu, Seoul, Korea  <br>
         3) Account No : 112668-05-100079 <br>
         4) Swift Code : CZNBKRSE</div>
<span style="color: #fff; height:10px;">-</span>
		</td>
		</tr></table>
		
       <table><tr style="height:15px;"><td></td></tr></table>
	   
	   
	   <div class="base_table02">
	  
		<table width="100%" style="table-layout: fixed;">
		 <div class="ft05_s"><%=mainModel.getCur() %> / Unit</div>
        <tr style="font-family: 'Roboto', sans-serif;" >
            <th width="12%">META Code</th>
            <th width="12%">Part No&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="42%">Description of Goods &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  </th>
            <th width="10%">Q'ty&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="10%">Price &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="14%">Amount&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
          </tr>
          <tr  style="font-family: 'Roboto', sans-serif;" >
            <td colspan="3"> <span class="fw6"><%=mainModel.getPoNo() %></span> </td>
            <td></td>
            <td> <span class="tr bol"></span></td>
            <td style="text-align:right;"><span class="tr bol"><%=mainModel.getIncoCd() %></span></td>
          </tr>
		<%
			int pageSize = subList1.size();
			if (pageSize > 18) {
				pageSize = 18;
			}
			for (int i=0; i<pageSize; i++) {
		%>          
          	<tr style="font-family: 'Roboto', sans-serif;" >
	          	<td><%=subList1.get(i).getReqItemCd() %></td>
	            <td><%=subList1.get(i).getItemCd() %></td>
	            <td><%=subList1.get(i).getItemNm() %></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(i).getQty() %>"/></span></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(i).getPrice() %>"/></span></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(i).getAmt() %>"/></span></td>
            </tr>
	<%
				if (pageSize == subList1.size()) {
					if (i == pageSize-1) {
			%>            
          <tr>
            <td  style="font-family: 'Roboto', sans-serif;" > <span class="fw6"> TOTAL</span> </td>
            <td   style="font-family: 'Roboto', sans-serif;" colspan="4"></td>
            <td style="text-align:right;font-family: 'Roboto', sans-serif;"><span class="fw6 tr bol"> <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(0).getTotal() %>"/></span></td>
          </tr>
		<%
					}
				}
			}
		%>
        </table>
    </div>
    
		<%
			if (pageSize == subList1.size()) {
		%>

		<%
				if (pageSize > 7) { //7개 이하일 경우, 사인 부분을 다음페이지로 넘길 필요가 없어서 이 조건을 추가함.
		%>
			<div class="page-divide"></div>
		<%
				}
		%>
		
		
		
			<table><tr style="height:30px;"><td></td></tr></table>
			
			<table style="height:60px;" width="100%">
			<tr>
			<td></td><td></td><td></td><td></td>
			<td height="60px" colspan="2" style="text-align:right;">   <img src="https://f1lab.co.kr:444/wf_ftp/image/sign_bluebird.png" />	 </td></tr>
			</table>
				

			<table>
			<tr><td></td></tr> <tr><td></td></tr> <tr><td></td></tr><tr><td></td></tr>
			</table>

			
			
			
			<table width="100%">
			<tr>
			<td width="400px"></td><td></td><td></td>
			<td style="font-family: 'Roboto', sans-serif;"  width="200px" colspan="3" class="ft10_s">  Signed by : 	 </td></tr>
			</table>
		
		    <table width="100%">
			<tr>
			<td width="400px"></td><td></td><td></td>
			<td  style="font-family: 'Roboto', sans-serif;"  width="250px" colspan="3" class="ft11_s">Bluebird Inc. </td></tr>
			</table>
			
			
			
			
	   </td>
  <td><span style="color:#fff;">-</span></td>
 </tr>
</table>

	      
	
	
		<%
				return;
			}
		%>			
    
			<div class="page-divide"></div>
			<div style="padding-top:30px;"></div>    
		<%
			int tSize = 1;
			int emptySize = 0;
			if (subList1.size() > 55) {
				emptySize = subList1.size() % 55;
				
				tSize = subList1.size() / 55;
				tSize = (emptySize > 0) ? tSize + 1 : tSize;
			}
			
			for (int i=0; i<tSize; i++) {
		%>			
	   <div class="base_table02">
		<table width="100%" style="table-layout: fixed;">
        <tr style="font-family: 'Roboto', sans-serif;" >
            <th width="12%">META Code</th>
            <th width="12%">Part No&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="42%">Description of Goods &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  </th>
            <th width="10%">Q'ty&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="10%">Price &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
            <th width="14%">Amount&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
          </tr>
		<%
				int iRow = 0;
				int dSize = 0;
				if (i == 0) {
					iRow = pageSize;
					dSize = 55 + iRow;
				} else {
					dSize = 55;
					if (i > 0) {
						iRow = (dSize * i) + pageSize;
						dSize = iRow + dSize;
					}
				}
				
				for (int j=iRow; j<dSize; j++) {
					if (j < subList1.size()) {
		%>          
          	<tr>
	          	<td><%=subList1.get(j).getReqItemCd() %></td>
	            <td><%=subList1.get(j).getItemCd() %></td>
	            <td><%=subList1.get(j).getItemNm() %></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(j).getQty() %>"/></span></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(j).getPrice() %>"/></span></td>
	            <td style="text-align:right;"><span class="tr bol"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(j).getAmt() %>"/></span></td>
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
	           <td> <span class="fw6"> TOTAL</span> </td>
	           <td></td>
	           <td></td>
	           <td></td>
	           <td></td>
	           <td style="text-align:right;"><span class="fw6 tr bol"> <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=subList1.get(0).getTotal() %>"/></span></td>
	         </tr>
		<%
				}
		%>		

				</table>
			</div>
		<%
			}
		%>
		
		
			<table><tr style="height:30px;"><td></td></tr></table>
			
			<table style="height:60px;" width="100%">
			<tr>
			<td></td><td></td><td></td><td></td>
			<td height="60px" colspan="2" style="text-align:right;">   <img src="https://f1lab.co.kr:444/wf_ftp/image/sign_bluebird.png" />	 </td></tr>
			</table>
				

			<table>
			<tr><td></td></tr> <tr><td></td></tr> <tr><td></td></tr><tr><td></td></tr>
			</table>

			
			
			
			<table width="100%">
			<tr>
			<td width="400px"></td><td></td><td></td>
			<td style="font-family: 'Roboto', sans-serif;"  width="200px" colspan="3" class="ft10_s">  Signed by : 	 </td></tr>
			</table>
		
		    <table width="100%">
			<tr>
			<td width="400px"></td><td></td><td></td>
			<td  style="font-family: 'Roboto', sans-serif;"  width="250px" colspan="3" class="ft11_s">Bluebird Inc. </td></tr>
			</table>



 <td><span style="color:#fff;">-</span></td>
 </tr>
</table>


</div>

</body>
</html>
