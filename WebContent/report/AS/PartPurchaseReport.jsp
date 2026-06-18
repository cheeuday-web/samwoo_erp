<%-- <%@page import="com.sun.tools.javac.code.Attribute.Array"%> --%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.AS.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="PartPurchaseService" class="com.report.service.AS.PartPurchaseService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>구매요청서</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>
<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;900&display=swap');
body {width:100%; height:100%;  margin:0; padding:0; font:12px "Roboto", Tahoma; font-weight: 300;}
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
  padding: 1cm 0.5cm;
  height: 276mm;
}


.tit {width:100%;  margin-top:20px;  display: block; height: 70px;}
.title {width:100%; text-align:center; font-size:22px; border-top:1px solid #999; border-bottom:1px solid #999;  margin-top:5px; padding:2px 0px; margin-bottom:10px; position:relative;}

.tit_left {float: left; width:45%; padding-left: 45px;}

.font01{text-align:left;  font-size:12px; line-height: 18px;}
.tit_right {float: right; text-align:right; width:35%; padding-top: 40px; }


.tit_right .font00{width:240px; text-align:right; padding:3px; height:15px; font-size:10px;}
.ft03_s {text-align: left; clear: both; margin-bottom: 10px; margin-top: 20px;}
.ft04_s {text-align: left; margin-bottom: 5px; margin-left:36px; padding: 5px 0px; border-top: 1px solid #ececec;border-bottom: 1px solid #ececec;}
.ft05_s {text-align: right; margin-bottom: 5px; font-weight: 600;}
.ft07_s {padding-top: 15px;}

.tit_right .font01{width:250px; text-align:left; padding:3px; height:16px;font-size:10px; font-weight:600; }
.tit_right .font02{width:250px; text-align:left; padding:3px; height:20px;font-size:10px; font-weight:600; }


.base_table01 th:nth-child(1){width: 100px;}
.base_table01 th:nth-child(2){width: 100px;}
.base_table01 th:nth-child(3){width: 280px;}
.base_table01 th:nth-child(4){width: 50px;}
.base_table01 th:nth-child(5){width: 80px;}
.base_table01 th:nth-child(6){width: 80px;}

.base_table02 ,.base_table03{ margin-top:30px;}


.base_table02 table, .base_table01 table, .base_table02 table {border-collapse: collapse; table-layout: fixed; margin-bottom: 5px; border:1px solid #999;}
.base_table02 th,.base_table01 th,.base_table03 th  {border:1px solid #b3b3b3; background-color: #f7f7f7; padding:5px 10px; height:24px; text-align:center;  vertical-align:middle; font-size:11px;  line-height:16px; font-weight:500; color:#000;}
.base_table01 td, .base_table03 td {border:1px solid #b3b3b3;padding:4px 10px; font-size:11px; text-align:center;height:24px;  line-height:12px; vertical-align:middle; color:#000; font-weight:300;}
.base_table02 td{border:1px solid #b3b3b3;padding:4px 10px; font-size:11px; text-align:left;height:24px;  line-height:16px; vertical-align:middle; color:#000; font-weight:300;}


.base_table01 th:nth-child(1){width: 150px;}
.base_table01 th:nth-child(2){width: 300px;}


.base_table02 th:nth-child(1){width: 500px; text-align: left !important;}
.base_table02 th:nth-child(2){width: 500px;text-align: left !important;}
.base_table02 td:nth-child(1){width: 500px; text-align: left !important; vertical-align:top;}
.base_table02 td:nth-child(2){width: 500px;text-align: left !important; vertical-align:top;}




.base_table03 td:nth-child(1){text-align: left !important;}
.base_table03 td:nth-child(2){text-align: left !important;}
.base_table03 td:nth-child(3){text-align: right !important; vertical-align:middle;}
.base_table03 td:nth-child(4){text-align: right !important; vertical-align:middle;}
.base_table03 td:nth-child(5){text-align: right !important; vertical-align:middle;}


.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1%;}

.tr{text-align: right;}
.bol{display: block;}
.tl{text-align: left;}
.tc{text-align: center;}
.fw6{font-weight: 600;}
.fw4{font-weight: 400;}

.fw5{font-weight: 500;}
.fs12{font-size: 12px;}

.fs10{font-size: 11px;}
.fs16{font-size: 16px;}

.lh18{line-height: 20px;}

.ft08_s{ text-align: right; padding-right:125px; padding-bottom: 10px; font-size: 14px;  font-weight: 500; margin-top: 25px;}
.ft09_s{ text-align: right; padding-right:150px; padding-bottom: 20px; font-size: 12px; }
.ft10_s{text-align: right; padding-right: 130px; padding-bottom: 5px; font-size: 12px; margin-top: 20px;  border-bottom: 1px solid #999;  width: 280px; text-align: left; margin-left: 400px;}
.ft11_s{text-align: right;  padding-bottom: 5px; font-size: 12px; margin-top: 5px;  width: 250px; text-align:center; margin-left:360px;}

.logo {position:relative; overflow:visible !important; display: both; }
.logo img {position:absolute; right:3px;margin-top:0px;}

.foot04 {/* position:absolute; top:1140px;  */font-size:12px; font-weight: 500; margin-left: 330px;}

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
.top{clear: both;}
.top_left{width: 50%; margin-top: -10px; /* margin-bottom: 10px; */ float: left; /* padding-top: 10px; */ line-height: 140%; font-size: 13px;}
.top_right{width: 50%; margin-bottom: 10px; float: left;padding-top: 10px; line-height: 14px;}
h2{margin-bottom: 20px; text-align: center; font-size: 25px;}

.st01{width: 90px; display: inline-block; font-size: 12px;}
.st02{width: 125px; display: inline-block;}
.ft09{display: block; float: left; width:640px; height: 135px; line-height: 16px; margin-top: 10px;font-size: 11px;padding: 5px 0px; border-top: 1px solid #ececec; 
border-bottom: 1px solid #ececec; margin-bottom: 15px;}
</style>


</head>

<body>
<%
  	request.setCharacterEncoding("utf-8");

  	PartPurchaseModel mainModel = PartPurchaseService.PartPurchaseMainService(request);
  	
  	/*
  	 * 반품여부에 따라 표현이 달라진다.
  	 * 반품여부가 Y일 경우, '반품'에 맞게 금액을 마이너스처리, 제목에 Returned를 붙인다.
  	 */
  	//System.out.println("returnYn: " + request.getParameter("RETURN_YN")); //반품여부
  	String returnYn = request.getParameter("RETURN_YN");
  	request.setAttribute("returnYn", request.getParameter("RETURN_YN")); //하단의 jstl로 활용함.

  	if (mainModel.getPodNo() == null) {		
%>
		<script>alert("테이터가 없습니다."); window.close();</script>
<%
		return;
	}
	
  	ArrayList<PartPurchaseModel> subList1 = PartPurchaseService.PartPurchaseSubService1(request);
  	if (returnYn.equals("Y")) { //부품반품신청일 경우 수치를 마이너스로 일괄 변경한다.
  		
	  	for (PartPurchaseModel tmpModel : subList1) {
	  		tmpModel.setQty((Double.parseDouble(tmpModel.getQty()) == 0 ? "" : "-") + tmpModel.getQty()); //밑에 렌더될때 숫자로 변환됨.
	  		tmpModel.setDiscPrice((Double.parseDouble(tmpModel.getDiscPrice()) == 0 ? "" : "-") + tmpModel.getDiscPrice());
	  		tmpModel.setAmt((Double.parseDouble(tmpModel.getAmt()) == 0 ? "" : "-") + tmpModel.getAmt());
	  	}
  	}
  	//request.setAttribute("subList1", subList1); //<forEach>에 사용
  	
  	Double total = 0.0;
  	for (PartPurchaseModel tmpModel : subList1) {
  		total += Double.parseDouble(tmpModel.getAmt()); //부품반품신청에 의해 '-'가 붙어있다면, Double.parseDouble()으로 음수로 변환됨.
  	}
  	
	int tSize = 1;
	int emptySize = 0;
	if (subList1.size() > 25) {
		emptySize = subList1.size() % 25;
		
		tSize = subList1.size() / 25;
		tSize = (emptySize > 0) ? tSize + 1 : tSize;
	} 
	
	for (int i=0; i<tSize; i++) {  	
%>
<div class="page">

<%
	if (i == 0) {
%>
 	<div class="btn no-print-page">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
		<a onclick="exportHtml('PartPurchaseReport')"><button>엑셀로 저장</button></a>
		<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>	
<%
	}
%>
<div class="subpage">


		
		
		
		
		
	<table>
	<tr><td height="15px"></td> </tr>
		<tr> 
		<td><span style="color: #fff;">----</span></td> 
		<td colspan="6">
		

	
          <table class="top">
		    <tr> <td style="mso-number-format:\@" colspan="2">
			                
							 	
								<%=mainModel.getReqDlvrVdNm() %><br>
								<%=mainModel.getReqDlvrDtlAddr1() %><br>
								<%=mainModel.getReqDlvrDtlAddr2() %><br>
								<%=mainModel.getReqPostNo() %><br>
								<%=mainModel.getReqUsrNm() %><br>
								<%=mainModel.getReqDlvrPhoneNo() %><br>
							
							 
							<table><tr><td></td></tr></table>

							
							
							 				
									<%
												if (mainModel.getToUseYn().equals("Y")) { //부품신청의 Bill to Information을 사용할 경우, 표시한다.
									%>            
												<div class="top_left fs12 lh18" style="margin-top: 10px;">  
													Bill To&nbsp;:<br>
													<%=mainModel.getToDlvrVdNm() %><br>
													<%=mainModel.getToDlvrDtlAddr1() %><br>
													Zipcode&nbsp;:&nbsp;<%=mainModel.getDlvrPostNo() %>, Country <%=mainModel.getToDlvrNatNm() %>
												</div>
									<%
												}
									%>
						    

                      </td>
                      <td  style="vertical-align:top;" colspan="4">
						
							<c:if test="${returnYn eq 'N' }"><h2> Purchase Order </h2></c:if>
							<c:if test="${returnYn eq 'Y' }"><h2> Returned Purchase Order </h2></c:if>  
						  
							  <table class="base_table01">
								  <tr>
									  <th colspan="2">Date</th>
									  <th colspan="2">P.O. N.o</th>
									</tr>
									<tr>
									  <td colspan="2"><%=mainModel.getPoDtMonthEng() %> ,<%=mainModel.getPoDtDayEng() %>.<%=mainModel.getPoDtYear() %></td>
									  <td colspan="2"><%=mainModel.getPoNo() %></td>
									</tr>
								  </table>
							  
							  
                               <table><tr style="height:15px;"><td></td></tr></table>
							   
							   
								<table class="base_table01">
									<tr>
										<th colspan="2">Delivery Terms</th>
										<th colspan="2">  &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Payment Terms  &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp;</th>
									  </tr>
									  <tr>
										<td colspan="2"><%=mainModel.getIncoNm() %></td>
										<c:if test="${returnYn eq 'N' }"><td colspan="2"><%=mainModel.getPymtTermNm() %></td></c:if>
										<c:if test="${returnYn eq 'Y' }"><td colspan="2"></td></c:if>
									  </tr>
								</table>
								
								
				</td></tr></table>
	
	
     	    <table><tr><td></td></tr></table>
			
			
			
		<table class="base_table02">
          <tr>
            <th colspan="2">Vendor</th>
            <c:if test="${returnYn eq 'N' }"><th colspan="4">Ship To</th></c:if>
            <c:if test="${returnYn eq 'Y' }"><th colspan="4">Ship From</th></c:if>            
          </tr>
          <tr>
            <td colspan="2">Bluebird Inc. <br>
              3F, 115, Irwon-ro, Gangnam-gu, <br>
              Seoul 06355, Republic of Korea<br>
              82 1577 0778<br>
              82 2 548 0870
            </td>
            <td style="mso-number-format:\@" colspan="4"><%=mainModel.getDlvrVdNm() %><br>
                <%=mainModel.getDlvrDtlAddr1() %><br>
                <%=mainModel.getDlvrDtlAddr2() %><br>
                <%=mainModel.getDlvrPostNo() %><br>
                <%=mainModel.getDlvrRecvNm() %><br>
                <%=mainModel.getDlvrPhoneNo() %><br>
          </tr>
        </table>

       <table><tr style="height:15px;"><td></td></tr></table>



	 
      <table class="base_table03" width="100%">
          <tr>
              <th style="text-align:center;" width="12%">Item</th>
              <th style="text-align:center;" colspan="2" width="51%">Description</th>
              <th width="12%">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Qty &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
              <th width="12%">Unit Price</th>
              <th width="13%">Amount</th>
         </tr>
<%
			int iRow = 0;
			int dSize = 25;
			if (i > 0) {
				iRow = dSize * i;
				
				dSize = dSize * (i+1);
			} 

			for (int j=iRow; j<dSize; j++) {
				if (j < subList1.size()) {
					PartPurchaseModel  tmpModel = subList1.get(j);
%>         

				<tr>
		              <td><%=tmpModel.getReqItemCd() %></td>
		              <td colspan="2" ><%=tmpModel.getItemNm() %></td>
		              <td style="text-align:right;"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=tmpModel.getQty() %>"/></td>
		              <td style="text-align:right;"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=tmpModel.getDiscPrice() %>"/></td>
		              <td style="text-align:right;"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=tmpModel.getAmt() %>"/></td>					
				</tr>
<%
				}
			}
			
			if (i == tSize-1) {
%>         
          <tr>
			  
			    
				  <td style="text-align:left; font-weight:600; font-size:12px;" colspan="4">Total</td>
				  <td colspan="2">
				  
						  <table style="border:none; width:100%;"><tr>
						  
						  <td style="border:none; text-align:left !important; width:20%;"><%=mainModel.getCur() %></td>
						  <td style="border:none; text-align:right !important; width:80%; ">
						  <span style="display:block; font-size:12px; font-weight:600;" width="100%"><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.00" value="<%=total %>"/></span></td>
						  </tr></table>

				 </td>
				 
            
          </tr>
<%
			}
%>
     </table>
	 
	 
	 
	 
	 
   <table>
   
   
   <tr style="height:15px;"><td></td></tr></table>
   
	<%-- <footer>
    	<div class="foot04"> <%=i+1 %> / <%=tSize %></div>
  	</footer> --%>
   		
		
		
		
		<td><span style="color: #fff;">-</span></td> 
		</tr></table>
</div>




	<%
		}
	%>
</body>
</html>
