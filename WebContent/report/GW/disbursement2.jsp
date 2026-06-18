<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*" %> 
<%@ page import="com.report.model.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="dao" class="com.report.service.DAO" />
<%!
private Double parseNumber(String value) {
	if (value == null) {
		return null;
	}

	String normalized = value.trim().replace(",", "");
	if (normalized.length() == 0) {
		return null;
	}

	try {
		return Double.parseDouble(normalized);
	} catch (Exception e) {
		return null;
	}
}

private boolean isZeroOrNull(Double value) {
	return value == null || Double.compare(value.doubleValue(), 0d) == 0;
}
%>

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>지출결의서</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/froala-editor@latest/css/froala_editor.pkgd.min.css" />
<script src="../resources/js/report.js"></script>
<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');

body {width:100%; height:100%; margin:0; padding:0; font:12px 'Noto Sans KR', sans-serif, "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
ul li {list-style:none;}
.clear {clear:both;}
.page {
	width:1050px;
  min-height: 29.7cm;
  padding: 1cm;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
 }
  
@page {size:A4; margin:0;}

.header {padding:10px 10px 0 10px;}
.tit {font-size:30px; font-weight:bold; text-align:center; margin:0 0 20px 0;}
.top_box {border-top:5px solid #000; border-bottom:3px solid #000; padding:10px 0 5px 0;}
.top_box_left {display:inline-block; width:30%;}
.top_box_left table tr th {text-align:left;}
.top_box_left table tr td {padding:5px 0;}
.top_box_right {display:inline-block; vertical-align:top; float:right; font-size:12px;}
.top_box_right table {border:1px solid #000;}
.top_box_right table tr td {border-right:1px solid #d0d0d0; border-bottom:1px solid #d0d0d0; text-align:center; width:53px;}
.top_box_right table tr th {border-right:1px solid #d0d0d0; width:25px;}
.top_box_right div {border:1px solid #000; margin-top:5px;}
.top_box_right div strong {display:inline-block; background:#ebebeb; padding:4px; width:91px;}
.top_box_bott01 {margin-top:5px; border-bottom:1px solid #000; padding-bottom:5px;}
.top_box_bott01 li {display:inline-block; clear:both; width:24%;}
.top_box_bott01 li strong {margin-right:10px;}
.top_box_bott02 {padding-top:5px; font-weight:bold;}
.top_box_bott02 strong {margin-right:10px;}
.stamp {height:40px; font-weight:bold; font-size:20px;}
.content {
	padding:10px;
	white-space: pre-wrap !important;
	white-space: -moz-pre-wrap; /* Mozilla, since 1999 */
	white-space: -pre-wrap; /* Opera 4-6 */
	white-space: -o-pre-wrap; /* Opera 7 */
	word-wrap: break-word;
}
.bott_box {border-top:1px solid #d0d0d0; border-left:1px solid #d0d0d0;margin-top:200px;}
.bott_box tr td {border-right:1px solid #d0d0d0; border-bottom:1px solid #d0d0d0;}
.bott_box tr th {border-right:1px solid #d0d0d0; border-bottom:1px solid #d0d0d0; background:#ebebeb;}
.bott_box tr td strong {padding-left:100px;}
.bott01 {display:inline-block; vertical-align:top; width:33%; margin-top:10px;}
.bott02 {display:inline-block; vertical-align:top; width:32.8%; text-align:center; font-size:15px; font-weight:bold; margin-top:10px;}
.bott03 {display:inline-block; vertical-align:top; width:33%; text-align:right; margin-top:10px;}

.tb_border_st02 {border-top:1px solid #999; border-left:1px solid #999; text-align:center;}
.tb_border_st02 th {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:25px;}
.tb_border_st02 td {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:25px;}
.board_tit {background:#EFEFEF; padding:10px; border-bottom:1px solid #999; }
.board_hd_bg01 {background:#eef1f6;}
.mg_bt10 {margin-bottom:10px;}
.txt_left {text-align:left;}
.txt_right {text-align:right;}
.board_hd_bg {background:#EFEFEF;}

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

.fr-view {
  font-size: 12px;
  font-family: sans-serif;
  white-space: pre-wrap !important;
  white-space: -moz-pre-wrap; /* Mozilla, since 1999 */
  white-space: -pre-wrap; /* Opera 4-6 */
  white-space: -o-pre-wrap; /* Opera 7 */
  word-wrap: break-word;
}

@media print {
    .page {
        margin: 0;
        padding: 30px; /* 오타 수정: paddding → padding */
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        page-break-after: always;
    }

    .footer { 
    	font-size: 12px;
        position: fixed;
        width: 100%; /* 50%에서 100%로 변경 */
        text-align: center;
        bottom: 20px;
        display: block;
        left: 0; /* 왼쪽 기준을 0으로 설정 */
        right: 0; /* 오른쪽 기준을 0으로 설정 */
        margin: 0 auto; /* 수평 가운데 정렬 */
    }
}

.footer { 
    	font-size: 12px;
    position: fixed;
    width: 100%; /* 50%에서 100%로 변경 */
    bottom: 20px;
    text-align: center;
    left: 0;
    right: 0;
    margin: 0 auto;
}

</style>
</head>

<body>
<%
  	request.setCharacterEncoding("utf-8");

	DecimalFormat df = new DecimalFormat("###,###.##");

	ServletContext sc = this.getServletContext();
	ArrayList<MODEL> mainModel = dao.SP_WEB_FrmEA104_00_LIST(request, sc);  

  	if (mainModel.size() == 0) {		
%>
		<script>alert("테이터가 없습니다."); window.close();</script>
<%
		return; 
	}
  	
	MODEL MODEL = mainModel.get(0);
%>
<div class="page">
	<div class="btn no-print-page">
	    <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
	   	<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>

	<div class="tit"><font>지출결의서</font></div>
	
	<div class="header">
	        <div class="top_box">
	            <div class="top_box_left">
	            <table width="100%" border="0" cellspacing="0" cellpadding="0">
	              <tr>
	                <th width="100">[지출결의번호]</td>
	                <td width="130"><%=MODEL.getParam1() %></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[결재상태]</th>
	                <td><%=MODEL.getParam3() %></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[발 행 일]</th>
	                <td><%=MODEL.getParam4().substring(0,4) + "-" + MODEL.getParam4().substring(4,6) + "-" + MODEL.getParam4().substring(6,8)%></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[발 행 자]</th>
	                <td><%=MODEL.getParam5() %> <%=MODEL.getParam6() %></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[지출요구일]</th>
	                <td><%=MODEL.getParam7().substring(0,4) + "-" + MODEL.getParam7().substring(4,6) + "-" + MODEL.getParam7().substring(6,8)%></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[회계집행일]</th>
	                <td><%=MODEL.getParam9().substring(0,4) + "-" + MODEL.getParam9().substring(4,6) + "-" + MODEL.getParam9().substring(6,8)%></td>
	                <td>&nbsp;</td>
	              </tr>
	              <tr>
	                <th>[회계집행금액]</th>
	                <td><strong><%=df.format((int)Double.parseDouble(MODEL.getParam10().toString())) %>원</strong></td>
	                <td>&nbsp;</td>
	              </tr>
	            </table>
	            </div>
	            <div class="top_box_right">
	            <table border="0" cellspacing="0" cellpadding="0">
	              <tr>
	                <th rowspan="4">결<br />재</th>
	                <%
						ArrayList<MODEL> arr_param = null;	
						arr_param = dao.REPORT_01_LIST_EXE(request, sc, "1");	
						
		            	for(int i = 0; i < 8; i++){
		            		try{
		            			MODEL MODEL_param = arr_param.get(i);
			            		%>
			            			<td><%=MODEL_param.getParam1() %></td>
			            		<%  
		            		}catch(Exception e){
		            			%>
		            				<td style="border-right:none;">&nbsp;</td>
		            			<% 
		            		}			            		      		
		            	}        	
			        %>
	              </tr>
	              <tr>
	              	<%
						for(int i = 0; i < 8; i++){
		            		try{
		            			MODEL MODEL_param = arr_param.get(i);
	            				if (MODEL_param.getParam2().equals("")) {
	            	%>
	            					<td class="hight_50"></td>
	            	<%
	            				} else {
	            					if (MODEL_param.getParam6().equals("1") || MODEL_param.getParam2() == "1") {
	            	%>
	            						<td class="stamp"><img style="width:50px; height:50px;" src="data:image/png;base64,<%=MODEL_param.getParam5() %>"/></td>
	            	<%
	            					} else {
	            	%>
	            						<td class="stamp"><img style="width:30px; height:30px; vertical-align: middle;" src='<%=MODEL_param.getParam2() %>'></td>
	            	<%
	            					}
	            				}
		            		}catch(Exception e){
		            			%>
		            				<td class="stamp" style="border-right:none;">&nbsp;</td>
		            			<% 
		            		}
		            	}
					%>
	              </tr>
	              <tr>
	              	<%
						for(int i = 0; i < 8; i++){
							try{
		            			MODEL MODEL_param = arr_param.get(i);
			            		%>
			            			<td><%=MODEL_param.getParam3() %></td>
			            		<%
		            		}catch(Exception e){
		            			%>
		            				<td style="border-right:none;">&nbsp;</td>
		            			<% 
		            		}				            		      		
		            	}       	
			        %>	
	              </tr>
	              <tr>
	              	<%
						for(int i = 0; i < 8; i++){
							try{
		            			MODEL MODEL_param = arr_param.get(i);
			            		%>
			            			<td style="border-bottom:none;"><%=MODEL_param.getParam4() %></td>
			            		<%  
		            		}catch(Exception e){
		            			%>
		            				<td style="border-bottom:none; border-right:none;">&nbsp;</td>
		            			<% 
		            		}			            		      		
		            	}        	
			        %>
	              </tr>
	            </table>
	             <%
					String Param3 ="";
					ArrayList<MODEL> arr_param2 = null;	
					arr_param2 = dao.REPORT_01_LIST_EXE(request, sc, "2");	
					for(int i = 0; i < arr_param2.size(); i++){
		           		try{				            			
		           			MODEL MODEL_param = arr_param2.get(i);
		           			if (i == 0) {
		           				Param3 = MODEL_param.getParam3();
		           			} else {
		           				Param3 = Param3 + "," + MODEL_param.getParam3();
		           			}		            			
		           		}catch(Exception e){
		           			
		           		}			            		      		
		           	}							 
				%>
	            <div><strong>수신참조</strong> <%=Param3 %></div>
	            </div>
	            <ul class="top_box_bott01">
	                <li><strong>[송금은행]</strong><%=MODEL.getParam11()%></li>
	                <li><strong>[계좌번호]</strong><%=MODEL.getParam12()%></li>
	                <li><strong>[예금주]</strong><%=MODEL.getParam13()%></li>
	                <li><strong>[거래처]</strong><%=MODEL.getParam14()%></li>
	            </ul>
	            <div class="top_box_bott02">
	                <strong>[제 목]</strong><%=MODEL.getParam2() %>
	            </div>
	        </div>
	        <div class="fr-view" style="margin-top:10px;margin-bottom:10px;"><%=MODEL.getParam15() %></div>
	        <table class="bott_box" width="100%" border="0" cellspacing="0" cellpadding="0">
			  <caption style="font-size:15px;margin-bottom:10px;">[지출결의 내역서]</caption>
	          <tr>
	            <th style="height:35px;">&nbsp;</th>
	            <th>사용일</th>
	            <th>세부항목</th>
	            <th>원화금액</th>
	            <th>통화</th>
	            <th>환율</th>
	            <th>외화금액</th>
	            <th>법인카드</th>
	            <th>간략내용</th>
	            <th>사용자</th>
	            <th>사용부서</th>
	          </tr>
	          	<%
					ArrayList<MODEL> arr_List3 = null;	
					arr_List3 = dao.SP_WEB_FrmEA104_05_LIST(request, sc);
					
					double totnoncard = 0d;
					double tot = 0d;
				
				   	for(int i = 0; i < arr_List3.size(); i++){
				   		try{
				   			MODEL MODEL_param = arr_List3.get(i);
				   			Double param4Value = parseNumber(MODEL_param.getParam4());
				   			Double param6Value = parseNumber(MODEL_param.getParam6());
				   			Double param7Value = parseNumber(MODEL_param.getParam7());
				   			
							if (param4Value != null) {
								tot = tot + param4Value.doubleValue();
							}
							
							if(!"1".equals(MODEL_param.getParam8()) && param4Value != null){
		         				totnoncard = totnoncard + param4Value.doubleValue();
							} 
				%>
							<tr>
								<td style="height:25px;"><%=MODEL_param.getParam1()%></td>
								<td><%=MODEL_param.getParam2().substring(0,4) + "." + MODEL_param.getParam2().substring(4,6) + "." + MODEL_param.getParam2().substring(6,8)%></td>
								<td><%=MODEL_param.getParam3()%></td> 
								<%
				  				if (isZeroOrNull(param4Value)) {
					  			%>
					  					<td align="right">&nbsp;</td> 
					  			<%
					  				} else {
					  		    %>
				  		    			<td align="right"><%=df.format(param4Value.doubleValue()) %></td> 
					  		    <%
					  				}
					  			%>								
					  			<td><%=MODEL_param.getParam5()%></td>	
					  			<%
				  				if (isZeroOrNull(param6Value)) {
					  			%>
					  					<td align="right">&nbsp;</td> 
					  			<%
					  				} else {
					  		    %>
				  		    			<td align="right"><%=df.format(param6Value.doubleValue()) %></td> 
					  		    <%
					  				}
					  			%>
					  			<%
				  				if (isZeroOrNull(param7Value)) {
					  			%>
					  					<td align="right">&nbsp;</td> 
					  			<%
					  				} else {
					  		    %>
				  		    			<td align="right"><%=df.format(param7Value.doubleValue()) %></td> 
					  		    <%
					  				}
					  			%>
					  			<%
				  				if ("1".equals(MODEL_param.getParam8())) {
					  			%>
					  					<td align="center"><input type="checkbox" readonly="readonly" checked></td>
					  			<%
					  				} else {
					  		    %>
					  		    		<td align="center"><input type="checkbox" readonly="readonly"></td>
					  		    <%
					  				}
					  			%>					  			
					  			<td><%=MODEL_param.getParam9()%></td>
					  			<td><%=MODEL_param.getParam10()%></td>
					  			<td><%=MODEL_param.getParam11()%></td>
							</tr>
				<%
				   		} catch(Exception e){
			    %>
			    <% 
			       		}	
				   	}
				%>
	          <tr>
	            <td style="height:25px;" colspan="11" align="center">
	            	지출요구액(법인카드항목제외:<strong><%=df.format(totnoncard) %></strong>)원
	                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
	                지출요구액(원화금액전체:<strong><%=df.format(tot) %></strong>)원
	            </td>
	          </tr>
	        </table>
        <div class="footer">삼우전자정밀(주)</div>
       </div>
	</div>
</body>
</html>