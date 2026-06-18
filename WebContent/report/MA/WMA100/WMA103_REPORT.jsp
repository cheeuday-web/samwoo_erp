<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*"%>
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>
<%@ page import="com.report.model.MA.WMA100.*"%>
<jsp:useBean id="WMA103_REPORT" class="com.report.service.MA.WMA100.WMA103_REPORT" />

<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<script src="../../html.js"></script>
<title>구매요청서</title>
<style type="text/css">
body {width:100%; height:100%; margin:0; padding:0; font:12px "留묒� 怨좊뵓",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
ul li {list-style:none;}
.clear {clear:both;}
table tr td {padding:1px;}
.page {width:297mm;	height:210mm; padding:10mm;	margin:10mm auto; border:1px #D3D3D3 solid;	border-radius:5px; background: white; box-shadow:0 0 5px rgba(0, 0, 0, 0.1);}
@page {size:A4; margin:0;}

.tit {margin-bottom:10px; width:100%; height:80px; margin-top:30px;  border-top:solid #333 1px;}
h1 {text-align:center; border:1px solid #333; font-size:30px; height:98px;  margin-top:-90px; padding:28px; margin-bottom:21px; position:relative;}

.tit table {border-right:1px solid #333;}
.tit th {border-left:1px solid #333; border-bottom:1px solid #333;color:#333; background:#eaeaea; height:25px; padding:6px;}
.tit td {border-left:1px solid #333; border-bottom:1px solid #333; height:68px; width:24%;}
.tit_left {float: left; width:35%;}
.tit_right {float: right; text-align:right; width:35%; }

.check_txt ul {font-size:12px; font-weight:400}
.check_txt ul li {display: inline; margin-right:40px; }
.check_txt ul li b{width:110px;}
.base_table {height:510px; border: solid 1px #333;}
.base_table table {border-right: none; border-left: none; border-right: none; width:100%;}
.base_table th {border-left:1px solid #333;background-color:#d0e0e5;  border-bottom:1px solid #333; padding:3px; vertical-align:middle; letter-spacing:-1.5px;font-size:11px; font-weight:400; color:#000;}
.base_table td {border-left:1px solid #333; border-bottom:1px dotted #666;font-size:10px; padding:2px; vertical-align:middle;color:#000;}
.base_table td:first-child {border-left:0px;}
.base_table tr:last-child {border-bottom:1px solid #333;}
.base_table td font {margin-right:15px;}
.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1%;}
.bg_g {background:#e3e3e3;}


.foot03 {float:left;font-size:11px;}
.foot04 {float:center;  width:100%; text-align:center; font-size:11px;}
.foot05 {float:right; margin-top:-15px; font-size:11px;}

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
@media print {
@page {
		size: landscape;
	}
html, body {width:297mm; height:209mm;}
.page {width: 297mm; height: 209mm;	margin:0;  border:initial; border-radius:initial; width:initial; min-height:initial; box-shadow:initial; background: initial; page-break-after:always;}
.no-print-page {display: none;}
}
</style>
</head>
<body>

<%
	request.setCharacterEncoding("utf-8");
	ServletContext sc = this.getServletContext(); 
	DecimalFormat df = new DecimalFormat("###,###.0");
	
	String FACTORY_CODE = request.getParameter("FACTORY_CODE");
	String FACTORY_NAME = request.getParameter("FACTORY_NAME");
	String REQ_NO_LIST = request.getParameter("REQ_NO_LIST");
	String[] reqNoArr = REQ_NO_LIST.split(",");
	
for (int k = 0; k < reqNoArr.length; k++) { //여러 인쇄물은 한번에 처리하기 위해 전체에 for문을 적용함.
	
	ArrayList<WMA103_MODEL> reqList = WMA103_REPORT.SP_WMA103_01_RPT(FACTORY_CODE, reqNoArr[k], sc);

	//테스트용
	/* 
	for (int i = 0; i < 30; i++) {
		reqList.add(reqList.get(0));
	} */
	
	//합계구하기. reqList의 맨 마지막에 add 되어야 함.
	WMA103_MODEL sumModel = new WMA103_MODEL();
	double sum = 0;
	for (int i = 0; i < reqList.size(); i++) {
		sum += Double.parseDouble(reqList.get(i).getREQ_QTY());
	}
	sumModel.setREQ_QTY(Double.toString(sum));
	reqList.add(sumModel);
	

	int tSize = 1;
	int emptySize = 0;
	if (reqList.size() > 27) {
		emptySize = reqList.size() % 27;
		
		tSize = reqList.size() / 27;
		tSize = (emptySize > 0) ? tSize + 1 : tSize;
	} 
	
	for (int i=0; i<tSize; i++) {
%>
<div class="page">
<%
    	if (k == 0 && i == 0) {
%>
	<div class="btn no-print-page">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
		<a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>
<%
		}
%>	
    <div class="tit">
	
<%
    	if (i == 0) {
%>	
	    <div class="tit_left">
        <table border="0" cellspacing="0" cellpadding="0">
        <tr>
		  <th rowspan="2" align="center"><span style="width:25px; font-size:15px;">청구<br>부서</span></th>
          <th align="center">기안/접수</th>
          <th align="center">검 토1</th>
          <th align="center">검 토2</th>
		  <th align="center">승인/전결</th>
        </tr>
        <tr>
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
		  <td align="center">&nbsp;</td>
        </tr>
        </table>
        </div>
<%
		}
%>			
		
<%
    	if (i == 0) {
%>		
    	 <div class="tit_right">
        <table border="0" cellspacing="0" cellpadding="0">
        <tr>
		  <th rowspan="2" align="center"><span style="width:15px; font-size:15px;">결<br>재</span></th>
          <th align="center">기안/접수</th>
          <th align="center">검 토1</th>
          <th align="center">검 토2</th>
		  <th align="center">승인/전결</th>
        </tr>
        <tr>
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
		  <td align="center">&nbsp;</td>
        </tr>
        </table>
        </div>
<%
		}
%>	       
       

    </div>
	
	

	        <h1>
        	구매요청서
        </h1>
	
    
  <div class="check_txt mg_1p">
        <ul>
            <li><b>[ 사 업 장 ]</b> <%=reqList.get(0).getPLANT_NAME() %></li>
            <li><b>[ 구매요청번호 ]</b> <%=reqList.get(0).getPURCHASE_REQ_NO() %></li>
            <li><b>[ 작 성 자 ]</b> <%=(!reqList.get(0).getCHANGE_MAN_NAME().equals("") ? reqList.get(0).getCHANGE_MAN_NAME() : reqList.get(0).getREQ_EMP_NAME()) %></li>
            <li><b>[ 작 성 일 ]</b> <%=(!reqList.get(0).getOPTIME2().equals("") ? new SimpleDateFormat("yyyy-MM-dd").format(new SimpleDateFormat("yyyyMMddHHmm").parse(reqList.get(0).getOPTIME2())) : new SimpleDateFormat("yyyy-MM-dd").format(new SimpleDateFormat("yyyyMMddHHmm").parse(reqList.get(0).getOPTIME())))%></li>
        </ul>

        <div class="clear"></div>
    </div>
   
    <div class="base_table mg_1p clear">
		<table border="0" cellspacing="0" cellpadding="0" style="table-layout: fixed;">
        <tr>
          <th width="20" style="border-left:0px;">No.</th>
          <th width="35" >품목코드</th>
          <th width="65" >품목명</th>
          <th width="140" >규격</th>
          <th width="145" >Part No</th>
          <th width="50" >제조사</th>
          <th width="20" >단위</th>
          <th width="55" >요청수량</th>
          <th width="40" >요청납기일</th>
          <th width="145" >비고</th>
        </tr>
		  
<%
		int iRow = 0;
		int dSize = 27;
		if (i > 0) {
			iRow = dSize * i;
			
			dSize = dSize * (i+1);
		}
		
		for (int j = iRow; j < dSize; j++) {
			
			if (j < reqList.size() - 1) {
%>		  
		  
		  <tr>
            <td align="center"><%=j+1 %></td>
            <td align="center" style="overflow: hidden; text-overflow: ellipsis;"><nobr><%=reqList.get(j).getMATERIAL_CODE() %></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis;"><nobr>&nbsp;<%=reqList.get(j).getMATERIAL_NAME() %></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis;"><nobr>&nbsp;<%=reqList.get(j).getMATERIAL_SPEC() %></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis;"><nobr>&nbsp;<%=reqList.get(j).getPART_NO() %></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis;"><nobr>&nbsp;<%=reqList.get(j).getMANUFACTORY() %></nobr></td>
            <td align="center"><%=reqList.get(j).getUNIT_NAME() %></td>
            <td align="right" style="overflow: hidden; text-overflow: ellipsis;"><nobr><%=df.format(Double.parseDouble(reqList.get(j).getREQ_QTY())) %></nobr></td>
            <td align="center"><%=reqList.get(j).getDELIVERY_DATE().substring(5) %></td>
            <td style="overflow: hidden; text-overflow: ellipsis;"><nobr>&nbsp;<%=reqList.get(j).getREFERENCE() %></nobr></td>
          </tr>

<%
			} else if (j == reqList.size() - 1) {
%>
		  <tr>
            <td align="center" style="border-bottom:1px solid #333; background-color:#d0e0e5;">합계</td>
            <td align="center" style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5;"><nobr></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"><nobr></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"><nobr></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"><nobr></nobr></td>
            <td style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"><nobr></nobr></td>
            <td align="center" style="border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"></td>
            <td align="right" style="overflow: hidden; text-overflow: ellipsis;border-bottom:1px solid #333; background-color:#d0e0e5;"><nobr><%=df.format(Double.parseDouble(reqList.get(j).getREQ_QTY())) %></nobr></td>
            <td align="center" style="border-bottom:1px solid #333; background-color:#d0e0e5;"></td>
            <td style="overflow: hidden; text-overflow: ellipsis; border-bottom:1px solid #333; background-color:#d0e0e5; border-left: none;"><nobr></nobr></td>
          </tr>
<%				
			}
		}
%>

        </table>
        
    </div>
    
   <footer>
       	<div class="foot03">출력일시 : <%=new SimpleDateFormat("yyyy.MM.dd HH:mm").format(new Date()) %></div>
    	<div class="foot04"><%=i+1 %> of <%=tSize %></div>
        <div class="foot05"><%=FACTORY_NAME %></div>
  </footer>
    
</div>
<%
	}
}
%>
</body>
</html>
