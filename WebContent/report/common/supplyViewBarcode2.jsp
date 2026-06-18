<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*" %> 

<%-- <%@ page import="model.*"%> --%>
<%-- <jsp:useBean id="dao" class="model.DAO" /> --%>

<jsp:useBean id="dao" class="com.report.service.common.supplyViewBarcode2Service" />
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>
<%@ page import="com.report.model.common.*"%>
<%
	String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
	request.setCharacterEncoding("UTF-8");

	ServletContext sc = this.getServletContext();


%>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>

<link rel="stylesheet" href="style.css">
<script src="html.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
<script src="../resources/js/jquery-barcode.js"></script>
<style id="ss1" type="text/css" media="print"  disabled="true">	
	@page {
		margin: 5px 1px 0px 4px;
	}
	 	
	body {
		margin: 0px;
	}
</style>

<style id="ss2" type="text/css" media="printvf">	

</style>

<style type="text/css">
	@media print {
	    .page-divide {
	        page-break-after: always;  
	    }
	    
	   .no-print-page {
	        display: none;
	    }
	}
	*,
	html,body,div,dl,dt,dd,ul,ol,li,
	h1,h2,h3,h4,h5,h6,
	pre,form,label,fieldset,input,
	p,blockquote,th,td 
	{
		margin: 0;
		padding: 0;
		font: 12px 맑은 고딕,Malgun Gothic,돋움,dotum;
	}
	body {width:900px;}
	input:-ms-input-placeholder { color: red; opacity: 0.7;} 
	input::-webkit-input-placeholder { color: red; opacity: 0.7;} 
	input::-moz-placeholder { color: red; opacity: 1;} 
	input::-moz-placeholder { color: red; opacity: 1;} 
	table tr td {padding:2px;}
	table tr th {padding:2px;}
	table {border-right:1px solid #000; border-bottom:1px solid #000; margin:0 auto;}
	table tr td {border-left:1px solid #000; border-top:1px solid #000;}
	table tr th {border-left:1px solid #000; border-top:1px solid #000;}
	.sector {text-align:center; float:left; border:1px dotted #CCCCCC; padding:17px 10px;}
	.sector2 {text-align:center;}        
	.space { background:#FFFFFF;float:left;margin:0;padding:0;cursor:default; } 
	.bar { background:#000000;float:left;margin:0;padding:0;cursor:default; } 
	.bartext { clear:both;font-family:Fixedsys,Arial;font-size:12px;cursor:default;} 
	.barcodeInput {width:95%; border-radius:2px; border:none; padding:2px;}
</style>
<title>바코드출력</title>
</head>

<body id="idBody" onload="onLoad()">
<div class="btn no-print-page">
    <a onclick="printDiv('print')"><button>인쇄</button></a>
    <a onclick="printOpt2()"><button id="myBtn">프린터설정</button></a>
    <a onclick="javascript:self.close()"><button>닫기</button></a>
</div>

<!-- 모달창 -->
<div id="myModal" class="modal">
   <div class="modal-content">
       <span class="close">&times;</span>
        
        <div class="modal-header"><strong>인쇄옵션</strong></div>
        
        <div class="modal-body">
           <div class="modal-body01"><img src="../resources/images/modal_icon.png"> 인쇄옵션<Br>
            인쇄 시 적용할 내용을 선택할 수 있습니다.<br>
            </div>
            <div class="modal-body02">
               <input name="radioOpt" id="radio_01" type="radio" value="1" checked> A4용지로 인쇄 &nbsp;&nbsp;
               <input name="radioOpt" id="radio_02" type="radio" value="2"> 바코드 프린터로 인쇄 &nbsp;&nbsp;
               <div id="barcodeOpt" style="color:red;display:none;">※ 바코드 프린터로 인쇄시 프린터 대상을 바코드 프린터로 설정하세요.</div>
            </div>
        </div>
        
        <div class="modal_btn">
           <a onclick="applyOpt2()"><button>적용</button></a>
           <a onclick="closeOpt()"><button id="btnClose">닫기</button></a>
        </div>        
    </div>
</div>

<script type="text/javascript">
	$('input[type=radio][name=radioOpt]').on('click', function() {
     switch($(this).val()) {
         case '1':
             document.getElementById("barcodeOpt").style.display = "none";
             break;
         case '2':
        	 document.getElementById("barcodeOpt").style.display = "block";
             break;
     }
});
</script>

<div id="print">	
	<%
		DecimalFormat df = new DecimalFormat("###,###");

		int iRow = 0;
		
		String packingStr = "";
	
		ArrayList<supplyViewBarcode2Model> arr_List = null;	
		arr_List = dao.SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2(request, sc);
		
		//System.out.println("!!**arr_List.size()**!!");
		//System.out.println(arr_List.size());
		//arr_List = dao.SP_SCM_SUPPLYTO_VIEW_BARCODE_LIST2(request, sc);

        	for(int i = 0; i < arr_List.size(); i++){
        		double result = 0;	
        		int um_prod = 1;
        		int valQty = 0;
        		
        		try{
        			supplyViewBarcode2Model MODEL_param = arr_List.get(i);

        			int lotQty = (int)Float.parseFloat(MODEL_param.getParam3().toString());
        			String lotStr = String.format("%,d", lotQty);
        			
        			int inBoxQty = (int)Float.parseFloat(MODEL_param.getParam4().toString());
        			int outBoxQty = (int)Float.parseFloat(MODEL_param.getParam5().toString());

        			if (inBoxQty > 0) {
        				result = lotQty / (double)inBoxQty;
 
        				if (result > 1) {
        					um_prod = (int)result + 1;
        				}
        				
        				for (int j=0; j<um_prod; j++) {
        					if (lotQty >= inBoxQty * (j+1)) {
        						valQty = inBoxQty;
        					} else {
        						valQty = lotQty - inBoxQty * j;
        					}
        					
        					if (valQty == 0) {
        						continue;
        					}
        					packingStr = String.format("%,d", valQty);
        					
        					iRow = iRow + 1;
    %>
    						<div name="nameSector" class="sector"> 
								<table width="345" border="0" cellspacing="0" cellpadding="0">
								  <tr>
								    <td colspan="4" height="30" style="padding-left:75px;position:relative;"><span id="bcTarget<%=iRow%>"></span><div style="position:absolute;top:16px;right:3px;">단위포장용</div></td> 
								    </tr>
								  <tr>
								    <th width="50">LOT No</th>
								    <td width="150"><%=MODEL_param.getParam1() %></td>
								    <th width="50">LOT수량</th>
								    <td style="font-weight:bold;"><%=lotStr%></td>
								  </tr>
								  <tr>
								    <th>품 목 명</th>
								    <td colspan="3"><%=MODEL_param.getParam6() %></td>
								    </tr>
								  <tr>
								    <th>규 격</th>
								    <td colspan="3"><%=MODEL_param.getParam7() %></td>
								    </tr>
								  <tr>
								    <th>포장수량</th>
								    <td colspan="3" style="font-weight:bold;"><%=packingStr%></td>
								  </tr>
								  <tr>
								    <th>업체명</th>
								    <td><%=MODEL_param.getParam8() %></td>
								    <th>제조사</th>
								    <td><%=MODEL_param.getParam9() %></td>
								  </tr>
								  <tr>
								    <th>비 고</th>
								    <td colspan="3"><%=MODEL_param.getParam10() %></td>
								    </tr>
								</table>
								<strong>Sam Woo Electronics Co., Ltd.</strong>
							</div>
							<script type="text/javascript">
								$("#bcTarget<%=iRow%>").barcode("<%=MODEL_param.getParam2()%>", "code39");  
							</script>
							<div name="idPageDivide" class=""></div>
 	<%
        				}
        			} 
        			
        			if (outBoxQty > 0) {
        				um_prod = 1;
        				
        				result = lotQty / (double)outBoxQty;
        				 
        				if (result > 1) {
        					um_prod = (int)result + 1;
        				}
        				
        				for (int j=0; j<um_prod; j++) {
        					if (lotQty >= outBoxQty * (j+1)) {
        						valQty = outBoxQty;
        					} else {
        						valQty = lotQty - outBoxQty * j;
        					}
        					
        					if (valQty == 0) {
        						continue;
        					}
        					packingStr = String.format("%,d", valQty);
        					
        					iRow = iRow + 1;
    %>
    						<div name="nameSector" class="sector"> 
								<table width="345" border="0" cellspacing="0" cellpadding="0">
								  <tr>
								    <td colspan="4" height="30" style="padding-left:75px;position:relative;"><div id="bcTarget<%=iRow%>"></div><div style="position:absolute;top:16px;right:3px;">Box포장용</div></td> 
								    </tr>
								  <tr>
								    <th width="50">LOT No</th>
								    <td width="150"><%=MODEL_param.getParam1() %></td>
								    <th width="50">LOT수량</th>
								    <td style="font-weight:bold;"><%=lotStr%></td>
								  </tr>
								  <tr>
								    <th>품 목 명</th>
								    <td colspan="3"><%=MODEL_param.getParam6() %></td>
								    </tr>
								  <tr>
								    <th>규 격</th>
								    <td colspan="3"><%=MODEL_param.getParam7() %></td>
								    </tr>
								  <tr>
								    <th>포장수량</th>
								    <td colspan="3" style="font-weight:bold;"><%=packingStr%></td>
								  </tr>
								  <tr>
								    <th>업체명</th>
								    <td><%=MODEL_param.getParam8() %></td>
								    <th>제조사</th>
								    <td><%=MODEL_param.getParam9() %></td>
								  </tr>
								  <tr>
								    <th>비 고</th>
								    <td colspan="3"><%=MODEL_param.getParam10() %></td>
								    </tr>
								</table>
								<strong>Sam Woo Electronics Co., Ltd.</strong>
							</div>
							<script type="text/javascript">
								$("#bcTarget<%=iRow%>").barcode("<%=MODEL_param.getParam2()%>", "code39");  
							</script>
							<div name="idPageDivide" class=""></div>
 	<%
        				}
        			}
    %>
        		
	<%
				if (i == arr_List.size() - 1) { 
					/* dao.SP_SCM_SUPPLYTO_VIEW_BARCODE_IUD2(request, sc); */ 
				}
	%>			
    <%  
      			} catch(Exception e){
    %>
    <% 
      			} finally {
      			
			}		            		      		
   		}        	
   	%>
</div>
</body>
</html>
