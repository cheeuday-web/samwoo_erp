<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA300.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA300.EstimateService" />

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css"
          integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp"
          crossorigin="anonymous">
    <link rel="stylesheet" href="../../resources/css/report.css" />
    <script src="../../resources/js/report.js"></script>
    <title>Quotation</title>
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
        // min-height: 29.7cm;
            padding: 1.2cm;
            margin: 1cm auto;
            border-radius: 5px;
            box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
        }
        @page:first {
            size: A4;
            margin: 0mm;
        // margin-bottom: 15mm;
        }
        @page {
            size: A4;
            margin: 0mm;
            margin-top: 5mm;
        }
        @media print {
            html,
            body {
                width: 210mm;
            // height: 287mm;
            }
            .base_table .hie {
                min-height: 410px !important;
                height: auto !important;
                overflow: visible !important;
                display: table-row-group !important;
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
        }
        ul li {
            list-style: none;
        }
        .tit {
            margin-bottom: 40px;
            margin-top: 25px;
        }
        .tit h1 {
            text-align: center;
            font-size: 20px;
            position: relative;
            line-height: 40px;
            width: 100%;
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
        .base_table table {
            border-collapse: collapse;
            table-layout: fixed;
            border-right: none;
            border-left: none;
            border: solid 1px #333;
            margin-top: -1px;
        }
        .base_table th {
            border-left: 1px solid #666;
            background-color: #dcdcdc;
            border-bottom: 1px solid #666;
            padding: 4px;
            vertical-align: middle;
            letter-spacing: -0.5px;
            font-size: 11px;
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
        .base_table td:nth-child(1) {
            text-align: center;
        }
        .base_table td:nth-child(5),
        .base_table td:nth-child(6),
        .base_table td:nth-child(7) {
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
            min-height: 410px;
            height: auto;
        }
        .top_ar {
            display: flex;
        }
        .top_ar div {
            flex: 1;
        }
        .top_ar div .left {
            width: 30%;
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
    </style>
</head>
<body>
<%
    ServletContext sc = this.getServletContext();
    EstimateModel mainModel = dao.WSA305_01_MainService(request, sc);
    if (mainModel == null) {
%>
<script type="text/javascript">
    alert("No data found.<br>If the problem persists, please contact your administrator.");
    self.close();
</script>
<%
        return;
    }

    ArrayList<EstimateModel> detailModel = dao.WSA305_02_DetailList(request, sc);
    int itemCount = detailModel.size();

    String CONFORM = request.getParameter("CONFORM");
    request.setAttribute("CONFORM", CONFORM);

    String ENG_VERSION = request.getParameter("ENG_VERSION"); // English version flag
    request.setAttribute("ENG_VERSION", ENG_VERSION);

    String VAT_INC_FLAG = mainModel.getVAT_INC_FLAG();
    request.setAttribute("VAT_INC_FLAG", VAT_INC_FLAG);

    String FOR_FLAG = mainModel.getFOR_FLAG();
    request.setAttribute("FOR_FLAG", FOR_FLAG);

    String TOTAL_AMT_FLAG = request.getParameter("TOTAL_AMT_FLAG");
    request.setAttribute("TOTAL_AMT_FLAG", TOTAL_AMT_FLAG);

    int minRows = 20;
    int extraRows = 17;
    int firstPageRows = minRows;
    int nextPageRows = minRows + extraRows;

    //먼저 전체 데이터가 1페이지로 끝나는지 확인
    boolean isOnlyOnePage = (itemCount <= minRows);

    if (isOnlyOnePage) {
        // 1페이지만 있으면 모든 데이터를 첫 페이지에 표시
        minRows = 21;
    } else {
        // 2페이지 이상이면 첫 페이지는 21개로 제한
        minRows = 27;
    }

    boolean isBigoSep = false;
    if (itemCount <= 20){
        if ("true".equalsIgnoreCase(TOTAL_AMT_FLAG)){
            firstPageRows -= 2;
        }
        if ("true".equalsIgnoreCase(CONFORM)){
            firstPageRows -= 2;
        }

        if (firstPageRows < itemCount){
            firstPageRows = minRows;
            isBigoSep = true;
        }

    } else{
        if ("false".equalsIgnoreCase(TOTAL_AMT_FLAG) && "false".equalsIgnoreCase(CONFORM)){
            firstPageRows += 6;
        } else if ("true".equalsIgnoreCase(TOTAL_AMT_FLAG) && "true".equalsIgnoreCase(CONFORM)){
            firstPageRows += 0;
        } else{
            if ("false".equalsIgnoreCase(TOTAL_AMT_FLAG)){
                firstPageRows += 3;
            }
            if ("false".equalsIgnoreCase(CONFORM)){
                firstPageRows += 3;
            }
        }

        if (firstPageRows > itemCount){
            isBigoSep = true;
        }
    }


    List<List<EstimateModel>> pages = new ArrayList<>();
    int index = 0;

    // 첫 페이지
    int end = Math.min(index + firstPageRows, itemCount);
    pages.add(detailModel.subList(index, end));
    index = end;

    // 나머지 페이지
    while (index + nextPageRows < itemCount) {
        end = index + nextPageRows;
        pages.add(detailModel.subList(index, end));
        index = end;
    }

    // 마지막 페이지
    if (index < itemCount) {
        pages.add(detailModel.subList(index, itemCount));
    }

    int rowNumber = 1;
    for (int pageIdx = 0; pageIdx < pages.size(); pageIdx++) {
        List<EstimateModel> pageItems = pages.get(pageIdx);
        boolean isFirstPage = (pageIdx == 0);
        boolean isLastPage = (pageIdx == pages.size() - 1);
        int maxRows = isFirstPage ? firstPageRows : nextPageRows;

%>
<div class="page">

        <% if (isFirstPage) { %>
    <div class="btn no-print-page">
        <a onclick="printDiv('printableArea')"><button>Print</button></a>
        <a onclick="javascript:self.close()"><button>Close</button></a>
    </div>

    <div class="tit">
        <c:if test="${CONFORM == 'true'}">
        <div class="conform" align="right" style="display: block;">
            </c:if>
            <c:if test="${CONFORM == 'false'}">
            <div class="conform" align="right" style="display: none;">
                </c:if>
                <table border="0" cellspacing="0" cellpadding="0">
                    <tr>
                        <th>Prepared</th>
                        <th>Reviewed</th>
                        <th>Checked</th>
                        <th>Approved</th>
                    </tr>
                    <tr>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                    </tr>
                </table>
            </div>
            <h1>QUOTATION</h1>
        </div>
        <div class="top_ar">
            <div>
            <span style="width: 100%; display: inline-block; padding-bottom: 6px;">
            No. <%=mainModel.getESTIMATE_NO() %>
            </span>
                <span class="left"> Buyer</span>
                <span>:</span> <span class="right"><%=mainModel.getCUSTOMER_NAME() %></span>
                <span class="left"> C.C </span>
                <span>:</span> <span class="right"><%=mainModel.getCUST_CHARGE() %></span>
                <span class="left"> Payment terms</span>
                <span>:</span> <span class="right"><%=mainModel.getPAY_METHOD() %></span>
                <span class="left"> Valid Period </span>
                <span>:</span> <span class="right"><%=mainModel.getVALID_TERM() %></span>
                <span class="left"> Date</span>
                <span>:</span> <span class="right"><%=mainModel.getEST_APP_DATE().substring(0,4) + "-" + mainModel.getEST_APP_DATE().substring(4,6) + "-" + mainModel.getEST_APP_DATE().substring(6,8)%></span>
                <span class="left"> Contact</span>
                <span>:</span> <span class="right"><%=mainModel.getSALE_CHARGE_ENG_SNAME() %></span>
                <span class="left"> Contact e-mail</span>
                <span>:</span> <span class="right"><%=mainModel.getE_MAIL() %></span>
                <span class="left">Incoterms</span>
                <span>:</span> <span class="right"><%=mainModel.getINCORMS() %></span>
            </div>
            <div style="flex: 1;">
                <span class="left"></span>
                <span style="width: 100%; display: inline-block; font-size: 15px; font-weight: bold;color: navy;"><%=mainModel.getMYCOMPANY_NAME_ENG() %></span>
                <span style="width: 100%; display: inline-block; padding-bottom: 5px;"><%=mainModel.getMYCOMPANY_ADDRESS_ENG() %></span>
                <span class="left">TEL</span>
                <span>:</span> <span class="right"><%=mainModel.getMYCOMPANY_TELEPHONE_ENG() %></span>
                <span class="left"> FAX</span>
                <span>:</span> <span class="right"><%=mainModel.getMYCOMPANY_FACSIMILE_ENG() %></span>
                <span class="left"> CEO</span>
                <span>:</span> <span class="right"><%=mainModel.getMYCOMPANY_PRESIDENT_ENG() %></span>
                <span class="left"> Website </span>
                <span>:</span>
                <span class="right"> <%=mainModel.getMYCOMPANY_HOMEPAGE() %>
            <div style=" position: absolute; margin-top: -30px; margin-left:120px">
                <img src="../../../resources/images/stamp.png" style="width: 50px; height: 50px;" />
            </div>
            </span>
            </div>
        </div>
        <c:choose>
            <c:when test="${TOTAL_AMT_FLAG eq 'true' }">
                <div style="margin-bottom: 15px; margin-top: 15px; border-bottom: 1px solid #333;  width: 280px; padding-bottom: 5px;">
                    <span style="font-weight: bold;">Total amount : </span>
                    <span style="width: 100px;text-align: right; display: inline-block; font-size: 16px; font-weight: 500;">
                        <fmt:formatNumber value="<%=mainModel.getTOTAL_AMT() %>" pattern="#,##0" />
                    </span>
                    <c:if test ="${VAT_INC_FLAG eq '1' }">
                        <span> (VAT Separated)  </span>
                    </c:if>
                </div>
            </c:when>
            <c:otherwise>
                <div style="margin-bottom: 15px; margin-top: 15px;"></div>
            </c:otherwise>
        </c:choose>

        <% } %>

        <div class="base_table">
            <table>
                <colgroup>
                    <col style="width: 50px;">
                    <col style="width: 500px;">
                    <col style="width: 400px;">
                    <col style="width: 100px;">
                    <col style="width: 100px;">
                    <col style="width: 200px;">
                    <col style="width: 200px;">
                    <col style="width: 200px;">
                </colgroup>
                <tr>
                    <th>No.</th>
                    <th>Part Name</th>
                    <th>Description</th>
                    <th>Unit</th>
                    <th>Q'ty</th>
                    <th>Unit price</th>
                    <th>Total<br>Amount</th>
                    <th>Remark</th>
                </tr>
                <tbody class="hie">
                <% for (EstimateModel item : pageItems) { %>
                <tr>
                    <td><%= rowNumber++ %></td>
                    <td><%= item.getITEM_NAME() %></td>
                    <td><%= item.getITEM_SPEC() %></td>
                    <td style="text-align: center;"><%= item.getITEM_UNIT() %></td>
                    <td>
                        <fmt:formatNumber value="<%= item.getESTIMATE_QTY() %>" pattern="#,##0" />
                    </td>
                    <td>
                        <c:if test="${ENG_VERSION  == '1'}">
                            <%= (mainModel.getCUR_SYMBOL().equals("\\") ? "\u20A9" : mainModel.getCUR_SYMBOL()) %>
                            <fmt:formatNumber value="<%= item.getESTIMATE_UPRICE() %>" pattern="#,##0.000" />
                        </c:if>
                        <c:if test="${ENG_VERSION  != '1'}">
                            <fmt:formatNumber value="<%= item.getESTIMATE_UPRICE() %>" pattern="#,##0" />
                        </c:if>
                    </td>
                    <td>
                        <c:if test="${ENG_VERSION  == '1'}">
                            <%= (mainModel.getCUR_SYMBOL().equals("\\") ? "\u20A9" : mainModel.getCUR_SYMBOL()) %>
                            <fmt:formatNumber value="<%= item.getESTIMATE_AMOUNT() %>" pattern="#,##0" />
                        </c:if>
                        <c:if test="${ENG_VERSION  != '1'}">
                            &#8361;
                            <fmt:formatNumber value="<%= item.getESTIMATE_AMOUNT() %>" pattern="#,##0" />
                        </c:if>
                    </td>
                    <td><%= item.getBIGO2() %></td>
                        <% } %>

                    <%-- 빈 줄 추가 --%>
                        <%
          int endAddRow = maxRows;
          if (isLastPage){
            if (isFirstPage){
                endAddRow = maxRows - pageItems.size();
            } else{
                if (maxRows - pageItems.size() >= 6){
                    endAddRow = maxRows - pageItems.size()-6;
                } else{
                    endAddRow = maxRows - pageItems.size();
                    isBigoSep = true;
                }
//              endAddRow = maxRows - pageItems.size() >= 9 ? maxRows - pageItems.size()-9 : maxRows - pageItems.size();
            }
            for (int i = 0; i < endAddRow; i++) { %>
                <tr>
                    <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                </tr>
                <% }
                    if (!isBigoSep){

                %>
                <tr style="border-top: 1px solid #999;height: 150px;">
                    <td>Remark</td>
                    <td colspan="7" style="white-space: pre-line;">
                        <textarea style="white-space: pre-line; width: 100%; height:  100%; resize: none; background: transparent; border: none;font-size:12px" disabled><%= mainModel.getBIGO1() %></textarea>
                    </td>
                </tr>
                <%
                        }
                    }
                %>

                </tbody>
            </table>
        </div>
    </div>
        <% }
    if (isBigoSep){
        System.out.println("here?");
              %>
    <div class="page">
        <div class="base_table">
            <table>
                <colgroup>
                    <col style="width: 50px;">
                    <col style="width: 500px;">
                    <col style="width: 400px;">
                    <col style="width: 100px;">
                    <col style="width: 100px;">
                    <col style="width: 200px;">
                    <col style="width: 200px;">
                    <col style="width: 200px;">
                </colgroup>
                <tbody class="hie">
                <tr style="border-top: 1px solid #999;height: 150px;">
                    <td>Remark</td>
                    <td colspan="7" style="white-space: pre-line;">
                        <textarea style="white-space: pre-line; width: 100%; height:  100%; resize: none; background: transparent; border: none;font-size:12px" disabled><%= mainModel.getBIGO1() %></textarea>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
            <%
    }
%>
</body>
</html>