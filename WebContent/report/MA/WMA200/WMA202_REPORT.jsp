<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
    <%@ page import="java.util.*" %>
        <%@ page import="com.report.model.MA.WMA200.*" %>
            <%@ page import="java.text.*" %>
                <%@ page import="org.json.simple.*" %>
                    <%@ page import="org.json.simple.parser.JSONParser" %>
                        <%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

                            <%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
                                <jsp:useBean id="WMA202_REPORT" class="com.report.service.MA.WMA200.WMA202_REPORT" />

                                <!DOCTYPE html
                                    PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
                                <html xmlns="http://www.w3.org/1999/xhtml">

                                <head>
                                    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
                                    <link rel="stylesheet" href="../../resources/css/report.css" />
                                    <script src="../../resources/js/report.js"></script>
                                    <script src="../../../resources/js/jquery-barcode.js"></script>

                                    <style type="text/css">
                                        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');

                                        body {
                                            width: 100%;
                                            height: 100%;
                                            margin: 0;
                                            padding: 0;
                                            font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
                                        }

                                        * {
                                            box-sizing: border-box;
                                            -moz-box-sizing: border-box;
                                            margin: 0;
                                            padding: 0;
                                        }

                                        .page {
                                            width: 21cm;
                                            min-height: 29.7cm;
                                            padding: 1.2cm;
                                            margin: 1cm auto;
                                            border-radius: 5px;
                                            box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
                                        }


                                        @page {
                                            size: A4;
                                            margin: 0mm;
                                        }


                                        @media print {

                                            html,
                                            body {
                                                width: 210mm;
                                                height: 287mm;
                                            }


                                            table {
                                                page-break-inside: auto;
                                            }

                                            tr {
                                                page-break-inside: avoid;
                                                page-break-after: auto;
                                            }

                                            .page {
                                                padding-top: 0.7cm;
                                                border: initial;
                                                min-height: initial;
                                                border-radius: initial;
                                                width: initial;
                                                box-shadow: initial;
                                                background: initial;
                                            }

                                            .page:last-child {
                                                page-break-after: auto;
                                            }
                                        }

                                        ul li {
                                            list-style: none;
                                        }

                                        .tit {
                                            margin-bottom: 60px;
                                            margin-top: 25px;
                                        }

                                        .tit h1 {
                                            text-align: center;
                                            font-size: 32px;
                                            position: relative;
                                            line-height: 10px;
                                            width: 100%;
                                            margin-top: -50px;
                                        }

                                        .tit table {
                                            width: 32%;
                                            border-top: 1px solid #333;
                                            border-right: 1px solid #666;
                                        }

                                        .tit th {
                                            border-left: 1px solid #333;
                                            border-bottom: 1px solid #333;
                                            color: #000;
                                            font-size: 11px;
                                            background: #ece9e6;
                                            height: 18px;
                                            font-weight: 400;
                                        }

                                        .tit td {
                                            border-left: 1px solid #333;
                                            width: 70px;
                                            border-bottom: 1px solid #333;
                                            font-size: 11px;
                                            height: 50px;
                                        }

                                        .base_table {
                                            margin-top: 10px;
                                        }

                                        .base_table table {
                                            border-collapse: collapse;
                                            table-layout: fixed;
                                            border-right: none;
                                            border-left: none;
                                            border-right: none;
                                            border: solid 1px #333;
                                        }

                                        .base_table th {
                                            border-left: 1px solid #666;
                                            background-color: #dcdcdc;
                                            border-bottom: 1px solid #666;
                                            padding: 4px 1px;
                                            vertical-align: middle;
                                            letter-spacing: -0.5px;
                                            font-size: 12px;
                                            font-weight: 400;
                                            line-height: 14px;
                                            color: #000;
                                            word-break: break-all;
                                        }

                                        .base_table td {
                                            height: 21px;
                                            border-left: 1px solid #666;
                                            font-size: 11px;
                                            padding: 0px 3px;
                                            line-height: 11px;
                                            height: 24px;
                                            vertical-align: middle;
                                            overflow-wrap: break-word;
                                            color: #000;
                                            text-align: left;
                                        }

                                        .base_table td:nth-child(1),
                                        .base_table td:nth-child(2),
                                        .base_table td:nth-child(4),
                                        .base_table td:nth-child(10) {
                                            text-align: center;
                                        }

                                        .base_table td:nth-child(6),
                                        .base_table td:nth-child(7),
                                        .base_table td:nth-child(8),
                                        .base_table td:nth-child(9) {
                                            text-align: right;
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

                                        .conform {
                                            clear: both;
                                            margin-top: -30px;
                                            width: 100%;
                                        }

                                        .conform table {
                                            width: 250px;
                                        }

                                        .conform table td {
                                            width: 250px;
                                            height: 60px;
                                        }

                                        .base_table .hie {
                                            height: 450px;
                                        }

                                        .top_ar {
                                            display: flex;
                                        }

                                        .top_ar div {
                                            flex: 1;
                                        }

                                        .top_ar div .left {
                                            width: 21%;
                                            display: inline-block;
                                            margin-bottom: 3px;
                                            font-size: 12px;
                                        }

                                        .top_ar div .right {
                                            width: 65%;
                                            display: inline-block;
                                            padding-left: 12px;
                                            font-size: 12px;
                                        }

                                        .bacode_name {
                                            font-size: 13px;
                                            float: left;
                                            margin-left: -33px;
                                            transform: rotate(-90deg);
                                            width: max-content;
                                            padding: 0px;
                                        }

                                        .bacode {
                                            width: 5.9cm;
                                            font-size: 26px;
                                        }
                                    </style>
                                </head>
                                <% request.setCharacterEncoding("UTF-8"); String Title=request.getParameter("TITLE");
                                    ServletContext sc=this.getServletContext(); WMA202_MODEL
                                    main=WMA202_REPORT.SP_WMA202_PRT_MAIN(request, sc); ArrayList<WMA202_MODEL> detail =
                                    null;
                                    detail = WMA202_REPORT.SP_WMA202_PRT_DETAIL(request, sc);

                                    int pageRow = 18;
                                    int detailSize = detail.size();
                                    int totalPages = 1;
                                    int remainRow = detail.size() % pageRow; //나머지

                                    if (detailSize > pageRow) {
                                    totalPages = detailSize / pageRow; //몫
                                    totalPages = (remainRow > 0) ? totalPages + 1 : totalPages;
                                    } else{
                                    totalPages = 1;
                                    }

                                    for(int i = 0; i<totalPages; i++){ %>
                                        <title>
                                            <%=Title%>
                                        </title>


                                        <div class="page">

                                            <% if (i==0) { %>
                                                <div class="btn no-print-page">
                                                    <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
                                                    <a onclick="javascript:self.close()"><button>닫기</button></a>
                                                </div>
                                                <% } %>

                                                    <span style="text-align: center;">
                                                        <img src="https://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= main.getORDER_NO() %>"
                                                            style="width:200px;height:30px">
                                                    </span>
                                                    <div
                                                        style="background-color: #ffffff; height: 25px;font-size: 12px;">
                                                        <%= main.getORDER_NO()%>
                                                    </div>
                                                    <div class="tit">
                                                        <div class="conform" align="right">
                                                            <table border="0" cellspacing="0" cellpadding="0">
                                                                <tr>
                                                                    <th>작성</th>
                                                                    <th>검토</th>
                                                                    <th>승인</th>
                                                                </tr>
                                                                <tr>
                                                                    <td>&nbsp;</td>
                                                                    <td>&nbsp;</td>
                                                                    <td>&nbsp;</td>
                                                                </tr>
                                                            </table>
                                                        </div>
                                                        <h1>발 주 서</h1>
                                                    </div>
                                                    <div class="top_ar">

                                                        <div>
                                                            <span class="left"> 발주서번호</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getORDER_NO()%>
                                                            </span>
                                                            <span class="left"> 발주일</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getORDER_DATE()%>
                                                            </span>
                                                            <span class="left"> 발주부서</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getORDER_DEPT_NAME()%>
                                                            </span>
                                                            <span class="left"> 담당자</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getORDER_EMP_NAME()%>
                                                            </span>
                                                            <span class="left"> TEL</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getTEL()%>
                                                            </span>
                                                            <span class="left"> FAX</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getFAX() %>
                                                            </span>
                                                        </div>

                                                        <div style="flex: 1;">
                                                            <span class="left">거래처</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getCUSTOMER_NAME()%>
                                                            </span>
                                                            <span class="left">관계자</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getCUST_CHARGE_NAME()%>
                                                            </span>
                                                            <span style="width: 90px;" class="left">친환경계약상태</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getBIOCONTRACT_NAME()%>
                                                            </span>
                                                            <span class="left"> 결재조건</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getSETTLE_COND_NAME()%>
                                                            </span>
                                                            <span class="left"> 납품처</span>
                                                            <span>:</span> <span class="right">
                                                                <%=main.getFACTORY_NAME()%>
                                                            </span>

                                                            <div style="display: flex;">
                                                                <span class="left"> 납품처주소:</span>
                                                                <span style="padding-left: 4px;">:</span> <span
                                                                    class="right">
                                                                    <%=main.getADDRESS()%>
                                                                </span>
                                                            </div>

                                                        </div>
                                                    </div>

                                                    <div class="base_table">
                                                        <table style="height: 40px; margin-bottom: -1px; ">
                                                            <colgroup>
                                                                <col style="width: 180px;">
                                                                <col style="width: 530px;">
                                                            </colgroup>
                                                            <tr>
                                                                <td
                                                                    style="font-size: 14px !important; line-height: 110%;">
                                                                    합계금액 <br> <span style="font-size: 10px;"> (공급액+세액)</span> 
																</td>

                                                                <td style="font-size: 14px !important;"> 一金
                                                                    <%=main.getORDER_TOTAL_AMT_KOR() %> 
																		(
																			<fmt:formatNumber 
																			 value="<%= main.getORDER_TOTAL_AMT() %>" 
																			 pattern="#,###" />
																		)
                                                                            </td> 

<%-- 
                                                                    <td style="font-size: 14px !important;">
                                                                        一金 <%= main.getORDER_TOTAL_AMT_KOR() %>
                                                                            (  <%= String.format("%,.0f", main.getORDER_TOTAL_AMT()) %> )
                                                                    </td>
 --%>
                                                            </tr>
                                                        </table>

                                                        <table>
                                                            <colgroup>
                                                                <col style="width: 50px;">
                                                                <col style="width: 80px;">
                                                                <col style="width: 550px;">
                                                                <col style="width: 50px;">
                                                                <col style="width: 70px;">
                                                                <col style="width: 80px;">
                                                                <col style="width: 100px;">
                                                                <col style="width: 200px;">
                                                                <col style="width: 150px;">
                                                                <col style="width: 180px;">
                                                            </colgroup>
                                                            <tr>
                                                                <th>No</th>
                                                                <th>코드</th>
                                                                <th>품명</th>
                                                                <th>단위</th>
                                                                <th>RoHS</th>
                                                                <th>수량</th>
                                                                <th>단가</th>
                                                                <th>공급가액</th>
                                                                <th>세액</th>
                                                                <th>납기일자</th>
                                                            </tr>

                                                            <tbody class="hie">
                                                                <% int startIndex=i * pageRow ; int endIndex=Math.min((i
                                                                    + 1) * pageRow, detailSize); for (int j=startIndex ;
                                                                    j < endIndex ; j++) { %>
                                                                    <tr>
                                                                        <td>
                                                                            <%=j+1%>
                                                                        </td>
                                                                        <td>
                                                                            <%=detail.get(j).getMATERIAL_CODE() %>
                                                                        </td>
                                                                        <td>
                                                                            <%=detail.get(j).getMATERIAL_NAME() %>
                                                                        </td>
                                                                        <td>
                                                                            <%=detail.get(j).getUNIT_NAME() %>
                                                                        </td>
                                                                        <td>
                                                                            <%=detail.get(j).getROHS_FLAG_NAME()%>
                                                                        </td>

                                                                        <td>
                                                                            <fmt:formatNumber
                                                                                value="<%= detail.get(j).getORDER_QTY() %>"
                                                                                pattern="#,##0.0" />
                                                                        </td>
                                                                        <td>
                                                                            <fmt:formatNumber
                                                                                value="<%= detail.get(j).getORDER_UPRICE() %>"
                                                                                pattern="#,###.0" />
                                                                        </td>
                                                                        <td>
                                                                            <fmt:formatNumber
                                                                                value="<%= detail.get(j).getORDER_AMOUNT() %>"
                                                                                pattern="#,###.0" />
                                                                        </td>
                                                                        <td>
                                                                            <fmt:formatNumber
                                                                                value="<%= detail.get(j).getORDER_VAT_AMT() %>"
                                                                                pattern="#,###.0" />
                                                                        </td>
                                                                        <td>
                                                                            <%=detail.get(j).getORDER_DATE()%>
                                                                        </td>
                                                                    </tr>
                                                                    <% } %>

                                                                        <% int remainingRows=pageRow - (endIndex -
                                                                            startIndex); for (int k=0 ; k <
                                                                            remainingRows ; k++) { %>
                                                                            <tr>
                                                                                <td>
                                                                                    <%=k+1+endIndex%>
                                                                                </td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                                <td></td>
                                                                            </tr>
                                                                            <% } %>
                                                                                <tr
                                                                                    style="border-top: 2px solid #333; border-bottom: 2px solid #333;">
                                                                                    <td colspan="6">합계</td>
                                                                                    <td colspan="2">
                                                                                        <fmt:formatNumber
                                                                                            value="<%= main.getORDER_AMT_MAIN() %>"
                                                                                            pattern="#,###" />
                                                                                    </td>
                                                                                    <td>
                                                                                        <fmt:formatNumber
                                                                                            value="<%= main.getORDER_VAT_AMT_MAIN() %>"
                                                                                            pattern="#,###" />
                                                                                    </td>
                                                                                    <td></td>
                                                                                </tr>
                                                            </tbody>
                                                            <tr style="height: 60px;">
                                                                <td>비고</td>
                                                                <td style="text-align: left; vertical-align: top; padding: 5px;"
                                                                    colspan="7">
                                                                    <%= main.getREFERENCE() %>
                                                                </td>
                                                            </tr>
                                                        </table>
                                                        <span style="margin-top: 20px; display: block;">
                                                            RoHS가 표기된 자재는 납품시 다음사항이 준수되어야 합니다. <br>
                                                            * 현품표에 RoHS마크가 표기되어 있어야 합니다. <br>
                                                            * 성적서에 원자재(Raw Material)과 제조업체명(원자재 Lot 카드와 동일하게) 을
                                                            기재하여야합니다.<br>
                                                            * 반기별로 재질 성적서를 제출하여야합니다.<br>
                                                        </span>
                                                        <div style="margin-top: 20px;">
                                                            <span
                                                                style="display: inline-block; width: 80%; padding-left: 20%; text-align: center;">
                                                                <%=i+1 %> of <%=totalPages%>
                                                            </span>
                                                            <span
                                                                style="display: inline-block; width: 18%; text-align: right;">삼우전자정밀(주)</span>
                                                        </div>
                                                    </div>
                                        </div>
                                        <%}%>
                                            </body>

                                </html>