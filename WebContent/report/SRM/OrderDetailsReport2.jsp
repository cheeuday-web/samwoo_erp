<%-- <%@page import="com.sun.tools.javac.code.Attribute.Array"%> --%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.SRM.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="OrderDetailsService" class="com.report.service.SRM.OrderDetailsService" />

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>
<title>PURCHASE ORDER</title>
<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&display=swap');
body {width:100%; height:100%; margin:0; padding:0; font:12px 'Noto Sans KR', sans-serif, "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
ul li {list-style:none;}
.clear {clear:both;}
.page {  width: 21cm;
  min-height: 29.7cm;
  padding: 1cm;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);}
  
@page {size:A4; margin:0;}
.tit {margin-bottom:0mm;margin-top:8mm;}
.tit h1 {text-align:center;  font-size:30px;  height: 35px; letter-spacing: 0px; width: 100%; margin-bottom:20px;position:relative;clear:both;}
.check_txt ul li{float:left; font-size:12px; width:100%; text-align: center; margin-bottom: 10px;  font-weight:400}

.base_table02 table{border-collapse: collapse;table-layout: fixed;  margin-bottom: 15px; width: 100%;}
.base_table table , .base_table04 table {border-collapse: collapse;table-layout: fixed; margin-bottom: 15px;}
.base_table table , .base_table04 table{border: 1px solid #999;}
.base_table th  , .base_table04 th{border:1px solid #ccc; background:#f3f3f3; padding:5px 5px; letter-spacing: 1px;  text-align: left; vertical-align:middle; font-size:11px;  line-height:12px;  font-weight:400; color:#000;}
.base_table02 th{border:1px solid #ccc; background:#f3f3f3; padding:5px 5px;   text-align: center; vertical-align:middle; font-size:11px;  line-height:12px; height: 20px;  font-weight:400; color:#000;}
.base_table td, .base_table02 td,  .base_table04 td{border:1px solid #ccc; padding:3px 5px; font-size:11px; height: 20px;  line-height:12px; vertical-align:middle;color:#000;font-weight:300;}
.base_table td font {margin-right:15px;}
.base_table04 th {height: 28px !important;}
.base_table th:nth-child(1){width: 800px; }
.base_table th:nth-child(2){width: 800px;}
.alcenter{text-align: center;}
.alright{text-align: right;}
.base_table02 th:nth-child(1){width: 50px;}
.base_table02 th:nth-child(2){width: 70px;}
.base_table02 th:nth-child(3){width: 260px;}
.base_table02 th:nth-child(4){width: 100px;}
.base_table02 th:nth-child(5){width: 120px;}
.base_table02 th:nth-child(6){width: 100px;}
.base_table04 th:nth-child(1){width: 200px;}
.base_table04 td:nth-child(2){width: 100px;}
.base_table04 td:nth-child(3){width: 800px;}
.base_table03 table{width: 100%;}
.base_table03 td:nth-child(1){width: 80%; text-align: right;}
.base_table03 td:nth-child(2){width: 5%; text-align: center;}
.base_table03 td:nth-child(3){width: 15%; text-align: right;}
 h2{font-size: 12px; display: block; padding: 5px 0; font-weight: 400; }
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
h3{ display: block; width:100px;}
.right01 {display: block; float: right; width: 70px; text-align: right; }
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

	ServletContext sc = this.getServletContext();
	OrderDetailsModel mainModel = OrderDetailsService.WMA302_01_MainService(request, sc);  //기본계약
	ArrayList<OrderDetailsModel> subList1 = OrderDetailsService.WMA302_01_SubService(request, sc); //발주내역
%>

  <div class="page">
	<div class="subpage">  

 	<div class="btn no-print-page">
		<a onclick="printDiv('printableArea')"><button>Print</button></a> 
		<!--  <a onclick="exportHtml('PartPurchaseReport')"><button>Excel</button></a> -->
		<a onclick="javascript:self.close()"><button>Close</button></a>
	</div>	
		
  <div class="tit"><h1>PURCHASE ORDER</h1> </div>
    
  <div class="check_txt mg_1p">
        <ul> <li style="text-align: left;list-style:none;">Order No. : <%=mainModel.getPO_NO() %> </li></ul>
</div>
   
    <div class="base_table mg_1p clear">
		<table>
            <tr>
               <th colspan="4">[Basic Contract] :</th> 
            </tr>
              <tr>
                <td>Corporate registration number : <%=mainModel.getBIZ_REG_NO() %> </td>  <td>Corporate registration number : <%=mainModel.getVD_REG_NO() %></td>
            </tr>
            <tr>
                <td>Address : <%=mainModel.getADRESS1() %></td>  <td>Address : <%=mainModel.getADRESS2() %></td>
            </tr>
            <tr>
                <td>The person in charge : <%=mainModel.getUSR_NM() %> </td>  <td>The person in charge : <%=mainModel.getCHR_NM() %></td>
            </tr>
            <tr>
                <td>TEL / FAX : <%=mainModel.getPHONE_NO() %> / <%=mainModel.getFAX_NO1() %></td>  <td>TEL / FAX : <%=mainModel.getPHONE_NO2() %> / <%=mainModel.getFAX_NO2() %></td>
            </tr>
            <tr>
                <td>Placing an order date : <%=mainModel.getPO_CRE_DATE() %></td>  <td>Confirmation obtained an order date :</td>
            </tr>
        </table>
    </div>
	
          <h2> 1. Purchase Order List</h2>




	<div class="base_table02 mg_1p clear">
    
		<table>
             <tr>
               <th>NO</th>  <th> Item Code</th><th>Item name/Descriptio</th>  <th>Q'ty / Unit</th> <th>Unit Price / Amount</th> <th>Due Date</th>
            </tr>
		
		<%
						int pageSize = subList1.size();
						if (pageSize > 16) {
							pageSize = 16;
						}
						for (int q=0; q<pageSize; q++) {
					%>
		
		
			<tr>
                <td class="alcenter" rowspan="2"><%=subList1.get(q).getPO_LNO() %></td>  <td class="alcenter" rowspan="2"><%=subList1.get(q).getITEM_CD() %></td><td><%=subList1.get(q).getITEM_NM() %></td>  <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_PRICE() %>" /></td> <td  class="alcenter" rowspan="2"><%=subList1.get(q).getPLAN_DATE() %></td>
             </tr>
             <tr>
                <td><%=subList1.get(q).getSPEC() %></td>  <td  class="alright" ><%=subList1.get(q).getUNIT_NM() %></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_AMT() %>" /></td> 
             </tr>
                    <c:set var= "CUR" value="<%=subList1.get(q).getCUR() %>" />
          			<c:set var= "itemAmt" value="<%=subList1.get(q).getITEM_AMT() %>" />
          			<c:set var= "MWSKZ_itemAmt" value="<%=subList1.get(q).getMWSKZ_ITEM_AMOUNT() %>" />
					<c:set var= "sumItemAmt" value="${sumItemAmt + itemAmt}" />
					<c:set var= "sumMWSKZ_ItemAmt" value="${sumMWSKZ_ItemAmt + MWSKZ_itemAmt}" />
             

       	<%
						}
					%>
        </table>
		
    <%
		int tSize = 1;
		int emptySize = 0;
		if (subList1.size() > 20) {
			emptySize = subList1.size() % 20;
			
			tSize = subList1.size() / 20;
			tSize = (emptySize > 0) ? tSize + 1 : tSize;
		}
		for (int i=0; i<tSize; i++) {
	%>
								
					<%
						int iRow = 0;
						int dSize = 0;
						if (i == 0) {
							iRow = pageSize;
							dSize = 13 + iRow;
						} else {
							dSize = 13;
							if (i > 0) {
								iRow = (dSize * i) + pageSize;
								dSize = iRow + dSize;
							}
						}

						if (iRow < subList1.size()) {
							
				%>
									<div class="page-divide"></div>
									<div style="padding-top:30px;"></div>
    	<table>
             <tr>
               <th>NO</th>  <th> Item Code</th><th>Item name/Descriptio</th>  <th>Q'ty / Unit</th> <th>Unit Price / Amount</th> <th>Due Date</th>
            </tr>
   							 <%
								}
								for (int q=iRow; q<dSize; q++) {
									if (q < subList1.size()) {
							%>
								<tr>
                <td class="alcenter" rowspan="2"><%=subList1.get(q).getPO_LNO() %></td>  <td class="alcenter" rowspan="2"><%=subList1.get(q).getITEM_CD() %></td><td><%=subList1.get(q).getITEM_NM() %></td>  <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_PRICE() %>" /></td> <td  class="alcenter" rowspan="2"><%=subList1.get(q).getPLAN_DATE() %></td>
             </tr>
             <tr>
                <td><%=subList1.get(q).getSPEC() %></td>  <td  class="alright" ><%=subList1.get(q).getUNIT_NM() %></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_AMT() %>" /></td> 
             </tr>
                    <c:set var= "CUR" value="<%=subList1.get(q).getCUR() %>" />
          			<c:set var= "itemAmt" value="<%=subList1.get(q).getITEM_AMT() %>" />
          			<c:set var= "MWSKZ_itemAmt" value="<%=subList1.get(q).getMWSKZ_ITEM_AMOUNT() %>" />
					<c:set var= "sumItemAmt" value="${sumItemAmt + itemAmt}" />
					<c:set var= "sumMWSKZ_ItemAmt" value="${sumMWSKZ_ItemAmt + MWSKZ_itemAmt}" />
             
             				<%
             				
             				
             				
             				}
								}
							%>							
			</table>
			<%
			}
		%>
    </div>
    </div>
</div>







 <div class="page">
	<div class="subpage">  

    <div class="base_table03 mg_1p clear">
		<table>
           <tr>
               <td>Total Amount</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="${sumItemAmt}" /></td>
            </tr>
            <tr>
                <td>Value Added Tax</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="${sumMWSKZ_ItemAmt+((sumMWSKZ_ItemAmt%1>0.5)?(1-(sumMWSKZ_ItemAmt%1))%1:-(sumMWSKZ_ItemAmt%1))}" /></td>
             </tr>
             <tr>
               <td>Total</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="${sumItemAmt+sumMWSKZ_ItemAmt+((sumMWSKZ_ItemAmt%1>0.5)?(1-(sumMWSKZ_ItemAmt%1))%1:-(sumMWSKZ_ItemAmt%1))}" /></td>
             </tr>
        </table>
    </div>


    
    <div class="base_table04 mg_1p clear">
        <h2> 2. Terms & Condition</h2>
		<table>
		 	<tr>
                <th>1) Incoterms</th>  <td colspan="2"><%=mainModel.getINCOME() %>  </td>
            </tr>
            <tr>
                <th>2) Payment Term</th>  <td colspan="2"><%=mainModel.getDTL_CD_NM() %></td>
            </tr>
            <tr>
                <th>3) Warranty Period</th>  <td colspan="2">2 year Warranty Period</td>
            </tr>
          <tr>
                <th rowspan="4">4) Inspection Method & Restriction</th>  <td rowspan="2">Method :</td> <td >Purchase Order("PO") Items arrive at designated Place of Delievery, some sample
                </td>
            </tr>

            <tr>
                <td>survey of entire quantity of goods. After Inspection, defective iterms will return.</td>
            </tr>
            <tr>
                 <td rowspan="2">estriction :</td><td>Inspection by Bluebird Inc shall not relieve Supplier from its obligations under</td>
            </tr>
            <tr>
                <td>PO or Sales and Purchase Agreement.</td>
            </tr>
        </table>
    </div>


    <div class="base_table mg_1p clear">
       <h2> 3. Special Agreement</h2>
		<table>
            <tr>
                <!-- <td style="line-height: 18px; padding:20px;">
                    ① PO will be applied to transaction between the parties if there's no signed purchase agreement. PO shall prevail against 
                    the purchase agreement. If there is no objection within 2 calendar days from the placing date of PO, the PO is deemed to be accepted. <br>
                    ② If Supplier do not comply with the due date, Bluebird can deduct or charge to Supplier the delay penaly. Delay Penalty is 0.3% of total
                    amount per delay day.Supplier shall take charge of all risk and indemnify Bluebird and the third parties for all demage incurred by Supplier <br>
                    ③ Supplier shall defend, indemnify and hold Bluebird Inc, its affiliates, agents, representatives, resellers, distributors and end-users
                     harmless from and against any and all third party claims, suits, losses, damages (including but not limited to indirect, consequential
                     (including lost profits), incidental, exemplary , special and punitive damages) and liabilities, as well as costs and expenses incurred by
                    infringe the intellectual property rights by using the Products.And Supplier shall take all necessary measures to continue to use theProduct <br>
                    ④ If Supplier requests for a Products price increase after accepting the PO, Supplier shall provide any rational reasons in writing.
                    The price may be applied to a PO 6 months after the date of the parties agreement. <br>
                    ⑤ Supplier shall be responsible Bluebird for any and all damages arising out of the quality problems and shall process any necessary
                    actions within 6 weeks for RMA. All items must be original with sealed pack. Supplier shall guarantee supply for five years. <br>
                    ⑥ The product's EOL shall be notified 6 months in advance and Supplier shall perform its duty to manage inventory, substitutes
                    sourcing and other necessary actions to enable Bluebird to be supplied the Products. <br>
                    ⑦ If various changes occer(4M), the change shall be approved by Bluebird within 1 month. If Supplier delivers unapproved 4M products,
                    Bluebird have the right to return all of such products and Supplier shall be responsible Bluebird for all damages arising out of 4M products
                    Supplier shall bear the 4M TEST cost of Bluebird. Delays related with 4M changes shall be also subject to the Article ② of this PO.  <br>
                    ⑧ Supplier shall liable the other party for any damages, costs, losses and expenses incurred in breach of this PO. <br>
                    ⑨ Bluebird can select private/subcontracting supply for Products, If Bluebird provides some private supply parts on the PO,
                    the PO amount shall be deducted by the supply value of the private supply with management fee. <br>
                    ⑩ Supplier shall guarantee the quality of the private supply material's inventory and shall use its best effort to manage and use
                    the materials. Supplier shall comply with eco-friendly management rules and use the BEMS and submit the hazardous substance test report. <br>
                    ⑪ All disputes, controversies, claims or differences arising out of this PO, or a breach hereof, shall be finally settled by arbitration
                    in Seoul, Korea in accordance with the Arbitration Rules of the Korean Commercial Arbitration Board and under the Laws of Korea. <br>
                    The proceedings of the arbitrarion shall be conducted in the English

                </td> -->
            </tr>
        </table>
 
 
    </div>
    </div>
</div>


</body>
</html>
