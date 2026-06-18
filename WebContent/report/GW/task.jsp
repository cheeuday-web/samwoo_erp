<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="dao" class="com.report.service.DAO" />

<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<title>업무연락</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/froala-editor@latest/css/froala_editor.pkgd.min.css" />
<script src="../resources/js/report.js"></script>
<style type="text/css">	
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');


body {width:100%; height:100%; margin:0; padding:0;}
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

.tb_border_st02 .bd_r_none {border-right:none;}
.txt_center {text-align:center;}
.txt_left {text-align:left;}
.txt_right {text-align:right;}
.pd_10 {padding:10px;}
.mg_t30 {margin-top:30px;}
.mg_bt10 {margin-bottom:10px;}
.mg_l10 {margin-left:10px;}
.mg_t-10 {margin-top:-11px;}
.mg_l-10 {margin-left:-10px;}
.pd_t110 {padding-top:110px;}
.pd_l10 {padding-left:10px;}
.pd_r10 {padding-right:10px;}
.fl_r {float:right;}
.fl_l {float:left;}
.flex {display: -webkit-flex; display: flex;}
.hight_50 {height:50px;}
.board_hd_bg {background:#EFEFEF;}
.board_hd_bg01 {background:#eef1f6;}
.btn {margin:10px 0 10px 30px;}
.btn button {background:#333; border:1px solid #000; color:#FFF; font-size:15px; padding:5px 10px;}
.btn a:hover button {background:#999; border:1px solid #666; color:#FFF; font-size:15px; padding:5px 10px;}
.tit {text-align:center; padding:0 0 30px 0; font-size:23px;}
.tit font {border-bottom:2px solid #999; font-size:23px;}
.header {/*border-top:2px solid #999;*/ border-bottom:2px solid #999; padding:10px 10px 0 10px; font:12px 'Noto Sans KR', sans-serif, "맑은 고딕",Malgun Gothic, Tahoma;}
.header01 {float:left; margin-bottom:10px;}
.header02 {float:right;}
.tb_border_st {border-top:1px solid #999; border-left:1px solid #999; text-align:center;}
.tb_border_st th {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:40px; font-size:15px;}
.tb_border_st td {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:40px; font-size:15px; font-weight:bold;}
.tb_border_st02 {border-top:1px solid #999; border-left:1px solid #999; text-align:center;}
.tb_border_st02 th {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:25px;}
.tb_border_st02 td {border-right:1px solid #999; border-bottom:1px solid #999; font-size:13px; height:25px;}
.tb_border {border-top:1px solid #999; border-left:1px solid #999; text-align:center;}
.tb_border td {border-right:1px solid #999; border-bottom:1px solid #999; width:50px; font-size:11px;}
.tb_border th {border-right:1px solid #999; border-bottom:1px solid #999; width:20px; font-weight:bold; font-size:11px;}
.td_noborder td {padding-bottom:0px;}
.td_noborder th {padding:0 30px 0px 0; text-align:left;}
.content_tit {padding:20px 10px 10px 10px; font-size:25px; border-bottom:1px solid #999; text-align:center;}

.border_box {border:1px solid #999; min-height:100px; padding:10px;}
.board_tit {background:#EFEFEF; padding:10px; border-bottom:1px solid #999; }
.content_board ul li {padding:10px; border-bottom:1px dashed #999;}
.board01 {width:8%; display:inline-block; text-align:center; vertical-align:top;}
.board02 {width:50%; display:inline-block; text-left; vertical-align:top;} 
.board03 {width:10%; display:inline-block; text-align:center; vertical-align:top;}
.board04 {width:10%; display:inline-block; text-align:center; vertical-align:top;}
.board05 {width:10%; display:inline-block; text-align:center; vertical-align:top;}
.file {}
.file_tit {padding:10px; border-bottom:1px solid #999;}
.file_tit01 {width:70%; display:inline-block;}
.file_tit02 {width:20%; display:inline-block; text-align:center;}
.file_tit03 {display:inline-block; text-align:center;}
.file ul {padding:10px; height:130px;}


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
	margin-top: 10px;
  font-size: 14px;
  font-family: sans-serif;
  font-weight: 300;
  white-space: pre-wrap !important;
  white-space: -moz-pre-wrap; /* Mozilla, since 1999 */
  white-space: -pre-wrap; /* Opera 4-6 */
  white-space: -o-pre-wrap; /* Opera 7 */
  word-wrap: break-word;
}

p {
    display: block;
    margin-block-start: 1em;
    margin-block-end: 1em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    unicode-bidi: isolate;
}

@media print {
    body {
        margin: 0;
        padding: 0;
    }
    
    .page {
        margin: 0 auto;
        box-shadow: none;
        page-break-after: avoid !important;
        page-break-inside: auto;
    }
    
    .wrap {
        page-break-inside: auto;
    }
    
    .fr-view {
        page-break-inside: auto;
    }
    
    .fr-view hr {
        break-after: auto !important;
        page-break-after: avoid !important;
        page-break-before: avoid !important;
    }
    
    .fr-view img {
        page-break-inside: avoid;
        max-width: 100% !important;
        height: auto !important;
    }
    
    .fr-view ul, .fr-view ol, .fr-view p {
        page-break-inside: auto;
    }
    
    .btn {
        display: none !important;
    }

    .footer { 
    	font-size: 12px;
        position: fixed;
        width: 100%;
        text-align: center;
        bottom: 20px;
        display: block;
        left: 0;
        right: 0;
        margin: 0 auto;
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
<title>업무연락</title>
</head>
<body>	

	<%
		ServletContext sc = this.getServletContext();
	
		ArrayList<MODEL> mainModel = dao.REPORT_01_LIST(request, sc); 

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

			<%
				if (MODEL.getEA_LOCKED_FLAG().equals("1")) {
			%>
					<div class="wrap" style="background:url(../resources/img/watermark.png) no-repeat; background-position:98% 5%; background-size:318px;">
			<%
				} else {
			%>
					<div class="wrap">
			<%
				}
			%>
		
			<div class="tit"><font>업 무 연 락</font></div>

			<!-- 헤더 시작 -->
			<div class="header">
				<div class="header01">
					<table class="td_noborder" border="0" cellspacing="0"
						cellpadding="0">
						<tr>
							<th>[관리번호]</th>
							<td><%=MODEL.getEA_EXE_ID() %></td>
						</tr>
						<tr>
							<th>[작 성 일]</th>
							<td><%=MODEL.getTWF_DATE() %></td>
						</tr>
						<tr>
							<th>[작 성 자]</th>
							<td><%=MODEL.getREG_MAN_NAME() %></td>
						</tr>
						<tr>
							<th class="pd_t110">[제 목]</th>
            				<td><%=MODEL.getEA_TITLE()%></td>
       				    </tr>
					</table>
				</div>
				<div style="clear:both;"></div>
			</div>
			<!-- 헤더 끝 -->


			<!-- 내용 시작 -->
			<div class="fr-view"><%=MODEL.getTXT_CNT() %></div>
			<!-- 내용 끝 -->
        <div class="footer">삼우전자정밀(주)</div>
		</div>
	</div>
</body>
</html>