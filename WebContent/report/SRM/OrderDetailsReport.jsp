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
<title>발주서</title>
<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');

body {width:100%; height:100%; margin:0; padding:0; font:12px 'Noto Sans KR', sans-serif, "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}.
ul li {list-style:none;}
.clear {clear:both;}
.page {  width: 21cm;
  padding: 1cm;
  height: 100%;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);}
  
@page {size:A4; margin:0;}

.tit {margin-bottom:0mm;margin-top:8mm;}
.tit h1 {text-align:center;  font-size:30px;  height: 35px; letter-spacing: 5px; width: 100%; margin-bottom:20px;position:relative;clear:both;}
.check_txt ul li{float:left; font-size:12px; width:100%; text-align: center; margin-bottom: 10px;  font-weight:400}


.base_table02 table{border-collapse: collapse;table-layout: fixed;  margin-bottom: 15px; width: 100%;}
.base_table table , .base_table04 table {border-collapse: collapse;table-layout: fixed; margin-bottom: 15px;}
.base_table table , .base_table04 table{border: 1px solid #999;}
.base_table th  , .base_table04 th{border:1px solid #ccc; background:#f3f3f3; padding:5px 5px; letter-spacing: 1px;  text-align: left; vertical-align:middle; font-size:11px;  line-height:12px;  font-weight:400; color:#000;}
.base_table02 th{border:1px solid #ccc; background:#f3f3f3; padding:5px 5px;   text-align: center; vertical-align:middle; font-size:11px;  line-height:12px; height: 20px;  font-weight:400; color:#000;}
.base_table td, .base_table02 td,  .base_table04 td{border:1px solid #ccc; padding:3px 5px; font-size:11px; height: 20px;  line-height:12px; vertical-align:middle;color:#000;font-weight:300;}
.base_table td font {margin-right:15px;}
.base_table04 th {height: 28px !important;}

.base_table th:nth-child(1){width: 95px; }
.base_table td:nth-child(2){width: 280px;}
.base_table th:nth-child(3){width: 95px; }
.base_table td:nth-child(4){width: 280px;}
.alcenter{text-align: center;}
.alright{text-align: right;}


.base_table02 th:nth-child(1){width: 50px;}
.base_table02 th:nth-child(2){width: 70px;}
.base_table02 th:nth-child(3){width: 260px;}
.base_table02 th:nth-child(4){width: 100px; }
.base_table02 th:nth-child(5){width: 120px; }
.base_table02 th:nth-child(6){width: 100px; }

.base_table04 th:nth-child(1){width: 160px;}
.base_table04 td:nth-child(2){width: 500px;}
.base_table04 td:nth-child(3){width: 300px;}




.base_table03 table{width: 100%;}

.base_table03 td:nth-child(1){width: 80%; text-align: right;}
.base_table03 td:nth-child(2){width: 5%; text-align: center;}
.base_table03 td:nth-child(3){width: 15%; text-align: right;}


 h2{font-size: 12px; display: block; padding: 5px 0; font-weight: 400; }



.btn {margin: 0 0 10px 0;}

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

.page-divide {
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
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
		<!-- <a onclick="exportHtml('PartPurchaseReport')"><button>엑셀로 저장</button></a> -->
		<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>	
		
  <div class="tit"><h1>발주서</h1> </div>    
  <div class="check_txt mg_1p">
        <ul> <li style="text-align: left; list-style:none;">발주번호 : <%=mainModel.getPO_NO() %> </li></ul>
</div>
   
    <div class="base_table mg_1p clear">
		<table>
            <tr>
               <th colspan="4">기 본 계 약</th> 
            </tr>
            <tr>
                <th>사업자등록번호</th>  <td><%=mainModel.getBIZ_REG_NO() %></td>
                <th>사업자등록번호</th>  <td><%=mainModel.getVD_REG_NO() %></td>
            </tr>
            <tr>
                <th>발주처(갑)</th>  <td><%=mainModel.getORG_NM_LOC() %></td>
                <th>수주처(을)</th>  <td><%=mainModel.getVD_NM_LOC() %></td>
            </tr>
            <tr>
                <th>주 소</th>  <td ><%=mainModel.getADRESS1() %></td>
                <th>주 소</th>  <td><%=mainModel.getADRESS2() %></td>
            </tr>
            <tr>
                <th>담당자</th>  <td><%=mainModel.getUSR_NM() %></td>
                <th>담당자</th>  <td><%=mainModel.getCHR_NM() %></td>
            </tr>
            <tr>
                <th>TEL/FAX</th>  <td><%=mainModel.getPHONE_NO() %> / <%=mainModel.getFAX_NO1() %></td>
                <th>TEL/FAX</th>  <td><%=mainModel.getPHONE_NO2() %> / <%=mainModel.getFAX_NO2() %></td>
            </tr>
            <tr>
                <th>발주일</th>  <td><%=mainModel.getPO_CRE_DATE() %></td>
                <th>발주확인일</th>  <td><%=mainModel.getReceiptDate() %></td>
            </tr>
        </table>
    </div>
	
        <h2> 1. 발주내역</h2>




	<div class="base_table02 mg_1p clear">
    
		<table>
            <tr>
               <th>NO</th>  <th>품목코드</th><th colspan="2">품명 / 규격</th>  <th>수량/단위</th> <th>단가/금액(VAT별도)</th> <th>납기요청일</th>
            </tr>
		
		<%
						int pageSize = subList1.size();
						if (pageSize > 9) {
							pageSize = 9;
						}
						for (int q=0; q<pageSize; q++) {
					%>
		
		
				<tr>
                <td class="alcenter" rowspan="3"><%=subList1.get(q).getPO_LNO() %></td><td class="alcenter" rowspan="3"><%=subList1.get(q).getITEM_CD()%></td><td colspan="2"><%=subList1.get(q).getITEM_NM() %></td>  <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_PRICE() %>" /></td> <td  class="alcenter" rowspan="2"><%=subList1.get(q).getPLAN_DATE() %></td>
             </tr>
             <tr>
                <td colspan="2"><%=subList1.get(q).getSPEC() %></td>  <td  class="alright" ><%=subList1.get(q).getUNIT_NM() %></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_AMT() %>" /></td> 
             </tr>
             <tr> 
                <td  class="alcenter"  width="100px">포장방법</td>  <td colspan="2">포장수량 : <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td>포장방법 : <%=subList1.get(q).getUNIT_NM() %></td> <td>포장단위량 : 1</td> 
            	 					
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
		if (subList1.size() > 13) {
			emptySize = subList1.size() % 13;
			
			tSize = subList1.size() / 13;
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
               <th>NO</th>  <th>품목코드</th><th colspan="2">품명 / 규격</th>  <th>수량/단위</th> <th>단가/금액(VAT별도)</th> <th>납기일</th>
            </tr>
   							 <%
								}
								for (int q=iRow; q<dSize; q++) {
									if (q < subList1.size()) {
							%>
							<tr>
                <td class="alcenter" rowspan="3"><%=subList1.get(q).getPO_LNO() %></td>  <td class="alcenter" rowspan="3"><%=subList1.get(q).getITEM_CD() %></td><td colspan="2"><%=subList1.get(q).getITEM_NM() %></td>  <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_PRICE() %>" /></td> <td  class="alcenter" rowspan="2"><%=subList1.get(q).getPLAN_DATE() %></td>
             </tr>
             <tr>
                <td colspan="2"><%=subList1.get(q).getSPEC() %></td>  <td  class="alright" ><%=subList1.get(q).getUNIT_NM() %></td> <td  class="alright" ><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_AMT() %>" /></td> 
             </tr>
             <tr>
                <td  class="alcenter"  width="100px">포장방법</td>  <td colspan="2">포장수량 : <fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="<%=subList1.get(q).getITEM_QTY() %>" /></td> <td>포장방법 : <%=subList1.get(q).getUNIT_NM() %></td> <td>포장단위량 : 1</td> 
            	 					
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
               <td>합계</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="${sumItemAmt}" /></td>
            </tr>
            <tr>
                <td>부가세</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0" value="${sumMWSKZ_ItemAmt+((sumMWSKZ_ItemAmt%1>0.5)?(1-(sumMWSKZ_ItemAmt%1))%1:-(sumMWSKZ_ItemAmt%1))}" /></td>
             </tr>
             <tr>
                <td>총계</td>  <td>: ${CUR}</td><td><fmt:formatNumber type="number" maxFractionDigits="3" pattern="#,##0.##" value="${sumItemAmt+sumMWSKZ_ItemAmt+((sumMWSKZ_ItemAmt%1>0.5)?(1-(sumMWSKZ_ItemAmt%1))%1:-(sumMWSKZ_ItemAmt%1))}" /></td>
             </tr>
        </table>
    </div>


    
    <div class="base_table04 mg_1p clear">
        <h2> 2. 거래조건</h2>
		<table>
            <tr>
                <th>납기일 및 배송지</th>  <td>납기일 : <%=mainModel.getPLAN_DATE() %></td>
                 <td>배송지 : <%=mainModel.getDTL_CD_NM2() %></td>
            </tr>
            <tr>
                <th>결제일자 및 결제수단                </th>  <td colspan="2"><%=mainModel.getDTL_CD_NM() %></td>
            </tr>
            <tr>
                <th>무상품질보증기간</th>  <td colspan="2">품질보증기간은 납품일로부터 1년으로 하고, 이를 보증하기 위하여 이행(하자)보증보험증권 제출</td>
            </tr>
            <tr>
                <th rowspan="2">(*)목적물등의<br>검사방법 및 시기</th>  <td colspan="2">검사방법 : 지정 배송처에 목적물 도착시 전체물량 중 일부 샘플조사, 검사후 불량품이 있을시 반품</td>
            </tr>
            <tr>
                <td colspan="2">검사시기 : 지정 배송처에 도착 후 3일 이내 검사</td>
            </tr>
            <tr>
                <th rowspan="2">(*)제공내역</th><td colspan="2"></td>
            </tr>
            <tr>
                <td colspan="2"></td>
            </tr>
        </table>
    </div>


    <div class="base_table mg_1p clear">
        <h2> 3. 특약사항</h2>
		<table>
            <tr>
                <!-- <td style="line-height: 22px; padding:20px;">
                    ① 물품 매매계약 미 체결 시 본 발주서가 계약서를 대체하고, 물품 매매계약상의 내용과 본 발주서 내용이 충돌할 경우 본 발주서의 내용이 우선한다. <br>
                    ② "을"이 "갑"의 청약(발주)일로부터 2일 이내에 이의를 제기하지 않는경우, "을"은 "갑"의 청약을 승낙한 것으로 간주한다.<br>
                    ③ "을"이 납기를 준수하지 않는경우, "갑"은 지연일수 1일당 물품대금 총액의 3/1000금액을 결제 대금에서 공제하거나 별도로 변제받을 수 있다.<br>
                     "을"의 납기 지연으로 "갑"이 제3자에게 납품지연에 따른 책임이 추가로 발생하여 전항 지체상금 범위를 초과하는 경우, "갑"은 그 초과하는 금원을
                     결제 대금에서 추가로 공제하거나 청구할 수 있는 등, "을"은 자신의 납기 지연으로 "갑"에게 발생한 관련 손해를 모두 배상하여야 한다.<br>
                    ④ "을"로부터 구매한 물품이 제3자의 지적재산권을 침해하여 "갑", "갑"의 계열사, 대리인 및 기타 "갑"으로부터 해당 물품을 구매하거나 공급받은 자들
                     (이하 "피침해인")에게 권리침해에 따른 이의가 제기되는 경우, "을"은 피침해인을 면책시키고 "을"의 책임과 비용으로 관련 분쟁을 해결하며,
                     피침해인이 입은 손해 전부(특별, 간접 손해 등을 포함하나 이에 한하지 아니함)를 배상하고 물품을 계속 사용할 수 있도록 필요한 모든조치를 취한다<br>
                    ⑤ "을"이 발주서 접수 후 물품의 단가 인상을 요구할 경우 "을"은 합리적인 이유(서면 근거자료 포함)를 제시해야 하며, 단가 인상에 대한 양사 합의 후,
                    6개월 이후 발주분부터 조정된 단가 적용을 협의할 수 있다.<br>
                    ⑥ "을"은 물품에 대해 5년간 공급을 보장해야 하며, 공급 불가시 6개월 이전에 통보해야 하고 "갑"이 물품을 공급받는데 필요한 의무를 다해야 한다.<br>
                    ⑦ "을"은 원자재 품질 문제로 인해 발생하는 의 물류비, 재작업비 등 모든 책임을 져야 하며 RMA 발생 시 발송 후 4주 이내에 처리 완료해야 한다. <br>
                    ⑧ 각종 변경점(4M) 발생 시 납품 최소 30일 전에 "갑"의 서면 승인을 받아야 하며 사전에 "갑"의 승인을 받지 않은 4M 변경 물품
                    납품시 "갑"은 해당 제품을 반품할 수 있고 "을"은 사전 미승인품 납품으로 인해 발생한 "갑"의 손해에 대해 배상해야 한다.<br>
                    4M TEST 비용은 "을"이 부담하며, "갑"의 귀책 사유 없이 4M TEST, 4M 승인 등 4M과 관련하여 발생한 납기 지연도 제3조 제③항의 적용 대상이다.<br>
                    ⑨ 본 발주서에서 정한 지체상금 등 모든 배상과 별도로, 어느 일방의 귀책사유로 인하여 상대방에게 손해가 발생하는 경우
                    귀책 당사자는 상대방의 손해를 모두 배상하여야 한다.<br>
                    ⑩ "갑"은 물품 원자재의 도사급 여부를 결정할 수 있으며, 사급자재의 공급가액 및 관리비를 발주금액에서 차감한다.<br>
                    또한 "을"은 사급자재 보관 및 사용에 따른 품질보증을 하며 해당 자재를 선량한 관리자의 주의의무로써 보관 및 관리한다.<br>
                    ⑪ "을"은 공급 물품에 대해 친환경 관리 규칙을 준수하며 관리를 위해 BEMS 를 사용해야 한다. 또한 유해물질 TEST REPORT를 "갑"에게 제출해야 한다.<br>
                    ⑫ 본 발주서에 규정되어 있지 않아 해석상 이견이 있는 사항은 상호 합의에 의하거나 일반 상관례에 따르기로 하고 상호간의 합의에도 불구하고
                    해결되지 아니하는 경우에는 서울중앙지방법원을 제1심 합의 관할법원으로 지정하여 소송으로 분쟁을 해결하는 것으로 한다.<br>

                </td> -->
            </tr>
        </table>
 
    </div>
    </div>
</div>


</body>
</html>
