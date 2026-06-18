<%
 request.setCharacterEncoding("utf-8");
 response.setContentType("application/vnd.ms-excel");
 response.setCharacterEncoding("utf-8");
 response.setHeader("Content-Disposition", "attachment; filename=\"PartPurchaseReport.xls\"");
 response.setHeader("Pragma", "no-cache");
 response.setHeader("Cache-Control", "no-cache");
 out.print("<meta http-equiv=\"Content-Type\" content=\"application/vnd.ms-excel; charset=utf-8\">");
%>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>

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
.base_table02 td{border:1px solid #b3b3b3;padding:4px 10px; font-size:11px; text-align:left;height:24px;  line-height:12px; vertical-align:middle; color:#000; font-weight:300;}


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
<% out.print(request.getParameter("excel_data")); %>
</body>
</html>