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
.base_table02 td:nth-child(5){text-align:left;}
.base_table02 td:nth-child(6){text-align:right;}
.base_table02 td:nth-child(7){text-align:right;}
.base_table02 td:nth-child(8){text-align:right;}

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
.title{display: block; font-size:22px; color:#000; font-weight:600; line-height: 22px; }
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
  		
  		int firstPageRowSize = 8;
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
		<a onclick="printDiv('printableArea')"><button>打印</button></a> 
		<a onclick="javascript:self.close()"><button>取消</button></a>
	</div>	

    <div class="base_table mg_1p clear">
		<table>
            <tr>
               <th width="30px" rowspan="6">供<br/>货<br/>方</th>
               <td>编号</td>
               <td colspan="3"> <span class="ttype01"><%=mainModel.getBizRegNo() %></span>   </td>
               <td colspan="2" rowspan="3"> <span class="title">来往明细表</span></td>
               <th width="30px" rowspan="6">收<br/>货<br/>方</th>
               <td>编号</td><td colspan="3"><%=mainModel.getOrgBusNo() %></td>
            </tr>

            <tr>
               <td>公司名称</td>
               <td><%=mainModel.getVdNm() %></td>
               <td>姓名</td>
               <td><%=mainModel.getReqNm() %></td>
               <td rowspan="2">公司名称</td>
               <td rowspan="2"><%=mainModel.getOrgNm() %></td>
               <td rowspan="2">姓名</td>
               <td rowspan="2"><%=mainModel.getOrgRepNm() %></td>
            </tr>
           <tr>
               <td>业体编号</td>
               <td colspan="3" style="font-weight:bold;font-size:13px;"><%=mainModel.getVdCd() %></td>
            </tr>
            <tr>
               <td>地址</td>
               <td colspan="3"><%=mainModel.getPostNo() %> <%=mainModel.getDtlAddr1() %> <%=mainModel.getDtlAdd2() %></td>
               <td colspan="2"> <span class="s_title"><%=pageCnt == 0 ? "(收货方 保管用)" : "(供货方 保管用)"%> </span></td>
               <td>地址</td>
               <td colspan="3"><%=mainModel.getOrgRepAddr() %></td>
            </tr>
            <tr>
               <td width="50px">企业性质</td>
               <td width="90px"><%=mainModel.getBos() %></td>
               <td width="30px">行业类型</td>
               <td width="90px"><%=mainModel.getTob() %></td>
               <td width="50px">送货日期</td>
               <td width="90px"><%=mainModel.getArDate() %></td>
               <td width="50px">企业性质</td>
               <td width="90px"><%=mainModel.getOrgRepBos() %></td>
               <td width="30px">行业类型</td>
               <td width="90px"><%=mainModel.getOrgRepTob() %></td>
            <tr>
               <td>TEL</td>
               <td><%=mainModel.getPhoneNo() %></td>
               <td>Fax</td>
               <td><%=mainModel.getFaxNo() %></td>
               <td>送货单编号</td>
               <td><%=mainModel.getArNo() %></td>
               <td>TEL</td>
               <td><%=mainModel.getOrgRepTel() %></td>
               <td>Fax</td>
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
               <th width="10%">PO编号</th> 
               <th width="10%">CODE NO.</th>
               <th width="18%">品名</th>
               <th width="18%">规格</th>
               <th width="10%">数量</th>
               <th width="12%">单价（未税）</th>
               <th width="10%">金额</th>
               <th width="12%">供货邀请日期</th>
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
                <td style="overflow: hidden; text-overflow: ellipsis;"><div style='height:53px'><%=subList1.get(j).getItemNm() %></div></td>  
                <td style="overflow: hidden; text-overflow: ellipsis;"><div style='height:53px'><%=subList1.get(j).getSpec() %></div></td>
                <td><fmt:formatNumber type="number" pattern="#,##0.00" value="<%=subList1.get(j).getReqArQty() %>" /><br><%=subList1.get(j).getUnitCd() %></td> 
                <td><fmt:formatNumber type="number" pattern="#,##0.00000" value="<%=subList1.get(j).getItemPrice() %>" /></td> 
                <td><fmt:formatNumber type="number" pattern="#,##0.00" value="<%=subList1.get(j).getReqItemAmt() %>" /><br><%=mainModel.getCur() %></td> 
                <td><%=subList1.get(j).getRdDate() %></td> 
            </tr>
<%				
				} else {
%>
            <tr>
                <td></td> 
                <td></td>
                <td></td>  
                <td>&nbsp;<br>&nbsp;<br>&nbsp;<br>&nbsp;<br></td>  
                <td>&nbsp;<br>&nbsp;<br>&nbsp;<br>&nbsp;<br></td>  
                <!-- <td>1<br>2<br>3</td> -->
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
               <td style="text-align:left; height:60px;vertical-align:top; padding:10px;" colspan="11">备注</td>
            </tr>
            <tr>
                <td width="25px" rowspan="2">收货者</td>
                <td height="70px" width="80px">   </td>
                <td width="25px" rowspan="2">采购担当</td>  
                <td width="80px">   </td>
                <td width="25px" rowspan="2">品质担当</td> 
                <td width="80px">   </td>
                <td width="25px" rowspan="2">QC 组长</td> 
                <td width="80px">   </td>
                <td width="25px" rowspan="2">资材担当</td> 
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
                <td style="text-align:left;padding:10px;" colspan="11">1)以上填写事项必须填写。（PO编号，CODE NO,规格等未填写时对贵司产生损失。请必须填好。<br>
2)送货数量已合格数量为准（我司品质检查合格数量）。送货日期已到达我司仓库日期为准。（有异议时以到达仓库日为先）</td>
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
