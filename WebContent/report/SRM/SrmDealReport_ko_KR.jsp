<%-- <%@page import="com.sun.tools.javac.code.Attribute.Array"%> --%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.SRM.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="SrmDealService" class="com.report.service.SRM.SrmDealService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>거래명세표</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>
<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');


body {width:100%; height:100%; margin:0; padding:0; font:12px 'Noto Sans KR', sans-serif, "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
ul li {list-style:none;}
.clear {clear:both;}
.page {width: 21cm;
  min-height: 29.7cm;
  padding: 1cm;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);}
  
@page {size:A4; margin:0;}

.check_txt ul li{float:left; font-size:11px; width:100%; text-align: center; margin-bottom: 10px; color: red; font-weight:400}

.base_table02{overflow:hidden; position: relative; }

/* .base_table03{display:fixed; top:879px; position: absolute;} */
.base_table table, .base_table02 table, .base_table03 table {border-collapse: collapse;table-layout: fixed;}
.base_table table, .base_table02 table {margin-bottom: 15px;}
.base_table th, .base_table02 th, .base_table03 th{border:1px solid #ccc; background:#f4f3ee; padding:5px;  vertical-align:middle; font-size:11px;  line-height:16px;  font-weight:400; color:#000;}
.base_table td, .base_table02 td, .base_table03 td {border:1px solid #ccc; padding:5px 2px; font-size:11px;  line-height:14px; vertical-align:middle;color:#000;font-weight:300;}
.base_table td font {margin-right:15px;}

.base_table th {text-align: center;}
.base_table td {text-align: center;}

.base_table02 td,.base_table03 td {text-align: center;}

.base_table02 td:nth-child(4){text-align:left;}
.base_table02 td:nth-child(5){text-align:right;}
.base_table02 td:nth-child(6){text-align:right;}
.base_table02 td:nth-child(7){text-align:right;}
/* .base_table02 td:nth-child(8){text-align:right;} */

.ttype01 {font-weight: 600; font-size: 14px;}
.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1mm;}
.bg_g {background:#e3e3e3;}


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
.title{display: block; font-size:24px; color:#000; font-weight:600; }
.s_title{display: block; font-size:15px; color:#000; font-weight:600; }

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
  	SrmDealModel mainModel = SrmDealService.SrmDealMainService(request, sc); 

  	if (mainModel.getArNo() == null) {		
%>
		<script>alert("테이터가 없습니다."); window.close();</script>
<%
		return; 
	}

  	ArrayList<SrmDealModel> subList1 = SrmDealService.SrmDealSubService1(request, sc);
  	
  	for (int pageCnt = 0; pageCnt < 2; pageCnt++) {
  		
  		int firstPageRowSize = 9;
  		int otherPageRowSize = 12;

  		int tSize = 1; 		//페이지 수
  		int emptySize = 0; 	//마지막 페이지의 빈row 수
  		if (subList1.size() > firstPageRowSize) {
  			emptySize = (subList1.size() - firstPageRowSize) % otherPageRowSize;
  			
			tSize = (subList1.size() - firstPageRowSize) / otherPageRowSize + 1;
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
		<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>	

    <div class="base_table mg_1p clear">
		<div style="text-align:right">페이지: <%=i+1 %> of <%=tSize %></div>
		<table>
            <tr>
               <th width="30px" rowspan="6">공<br><br>급<br><br>자</th>
               <td>등록 번호</td>
               <td colspan="3"> <span class="ttype01"><%=mainModel.getBizRegNo() %></span>   </td>
               <td colspan="2" rowspan="3"> <span class="title"> 거래명세표</span></td>
               <th width="30px" rowspan="6">공<br>급<br>받<br>는<br>자</th>
               <td>등록번호</td><td colspan="3"><%=mainModel.getOrgBusNo() %></td>
            </tr>

            <tr>
               <td>상호</td>
               <td><%=mainModel.getVdNm() %></td>
               <td>이름</td>
               <td><%=mainModel.getReqNm() %></td>
               <td rowspan="2">상호</td>
               <td rowspan="2"><%=mainModel.getOrgNm() %></td>
               <td rowspan="2">이름</td>
               <td rowspan="2"><%=mainModel.getOrgRepNm() %></td>
            </tr>
           <tr>
               <td>업체코드</td>
               <td colspan="3" style="font-weight:bold;font-size:13px;"><%=mainModel.getVdCd() %></td>
            </tr>
            <tr>
               <td>주소</td>
               <td colspan="3"><%=mainModel.getPostNo() %> <%=mainModel.getDtlAddr1() %> <%=mainModel.getDtlAdd2() %></td>
               <td colspan="2"> <span class="s_title"><%=pageCnt == 0 ? "(공급받는 자 보관용)" : "(공급자 보관용)"%> </span></td>
               <td>납품서<br>주소</td>
               <td colspan="3"><%=mainModel.getOrgRepAddr() %></td>
            </tr>
            <tr>
               <td width="50px">업태</td>
               <td width="90px"><%=mainModel.getBos() %></td>
               <td width="30px">종목</td>
               <td width="90px"><%=mainModel.getTob() %></td>
               <td width="50px">납품일자</td>
               <td width="90px"><%=mainModel.getArDate() %></td>
               <td width="50px">업태</td>
               <td width="90px"><%=mainModel.getOrgRepBos() %></td>
               <td width="30px">종목</td>
               <td width="90px"><%=mainModel.getOrgRepTob() %></td>
            <tr>
               <td>TEL</td>
               <td><%=mainModel.getPhoneNo() %></td>
               <td>팩스</td>
               <td><%=mainModel.getFaxNo() %></td>
               <td>납품서<br> 번호</td>
               <td><%=mainModel.getArNo() %></td>
               <td>TEL</td>
               <td><%=mainModel.getOrgRepTel() %></td>
               <td>팩스</td>
               <td><%=mainModel.getOrgRepFax() %></td>
            </tr>
        </table>
    </div>
<%
			}
%>	
    
    <div class="base_table02 mg_1p clear">
		<table width="100%" style="table-layout: fixed; word-break: break-all;">
            <tr>
               <th width="5%">No</th>  
               <th width="10%">발주번호</th> 
               <th width="9%">CODE NO.</th>
               <th width="15%">물품명</th>
               <!-- <th width="18%">규격</th> -->
               <th width="7%">수량</th>
               <th width="11%">단가</th>
               <th width="11%">금액</th>
               <th width="10%">납품요청일</th>
               <th width="5%">납품창고</th>
               <th width="5%">PO유형</th>
               <th width="6%">요청자</th>
               <th width="6%">발주자</th>
            </tr>
<%

			int iRow = 0;
			int dSize = i == 0 ? firstPageRowSize : otherPageRowSize;
			if (i > 0) {
				iRow = dSize * (i-1) + firstPageRowSize; // i=0:firstPageRowSize
				
				dSize = dSize * (i) + firstPageRowSize;
			}
			
			for (int j = iRow; j < dSize; j++) {
				
				if (j < subList1.size()) {
%>
            <tr>
                <td><%=j+1 %></td> 
                <td><%=subList1.get(j).getSapPoNo() %><br><%=subList1.get(j).getSapPoLNo() %></td>
                <%
                	if (subList1.get(j).getCodeNo().equals(subList1.get(j).getEmatn())) {
                %>
                	<td><%=subList1.get(j).getCodeNo() %></td>
                <% 
                	} else {
                %>
                	<td><%=subList1.get(j).getCodeNo() %><br><%=subList1.get(j).getEmatn() %></td>
                <%
               		}
                %>
                <td style="height:53px;"><%=subList1.get(j).getItemNm() %></td>  
                <%-- <td style="overflow: hidden; text-overflow: ellipsis;"><div style='height:53px'><%=subList1.get(j).getSpec() %></div></td> --%>
                <td><fmt:formatNumber type="number" pattern="#,##0.00" value="<%=subList1.get(j).getReqArQty() %>" /><br><%=subList1.get(j).getUnitCd() %></td>  
                <%
                	if (subList1.get(j).getIdnlfFalg().equals("1")) {
                %>
		                <td><fmt:formatNumber type="number" pattern="#,##0.00" value="<%=subList1.get(j).getItemPrice() %>" /></td> 
		                <td><fmt:formatNumber type="number" pattern="#,##0.00" value="<%=subList1.get(j).getReqItemAmt() %>" /><br><%=mainModel.getCur() %></td>
                <%
                	} else {
                %>
		                <!--<td></td> 
		                <td></td> -->
                <%
                	}
                %>
                <td><%=subList1.get(j).getRdDate() %></td> 
                <td><%=subList1.get(j).getLgort() %></td> 
                <td><%=subList1.get(j).getKnttp() %></td> 
                <td><%=subList1.get(j).getAfnam() %></td> 
                <td><%=subList1.get(j).getEknam() %></td> 
            </tr>
<%				
				} else {
%>
            <tr>
                <td style="height:53px;"></td> 
                <td></td>
                <td></td>  
                <td></td>  
                <!-- <td>&nbsp;<br>&nbsp;<br>&nbsp;<br>&nbsp;<br></td>   -->
                <!-- <td>1<br>2<br>3</td> -->
                <td></td> 
                <td></td> 
                <td></td>
                <td></td> 
                <td></td> 
                <td></td> 
                <td></td> 
                <td></td> 
            </tr>
<%
				}
			}
%>
        </table>
    </div>



    <div class="base_table03 clear">
		<table>
            <tr>
               <td style="text-align:left; height:60px;vertical-align:top; padding:10px;" colspan="11">비고</td>
            </tr>
            <tr>
                <td width="30px" rowspan="2">고<br>객<br>안<br>내<br>실</td>
                <td height="70px" width="80px">   </td>
                <td width="30px" rowspan="2">인<br>수<br>자</td>  
                <td width="80px">   </td>
                <td width="30px" rowspan="2">부<br>서<br>장</td> 
                <td width="80px">   </td>
                <td width="30px" rowspan="2"></td> 
                <td width="80px">   </td>
                <td width="30px" rowspan="2"></td> 
                <td width="80px">   </td>
                <td width="167px" rowspan="2" style="font-size:14px;font-weight:bold;"><img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%=mainModel.getArNo() %>"><br><%=mainModel.getArNo() %></td> 
            </tr>
            <tr>
                <td>/</td>
                <td>/</td>  
                <td>/</td> 
                <td>/</td> 
                <td>/</td> 
            </tr>

         <tr>
                <td style="text-align:left;padding:10px;" colspan="11">* 위 기재사항을 필히 기재바랍니다. (발주번호. CODE NO., 규격등 미기재시에는 업체불이익이 발생할 수 있습니다. 반드시 기재바랍니다.!!) <br>
                    * 납품수량은 합격수량 (본사 품질관리팀 검사 합격수량) 에 준한다. 발생일자는 본사 자재창고 도착일 기준입니다. (상이할 시에는 도착일 우선)</td>
            </tr>
        </table>
    </div>
    
    
</div>
<%
  		}
  	}
%>
</body>
</html>
