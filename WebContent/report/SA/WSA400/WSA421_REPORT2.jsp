<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA400.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<jsp:useBean id="dao" class="com.report.service.SA.WSA400.WSA421Service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="../../resources/css/report.css" />
  <script src="../../resources/js/report.js"></script>
  <title>거래명세서</title>

  <style type="text/css">
    .no-print {
      display: table-cell;
    }

    @media print { 
      .no-print {
        display: none !important;
      }
    }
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

    ul li {
      list-style: none;
    }

    .clear {
      clear: both;
    }

    .page {
      width: 21cm;
      min-height: 29.7cm;
      padding: 1.5cm;
      margin: 1cm auto;
      border-radius: 5px;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    }

    @page {
      size: A4;
      margin: 0;
    }

    .check_txt ul li {
      float: left;
      font-size: 12px;
      width: 100%;
      text-align: center;
      margin-bottom: 10px;
      font-weight: 400
    }


    .base_table table {
      border-collapse: collapse;
      table-layout: fixed;
      width: 100%;
    }


    .base_table04 table {
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: -1px;
    }

    .base_table04 th {
      border: 1px solid #333;
      background-color: #dcdcdc;
      padding: 1px;
      vertical-align: middle;
      font-size: 10px;
      line-height: 160%;
      font-weight: 500;
      color: #000;
      height: 25px;
    }


    .base_table table {
      border: none;
    }

    .text-a td:nth-last-child(1),
    .text-a td:nth-last-child(2),
    .text-a td:nth-last-child(3),
    .text-a td:nth-last-child(4),
    .text-b td:nth-last-child(2),
    .text-b td:nth-last-child(5) {
      text-align: right !important;
    }

    .text-b td {
      text-align: center !important;
    }

    .text-b td:nth-last-child(1),
    .text-b td:nth-last-child(3),
    .text-b td:nth-last-child(4) {
      text-align: center !important;
    }



    .text-a td:nth-child(2),
    .text-b td:nth-child(2),
    .text-b td:nth-child(3) {
      border-right: 1px solid #fff;
    }

    .base_table04 table {
      border: 1px solid #333;
    }

    .base_table04 td {
      border-left: 1px solid #333;
      border-right: 1px solid #333;
      font-size: 10px;
      padding: 0px 4px;
      vertical-align: middle;
      color: #000;
      text-align: left;
      overflow-wrap: break-word;
      line-height: 150%;
      height: 17px;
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

    .text-right {
      text-align: right !important;
    }

    .line_dott {
      border-bottom: 1px #000 dashed;
      margin-bottom: 10px;
      margin-top: 10px;
    }


    .diagonal {
      background-image: linear-gradient(to left top, transparent calc(50% - 1px), #333, transparent calc(50% + 1px));
      background-size: 120% 120%;
      background-position: center;
    }

    .text-a td.hs-info[colspan="6"] {
      text-align: left !important;
      border-bottom: 1px solid #333;
      border-top: 1px solid #333;
      border-right: 1px solid #333 !important;
    }

    @media print {
      .page {
        margin: 0;
        padding-top: 60px;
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
  ServletContext sc = this.getServletContext(); 
  ArrayList<WSA421Model> mainList = dao.WSA421_01_MainService(request, sc); // 메인
  ArrayList<WSA421Model> detailList =  dao.WSA421_02_DetailList(request, sc); // 디테일
  ArrayList<WSA421Model> detailList3= dao.WSA421_03_DetailList(request, sc); // 패킹리스트

  int titleIdx = 1;
  int startIdx_Detail = 0;
  int endIdx_Detail = 0;
  int remainingRows_Detail = 0;

  int startIdx_Packing = 0;
  int endIdx_Packing = 0;
  int remainingRows_Packing = 0;

  String prevHsCd = "";
  boolean showHs = false;

  WSA421Model WSA421_02Model = null;
  WSA421Model WSA421_03Model = null;


  if ( detailList == null || detailList.size() == 0) {
    %>
    <script type="text/javascript">
        alert("데이터가 존재하지 않습니다. \n계속 문제가 있을 경우 관리자에게 문의해주세요.");
        self.close();
    </script>
    <%
    return;
  }

  if ( mainList == null || mainList.size() == 0) {
    %>
    <script type="text/javascript">
        alert("메인 정보가 존재하지 않습니다. \n계속 문제가 있을 경우 관리자에게 문의해주세요.");
        self.close();
    </script>
    <%
    return;
  }

  int totalMainSize = mainList.size(); // 메인
  int detailSize = detailList.size(); //디테일
  int packingSize = detailList3.size(); // 패킹

  // 디테일 사이즈가 10개가 넘으면 페이지 분할적용 위한 사이즈 적용
  int pageSize = (detailSize <= 10) ? 10 : 20;
  int detailPages = (int) Math.ceil((double) detailSize / pageSize);

  int packSize = (packingSize <= 10) ? 10 : 20;
  int sepPackingPages = (int) Math.ceil((double) packingSize / packSize);

  int totalPages = 0;

  if ( (detailSize <= 10) && (packingSize <= 10) ) {
    totalPages = 1;
  } else {
    totalPages = detailPages + sepPackingPages;
  }

  String  cntPn = detailList.get(0).getDESC1().length() > 0 ? "Y" :"N";
  
  request.setAttribute("sepPackingPages", sepPackingPages);
  request.setAttribute("detailPages", detailPages);
  request.setAttribute("cntPn", cntPn);
  request.setAttribute("totalPages", totalPages);

  // System.out.println("디테일 사이즈 : " + detailPages);
  // System.out.println("패킹 사이즈 : " + sepPackingPages);
  // System.out.println("전체 사이즈 : " + totalPages);

  String customer_c = (String)mainList.get(0).getCUSTOMER_CODE();
  String consignee_c = (String)mainList.get(0).getCONSIGNEE_CODE();

  String matchCustomer = customer_c.equals(consignee_c) ? "Y" : "N";
  request.setAttribute("matchCustomer", matchCustomer);

  int matchSize = matchCustomer.equals("Y") ? 1 : 2;


  String ctNo = "";
  if (detailList3 != null && detailList3.size() > 0) {
    String minCt = "";
    String maxCt = "";

    for (int ctIdx = 0; ctIdx < detailList3.size(); ctIdx++) {
      WSA421Model ctModel = detailList3.get(ctIdx);
      if (ctModel == null || ctModel.getCT_NO() == null) {
        continue;
      }

      String normalizedCt = ctModel.getCT_NO().replace(" ", "").trim();
      if (normalizedCt.length() == 0) {
        continue;
      }

      String leftPart = normalizedCt.length() >= 2 ? normalizedCt.substring(0, 2) : normalizedCt;
      String rightPart = normalizedCt.length() >= 2 ? normalizedCt.substring(normalizedCt.length() - 2) : normalizedCt;

      if (minCt.length() == 0 || leftPart.compareTo(minCt) < 0) {
        minCt = leftPart;
      }

      if (maxCt.length() == 0 || rightPart.compareTo(maxCt) > 0) {
        maxCt = rightPart;
      }
    }

    if (minCt.length() > 0 && maxCt.length() > 0) {
      ctNo = minCt.equals(maxCt) ? minCt : minCt + " - " + maxCt;
    }
  }
  request.setAttribute("ctNo", ctNo);

  for(int t=0; t<matchSize; t++){
    request.setAttribute("t", t);

    for(int i=0; i<totalPages; i++){
      request.setAttribute("i", i);

      int mainIndex = (i < mainList.size()) ? i : 0;
      WSA421Model WSA421_Main = mainList.get(mainIndex);
      %>
      <div class="page">
      <%
      if( t==0 && i==0 ){
        %>
        <div class="btn no-print-page">
          <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
          <a onclick="javascript:self.close()"><button>닫기</button></a>
        </div>
        <%
      } // if( t=0 && i=0 )

      %>

        <div style="margin-top: 0.2cm;" class="base_table04 mg_1p clear">
          <!-- 헤더 -->
          <table>
            <colgroup>
              <col style="width: 408px;">
              <col style="width: 80px;">
              <col style="width: 110px;">
              <col style="width: 100px;">
              <col style="width: 100px;">
            </colgroup>

            <tr>
              <td style="border-bottom: 0; border-top: 1px solid #fff; border-left: 1px solid #fff;" rowspan="3">
                <div style="position: absolute; margin-top: -30px;">
                  <c:choose>
                    <c:when test="${t eq 0}">
                      <img src="../../../resources/images/samwoo_logo.png" />
                    </c:when>
                    <c:otherwise>
                      <img src="../../../resources/images/samwoo_consignee_logo.png" />
                    </c:otherwise>
                  </c:choose>
                </div>
                <div style="font-size: 22px; padding-top: 10px; font-weight: 600; line-height: 16px; text-align: center; display: inline-block; width: 100%; padding: 8px;">
                  <br> 
                  <c:choose>
                    <c:when test="${(totalPages == 1) or (i < detailPages) }">
                      Commercial Invoice
                    </c:when>
                    <c:when test="${(totalPages > 1) and (i >= detailPages)}">
                      Packing List
                    </c:when>
                  </c:choose>
                </div>
              </td>
              <th>Invoice No.</th>
              <td style="border-bottom: 1px solid #333;"><%= WSA421_Main.getCI_NO() %></td>
              <th>Date</th>
              <td style="border-bottom: 1px solid #333;"><%= WSA421_Main.getSHIP_ORDER_DATE() %></td>
            </tr>
            <tr>
              <th>Incoterm</th>
              <td><%= WSA421_Main.getINCOTERMS_DL() %></td>
              <th>Payment term</th>
              <td><%= WSA421_Main.getPAYMENT() %></td>
            </tr>
          </table>

          <table>
            <colgroup>
              <col style="width:400px;">
              <col style="width: 400px;">
            </colgroup>

            <tr>
              <th style="text-align: left;">Seller/Shipper/Exporter</th>
              <th style="text-align: left;">Buyer
                <c:if test="${matchCustomer eq 'Y'}">
                  (if other than consignee)
                </c:if>
              </th>
            </tr>
            <tr>
              <td>SAM WOO ELECTRONICS CO., LTD.</td>
              <td>
                <c:if test="${matchCustomer eq 'N'}">
                  <%= WSA421_Main.getCUSTOMER_ENG_NAME() %>
                </c:if>
              </td>
            </tr>
            <tr>
              <td>148, Gongdan 1-daero 196beon-gil, Siheung-si,</td>
              <td>
                <c:if test="${matchCustomer eq 'N'}">
                  <%= WSA421_Main.getCUSTOMER_ENG_ADDRESS() %>
                </c:if>
                <c:if test="${matchCustomer eq 'Y'}">
                  "SAME AS CONSIGNEE"
                </c:if>
              </td>
            </tr>
            <tr><td>Gyeonggi-do, 15098, Republic of Korea</td><td></td></tr>
            <tr>
              <td>Tel : 82-31-432-0035</td>
              <td>
                <c:if test="${matchCustomer eq 'N'}"> 
                  Tel : <%= WSA421_Main.getCUSTOMER_TEL() %> 
                </c:if>
              </td>
            </tr>
            <tr>
              <td>Fax : 82-31-433-6167~8</td>
              <td>
                <c:if test="${matchCustomer eq 'N'}">
                  Attn : <%= WSA421_Main.getCUSTOMER_CHARGE() %>
                </c:if>
              </td>
            </tr>
            <tr>
              <th style="text-align: left;">Consignee</th>
              <th style="text-align: left;">Shipment information</th>
            </tr>
            <tr>
              <td><%= WSA421_Main.getCONSIGNEE_ENG_NAME() %></td>
              <td><span style="width: 70px; display: inline-block;">Ship Via</span><%= WSA421_Main.getCARRIAGE_ITEM() %></td>
            </tr>
            <tr>
              <td><%= WSA421_Main.getCONSIGNEE_ENG_ADDRESS() %></td>
              <td>
                <%
                  String po =
                          (i == 0)
                                  ? WSA421_Main.getCUST_ORDER_NO()
                                  : WSA421_Main.getCONSIGNEE_ORDER_NO();

                  if (po != null && !po.trim().isEmpty()) {
                %>
                <span style="width: 70px; display: inline-block;">Customer PO</span>
                <%= po %>
                <% } %>
              </td>
            </tr>
            <tr><td></td><td></td></tr>
            <tr><td></td><td></td></tr>
            <tr>
              <td>Tel: <%= WSA421_Main.getCONSIGNEE_TEL() %></td>
              <td><span style="width: 70px; display: inline-block;">From</span><%= WSA421_Main.getLOADING() %></td>
            </tr>
            <tr>
              <td>Atten: <%= WSA421_Main.getCONSIGNEE_CHARGE() %></td>
              <td><span style="width: 70px; display: inline-block;">To</span><%= WSA421_Main.getDESTINATION() %></td>
            </tr>
          </table>
          <br>

          <c:choose>
            <c:when test="${(totalPages == 1) or (i < detailPages) }">
              <!-- 품목 -->
              <table class="text-a">
                <!-- 제목 -->
                <tr>
                  <th rowspan="2" style="width: 110px;"> Shipping marks <br> No. & kind of pkgs</th>
                  <th colspan="3" style="width: 350px;"> Goods description / Connector</th>
                  <th rowspan="2" style="width: 70px;"> Quantity <br> (PCS)</th>
                  <th rowspan="2" style="width: 80px;"> Unit price <br> (<%=WSA421_Main.getCURRENCY_NAME() %>)</th>
                  <th rowspan="2" style="width: 80px;">Amount <br> (<%=WSA421_Main.getCURRENCY_NAME() %>)</th>
                  <th class="no-print" rowspan="2" style="width: 30px;"></th>
                </tr>
                <tr>
                  <th style="width: 70px;">PO number</th>
                  <c:choose>
                    <c:when test="${cntPn eq 'Y'}">
                      <th style="width: 190px;">Part Name</th>
                      <th style="width: 90px;">Customer P/N</th>
                    </c:when>
                    <c:otherwise>
                      <th colspan="2" style="width: 280px;">Part Name</th>
                    </c:otherwise>
                  </c:choose>
                </tr>

                <%

                titleIdx = 1;
                startIdx_Detail = i * pageSize;
                endIdx_Detail = Math.min((i + 1) * pageSize, detailSize);

                request.setAttribute("titleIdx", titleIdx);
                request.setAttribute("startIdx_Detail", startIdx_Detail);
                request.setAttribute("endIdx_Detail", endIdx_Detail);

                for(int j = startIdx_Detail; j < endIdx_Detail; j++) {
                  request.setAttribute("j", j);
                  WSA421_02Model = detailList.get(j);

                  String currentHsCd = WSA421_02Model.getHS_CD();
                  showHs = !currentHsCd.equals(prevHsCd);

                  if(j == 0 && currentHsCd.equals("")){
                    showHs = true;
                  }

                  request.setAttribute("showHs", showHs);
                  request.setAttribute("currentHsCd", currentHsCd);
                  request.setAttribute("WSA421_02Model", WSA421_02Model);

                  %>
                  <c:choose>
                    <c:when test="${showHs}">
                      <tr>
                        <td style = "text-align: center !important;"> 
                          <c:choose>
                            <c:when test="${titleIdx == 1}">
                              <%= WSA421_Main.getDESTINATION() %>
                            </c:when>
                            <c:when test="${titleIdx == 2}">
                              CT_NO.${ctNo}
                            </c:when>
                            <c:when test="${titleIdx == 3}">
                              MADE IN KOREA
                            </c:when>
                          </c:choose>
                        </td>
                        <td colspan="6" class="hs-info">
                          * HS code. ${currentHsCd}
                          <c:choose>
                            <c:when test="${WSA421_02Model.ITEM_PLANT_CODE eq '001'}">
                              : Connection and contact elements for wires and cables
                            </c:when>
                            <c:when test="${WSA421_02Model.ITEM_PLANT_CODE eq '002'}">
                              : Cable Assembly
                            </c:when>
                            <c:when test="${WSA421_02Model.ITEM_PLANT_CODE eq '003'}">
                              : Cable assembly fitted with connector
                            </c:when>
                            <c:otherwise>
                              ${WSA421_02Model.ITEM_PLANT_CODE}
                            </c:otherwise>
                          </c:choose>
                        </td>
                        <td class="no-print"></td>
                        <%
                          titleIdx += 1;
                          request.setAttribute("titleIdx", titleIdx);
                        %>
                      </tr>
                      <tr data-order-no="<%= WSA421_02Model.getORDER_NO() %>" data-order-histno="<%= WSA421_02Model.getORDER_HISTNO() %>" data-order-seqno="<%= WSA421_02Model.getORDER_SEQNO() %>" data-type="detail" data-order-qty="<%= WSA421_02Model.getORDER_QTY() %>" data-amount="<%= (t == 0 ? WSA421_02Model.getF_AMOUNT() : WSA421_02Model.getF_AMOUNT2()) %>">
                        <td style = "text-align: center !important;"> 
                          <c:choose>
                            <c:when test="${titleIdx == 1}">
                              <%= WSA421_Main.getDESTINATION() %>
                            </c:when>
                            <c:when test="${titleIdx == 2}">
                              CT_NO.${ctNo}
                            </c:when>
                            <c:when test="${titleIdx == 3}">
                              MADE IN KOREA
                            </c:when>
                          </c:choose>
                        </td>
                        <c:choose>
                          <c:when test="${t eq 0}">
                            <td>
                              ${WSA421_02Model.CUST_ORDER_NO}
                              ${ORDER_GBN}
                            </td>
                          </c:when>
                          <c:otherwise>
                            <td>
                              ${WSA421_02Model.CONSIGNEE_ORDER_NO}
                              ${ORDER_GBN}
                            </td>
                          </c:otherwise>
                        </c:choose>
                        <c:choose>
                          <c:when test="${cntPn eq 'Y'}">
                            <td><%= WSA421_02Model.getMATERIAL_NAME() %></td>
                            <td><%= WSA421_02Model.getDESC1() %></td>
                          </c:when>
                          <c:otherwise>
                            <td colspan="2"><%= WSA421_02Model.getMATERIAL_NAME() %></td>
                          </c:otherwise>
                        </c:choose>
                        <td> 
                          <fmt:formatNumber value="<%= WSA421_02Model.getORDER_QTY() %>" pattern="#,###" /> 
                        </td>
                        
                        <c:choose>
                          <c:when test="${t == 0}">
                            <td><fmt:formatNumber value="${WSA421_02Model.f_UPRICE}" pattern="#,###.00" /></td>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_AMOUNT}" pattern="#,###.00" /></td>
                          </c:when>
                          <c:otherwise>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_UPRICE2}" pattern="#,###.00" /></td>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_AMOUNT2}" pattern="#,###.00" /></td>
                          </c:otherwise>
                        </c:choose>
                        <td class="no-print">
                          <button type="button" onclick="removeRow(this)" style="cursor: pointer;">X</button>
                        </td>
                      </tr>
                    </c:when>
                    <c:otherwise>
                      <tr data-order-no="<%= WSA421_02Model.getORDER_NO() %>" data-order-histno="<%= WSA421_02Model.getORDER_HISTNO() %>" data-order-seqno="<%= WSA421_02Model.getORDER_SEQNO() %>" data-type="detail" data-order-qty="<%= WSA421_02Model.getORDER_QTY() %>" data-amount="<%= (t == 0 ? WSA421_02Model.getF_AMOUNT() : WSA421_02Model.getF_AMOUNT2()) %>">
                        <td style = "text-align: center !important;"> 
                          <c:choose>
                            <c:when test="${titleIdx == 1}">
                              <%= WSA421_Main.getDESTINATION() %>
                            </c:when>
                            <c:when test="${titleIdx == 2}">
                              CT_NO.${ctNo}
                            </c:when>
                            <c:when test="${titleIdx == 3}">
                              MADE IN KOREA
                            </c:when>
                          </c:choose>
                        </td>
                        <c:choose>
                          <c:when test="${t eq 0}">
                            <td>${WSA421_02Model.CUST_ORDER_NO}</td>
                          </c:when>
                          <c:otherwise>
                            <td>${WSA421_02Model.CONSIGNEE_ORDER_NO}</td>
                          </c:otherwise>
                        </c:choose>
                        <c:choose>
                          <c:when test="${cntPn eq 'Y'}">
                            <td><%= WSA421_02Model.getMATERIAL_NAME() %></td>
                            <td><%= WSA421_02Model.getDESC1() %></td>
                          </c:when>
                          <c:otherwise>
                            <td colspan="2"><%= WSA421_02Model.getMATERIAL_NAME() %></td>
                          </c:otherwise>
                        </c:choose>
                        <td> 
                          <fmt:formatNumber value="<%= WSA421_02Model.getORDER_QTY() %>" pattern="#,###" /> 
                        </td>
                        
                        <c:choose>
                          <c:when test="${t == 0}">
                            <td><fmt:formatNumber value="${WSA421_02Model.f_UPRICE}" pattern="#,###.00" /></td>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_AMOUNT}" pattern="#,###.00" /></td>
                          </c:when>
                          <c:otherwise>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_UPRICE2}" pattern="#,###.00" /></td>
                            <td><fmt:formatNumber value="${WSA421_02Model.f_AMOUNT2}" pattern="#,###.00" /></td>
                          </c:otherwise>
                        </c:choose>
                        <td class="no-print">
                          <button type="button" onclick="removeRow(this)" style="cursor: pointer;">X</button>
                        </td>
                      </tr>
                    </c:otherwise>
                  </c:choose>

                  <%

                  prevHsCd = currentHsCd; // 마지막에 현재 값을 저장
                  request.setAttribute("prevHsCd", prevHsCd);
                  titleIdx += 1;
                  request.setAttribute("titleIdx", titleIdx);

                }

                remainingRows_Detail = pageSize - (endIdx_Detail - startIdx_Detail);
                for (int q = 0; q < remainingRows_Detail; q++) {
                  %>
                  <tr>
                    <td></td>
                    <td></td>
                    <c:choose>
                      <c:when test="${cntPn eq 'Y'}">
                        <td></td>
                        <td></td>
                      </c:when>
                      <c:otherwise>
                        <td colspan="2"></td>
                      </c:otherwise>
                    </c:choose>
                    <td></td>
                    <td></td>
                  </tr>
                  <%
                }
                %>

                <!-- 합계 -->
                <c:if test="${(i == detailPages-1 ) }">
                  <tr style="border-top: 1px solid #333;">
                    <td style="border-left: 1px solid #fff;border-bottom: 1px solid #fff; font-size: 8px;" colspan="3"> </td>
                    <td style="text-align: center !important; border-right: 1px solid #333;">Total </td>
                    <td> <span class="js-detail-total-qty"><fmt:formatNumber value="<%= WSA421_02Model.getSUM_ORDER_QTY() %>" pattern="#,###" /></span>PCS </td>
                    <td class="diagonal"></td>
                    <c:choose>
                      <c:when test="${t == 0}">
                        <td> <span class="js-detail-total-amount"><fmt:formatNumber value="<%= WSA421_02Model.getSUM_F_AMOUNT() %>" pattern="#,###.00" /></span> </td>
                      </c:when>
                      <c:otherwise>
                        <td> <span class="js-detail-total-amount"><fmt:formatNumber value="<%= WSA421_02Model.getSUM_F_AMOUNT2() %>" pattern="#,###.00" /></span> </td>
                      </c:otherwise>
                    </c:choose>
                    
                  </tr>
                </c:if>
              </table>
            </c:when>
          </c:choose>

          <c:choose>
            <c:when test="${totalPages == 1 }">
              <br>
              <div style="font-weight: 600; padding-bottom: 5px;">Packing list</div>
            </c:when>
          </c:choose>

          <c:choose>
            <c:when test="${(totalPages == 1) or (i >= detailPages) }">
              <table class="text-b">
                <tr>
                  <th rowspan="2" style="width: 60px;"> <br> C/T No</th>
                  <th colspan="3" style="width: 380px;"> Goods description</th>
                  <th rowspan="2" style="width: 70px;"> Box Q'ty <br> (EA)</th>
                  <th rowspan="2" style="width: 80px;"> Weight <br> (Kgs)</th>
                  <th rowspan="2" style="width: 80px;"> Total Weight <br> (Kgs)</th>
                  <th rowspan="2" style="width: 90px;"> Box size <br> (cm²/box)</th>
                  <th class="no-print" rowspan="2" style="width: 30px;"></th>
                </tr>
                  <tr>
                  <th style="width: 80px;">PO number</th>
                  <th colspan="2" style="width: 300px;">Part Name</th>
                </tr>

                <%
                if (totalPages == 1){
                  startIdx_Packing = i * packSize;
                  endIdx_Packing = Math.min((i + 1) * packSize, packingSize);
                }else{
                  startIdx_Packing = (i-detailPages) * packSize;
                  endIdx_Packing = Math.min(((i-detailPages) + 1) * packSize, packingSize);
                }
                

                for(int k = startIdx_Packing; k < endIdx_Packing; k++) {
                  WSA421_03Model = detailList3.get(k);
                  %>
                  <tr data-order-no="<%= WSA421_03Model.getORDER_NO() %>" data-order-histno="<%= WSA421_03Model.getORDER_HISTNO() %>" data-order-seqno="<%= WSA421_03Model.getORDER_SEQNO() %>" data-type="packing" data-pack-box-qty="<%= WSA421_03Model.getPACK_BOX_QTY() %>" data-pack-total-kg="<%= WSA421_03Model.getPACK_KG() * WSA421_03Model.getPACK_BOX_QTY() %>">
                    <td  style = "text-align: center;"> <%= WSA421_03Model.getCT_NO() %></td>
                    <td> <%= WSA421_03Model.getPACK_PO_NO() %></td>
<%--                    <td><%= WSA421_Main.getCUST_ORDER_NO() %></td>--%>
                    <td style="text-align: left !important;"> <%= WSA421_03Model.getMATERIAL_NAME() %></td>
                    <td> <fmt:formatNumber value="<%= WSA421_03Model.getPACK_QTY() %>" pattern="#,###" /></td>
                    <td style="text-align: center !important;"> <fmt:formatNumber value="<%= WSA421_03Model.getPACK_BOX_QTY() %>" pattern="#,###" />EA</td>
                    <td style="text-align: center !important;"> <fmt:formatNumber value="<%= WSA421_03Model.getPACK_KG() %>" pattern="#,###.00" />Kgs</td>
                    <td> <fmt:formatNumber value="<%= WSA421_03Model.getPACK_KG()*WSA421_03Model.getPACK_BOX_QTY() %>" pattern="#,###.00" />Kgs</td>
                    <td style="text-align: center !important;"> <%= WSA421_03Model.getBOX_SIZE() %></td>
                    <td class="no-print">
                      <button type="button" onclick="removeRow(this)" style="cursor: pointer;">X</button>
                    </td>
                  </tr>
                  <%
                }

                remainingRows_Packing = packSize - (endIdx_Packing - startIdx_Packing);
                for (int q = 0; q < remainingRows_Packing; q++) {
                  %>
                  <tr>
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
                %>

                <!-- 합계 -->
                <c:if test="${(totalPages == 1) or (i == sepPackingPages) }">
                  <tr style="border-top: 1px solid #333;">
                    <td style="border-left: 1px solid #fff;border-bottom: 1px solid #fff; font-size: 8px;" colspan="4"> </td>
                    <td style="text-align: center !important; border-right: 1px solid #333;" >
                      <span class="js-pack-total-box-qty"><fmt:formatNumber value="<%= WSA421_03Model.getSUM_PACK_BOX_QTY() %>" pattern="#,###" /></span>EA  
                    </td>
                    <td class="diagonal" style="border-right: 1px solid #333;"></td>
                    <td style="text-align: center !important;"><span class="js-pack-total-kg"><fmt:formatNumber value="<%= WSA421_03Model.getSUM_PACK_KG() %>" pattern="#,###.00" /></span>Kgs</td>
                    <td class="diagonal"></td>
                  </tr>
                </c:if>
              </table>
            </c:when>
          </c:choose>


          <c:choose>
            <c:when test="${(totalPages == 1) or (i == detailPages-1) or (i == sepPackingPages) }">
              <div style="float: right; width: 200px; margin: 15px 0;">
                <div><img src="../../../resources/images/samwoo_si.gif"></div>
                <div style="border: 1px solid #333;"></div>
                <div style="font-weight: 600;">Sang Jun Bang / President</div>
              </div>

              <div style="width:100%; margin: 15px 0; clear: both; margin-top: 20px;">
                <div class="line_dott"> </div>
                <div style="float: left;">Sam Woo Electronics Co., Ltd.</div>
                <div style="font-weight: 600; float: right;"> www.isamwoo.com</div>
              </div>
            </c:when>
          </c:choose>

          

        </div>
      </div>
      <%

    }
  }


  
    %>

    <script>
      function parseNumber(value) {
        if (value === undefined || value === null || value === '') {
          return 0;
        }
        var parsed = parseFloat(value);
        return isNaN(parsed) ? 0 : parsed;
      }

      function formatNumber(value, decimals) {
        var safeValue = isFinite(value) ? value : 0;
        return new Intl.NumberFormat('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }).format(safeValue);
      }

      function isRowVisible(row) {
        if (!row) {
          return false;
        }
        return window.getComputedStyle(row).display !== 'none';
      }

      function recalcDetailTotals() {
        var detailTables = document.querySelectorAll('table.text-a');
        detailTables.forEach(function(table) {
          var qtySum = 0;
          var amountSum = 0;
          var detailRows = table.querySelectorAll('tr[data-type="detail"]');
          detailRows.forEach(function(row) {
            if (!isRowVisible(row)) {
              return;
            }
            qtySum += parseNumber(row.dataset.orderQty);
            amountSum += parseNumber(row.dataset.amount);
          });

          var qtyEl = table.querySelector('.js-detail-total-qty');
          if (qtyEl) {
            qtyEl.textContent = formatNumber(qtySum, 0);
          }

          var amountEl = table.querySelector('.js-detail-total-amount');
          if (amountEl) {
            amountEl.textContent = formatNumber(amountSum, 2);
          }
        });
      }

      function recalcPackingTotals() {
        var packingTables = document.querySelectorAll('table.text-b');
        packingTables.forEach(function(table) {
          var boxQtySum = 0;
          var totalKgSum = 0;
          var packRows = table.querySelectorAll('tr[data-type="packing"]');
          packRows.forEach(function(row) {
            if (!isRowVisible(row)) {
              return;
            }
            boxQtySum += parseNumber(row.dataset.packBoxQty);
            totalKgSum += parseNumber(row.dataset.packTotalKg);
          });

          var boxQtyEl = table.querySelector('.js-pack-total-box-qty');
          if (boxQtyEl) {
            boxQtyEl.textContent = formatNumber(boxQtySum, 0);
          }

          var totalKgEl = table.querySelector('.js-pack-total-kg');
          if (totalKgEl) {
            totalKgEl.textContent = formatNumber(totalKgSum, 2);
          }
        });
      }

      function recalcAllTotals() {
        recalcDetailTotals();
        recalcPackingTotals();
      }

      function removeRow(btn) {
        var tr = btn && btn.closest('tr');
        if (tr) {
          // 개별 삭제: 현재 행만 숨김
          tr.style.display = 'none';
          recalcAllTotals();
          
          /* 그룹 삭제 기능 (나중에 필요시 사용)
          var type = tr.getAttribute('data-type');
          var orderNo = tr.getAttribute('data-order-no');
          var orderHistno = tr.getAttribute('data-order-histno');
          var orderSeqno = tr.getAttribute('data-order-seqno');
          
          if (type === 'packing') {
            // 패킹리스트인 경우: 현재 행 숨김
            tr.style.display = 'none';
            
            // 전체 문서에서 같은 그룹의 visible 패킹 행 개수 확인 (현재 행 제외)
            var visiblePackingCount = 0;
            var packingRows = document.querySelectorAll('tr[data-type="packing"]');
            
            packingRows.forEach(function(row, idx) {
              var rOrderNo = row.getAttribute('data-order-no');
              var rOrderHistno = row.getAttribute('data-order-histno');
              var rOrderSeqno = row.getAttribute('data-order-seqno');
              var isVisible = row.style.display !== 'none' && window.getComputedStyle(row).display !== 'none';
              
              if (row === tr) {
                return;
              }
              
              if (rOrderNo === orderNo && 
                  rOrderHistno === orderHistno && 
                  rOrderSeqno === orderSeqno) {
                if (isVisible) {
                  visiblePackingCount++;
                }
              }
            });
            
            // 패킹리스트가 하나도 없으면 전체 문서에서 디테일 행도 숨김
            if (visiblePackingCount === 0) {
              var detailRows = document.querySelectorAll('tr[data-type="detail"]');
              
              detailRows.forEach(function(row, idx) {
                var rOrderNo = row.getAttribute('data-order-no');
                var rOrderHistno = row.getAttribute('data-order-histno');
                var rOrderSeqno = row.getAttribute('data-order-seqno');
                
                if (rOrderNo === orderNo && 
                    rOrderHistno === orderHistno && 
                    rOrderSeqno === orderSeqno) {
                  row.style.display = 'none';
                }
              });
            }
          } else if (type === 'detail') {
            // 디테일인 경우: 전체 문서에서 같은 그룹의 모든 행 숨김
            var allRows = document.querySelectorAll('tr[data-order-no][data-order-histno][data-order-seqno]');
            
            allRows.forEach(function(row) {
              if (row.getAttribute('data-order-no') === orderNo && 
                  row.getAttribute('data-order-histno') === orderHistno && 
                  row.getAttribute('data-order-seqno') === orderSeqno) {
                row.style.display = 'none';
              }
            });
          } else {
            // 속성이 없는 경우 현재 행만 숨김
            tr.style.display = 'none';
          }
          recalcAllTotals();
          */
        }
      }

      window.addEventListener('DOMContentLoaded', function() {
        recalcAllTotals();
      });
    </script>
  </body>

  </html>