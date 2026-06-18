// 1. 스타일을 JS에서 직접 생성 (파일 상단 등 적절한 위치에 한 번만 실행)
Ext.util.CSS.createStyleSheet(
  '.direct-red .x-grid-cell { background-color: #fce9ebff !important; } ' +
  '.direct-blue .x-grid-cell { background-color: #ece9fcff !important; }',
  'WMA213_STYLE' // 스타일 아이디 (중복 방지)
);
Ext.define("iPlusERP.view.MA.WMA200.WMA213_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA213_VW",
  controller: "WMA213_CT",

  viewModel: {
    type: "WMA213_ST",
  },
  dockedItems: [
    {
      xtype: "commonToolbar2",
    },
  ],
  tbar: [
    {
      xtype: "fieldset",
      flex: 1,
      title: replaceLocale("상세검색"),
      collapsible: true,
      layout: {
        type: "hbox",
        align: "stretch",
      },
      defaults: {
        anchor: "100%",
        flex: 1,
        fieldDefaults: {
          labelSeparator: "",
        },
      },
      items: [
        {
          xtype: "fieldcontainer",
          items: [
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                flex: 1,
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "button",
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: "발주일",
                  iconAlign: "right",
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptyText: "From",
                        padding: "5 0",
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_ToDate",
                        emptyText: "To",
                        width: 130,
                        value: new Date(),
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  itemId: "btn_SearchDate02",
                  dfLink: "df_Search02",
                  text: "납기일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptyText: "From",
                        padding: "5 0",
                        width: 130,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_ToDate",
                        emptyText: "To",
                        width: 130,
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply2",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  ytype: true,
                  text: "검색어",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "textfield",
                        itemId: "searchItemCode",
                        emptyText: "품목코드",
                        autoEl: {
                          "data-qtip": "품목코드",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemName",
                        emptyText: "품목명",
                        autoEl: {
                          "data-qtip": "품목명",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemSpec",
                        emptyText: "규격",
                        autoEl: {
                          "data-qtip": "규격",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchOrderNo",
                        emptyText: "발주번호검색",
                        autoEl: {
                          "data-qtip": "발주번호검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchPurchaseReqNo",
                        emptyText: "구매요청번호검색",
                        autoEl: {
                          "data-qtip": "구매요청번호검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchPurchaseReqName",
                        emptyText: "요청자검색",
                        autoEl: {
                          "data-qtip": "요청자검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_Search",
                            ui: "btnCls_other2",
                            text: "검색",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_SearchReset",
                            ui: "btnCls_other3",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  text: "선택사항",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  hidden: false,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "tagfield",
                        // itemId: "cboFactory",
                        itemId: "cbo_Plant",
                        emptyText: replaceLocale("사업장"),
                        autoEl: {
                          "data-qtip": replaceLocale("사업장"),
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME_FULL",
                        valueField: "CODE_ID2",
                        bind: {
                          store: "{cboStore_Plant}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "tf_WareHouse",
                        emptyText: replaceLocale("입고창고"),
                        autoEl: {
                          "data-qtip": replaceLocale("입고창고"),
                        },
                        queryMode: "local",
                        displayField: "WAREHOUSE_NAME",
                        valueField: "WAREHOUSE_CODE",
                        bind: {
                          store: "{cboStore_WareHouse}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_OptionApply",
                            ui: "btnCls_other2",
                            text: "적용하기",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_OptionReset",
                            ui: "btnCls_other3",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "textfield",
                  margin: "0 25 0 0",
                  fieldLabel: "구매처코드",
                  name: "CUSTOMER_CODE",
                  itemId: "tfCustCode",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
                  hidden: true,
                },
                {
                  xtype: "textfield",
                  itemId: "tfCustName",
                  name: "CUSTOMER_NAME",
                  emptyText: "구매처",
                  autoEl: {
                    "data-qtip": "구매처",
                  },
                  inputType: "search",
                  enableKeyEvents: true,
                  triggers: {
                    search: {
                      cls: "x-form-search-trigger",
                      hideOnReadOnly: false,
                      handler: "onOpenWindow",
                    },
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  layout: "fit",
  items: [
    {
      xtype: "grid",
      itemId: "grid_01",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA213_VW_grid_01_v2" + window.sessionStorage.getItem("loginFlagUser"),
      features: [
        {
          ftype: "summary",
          dock: "top",
        },
      ],
      tools: [
        {
          xtype: "fieldcontainer",
          layout: "hbox",
          items: [
            {
              xtype: "button",
              itemId: "btn_Move_WMA202",
              text: replaceLocale("발주등록으로 이동"),
              margin: "0 5 0 0",
              ui: "btnCls_other2",
            },
          ],
        },
      ],
      viewConfig: {
        emptyText: '<center>조회내역이 없습니다.</center>',
        getRowClass: function (record) {
          var flag = record.get('CLOSING_FLAG');
          var input_qty = record.get('INPUT_QTY');
          var order_qty = record.get('ORDER_QTY');

          if (flag == '1' || flag == '0') {
            if (input_qty >= order_qty) {
              return 'direct-blue'; // 직접 만든 스타일 클래스명
            } else {
              return 'direct-red';
            }
          } else {
            return 'direct-blue';
          }
        }
      },
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return "합계";
          },
        },
        {
          xtype: "gridcolumn",
          text: "긴급",
          align: "center",
          dataIndex: "EMERGENCY_FLAG",
          width: 50,
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
          exportRenderer: function (value, meta, record) {
            if (value == "1") {
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 100,
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_GBN_NAME",
          width: 60,
          text: "발주<br>구분",
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MainKeyNo,
          align: "center",
          dataIndex: "ORDER_NO",
          text: "발주번호",
          hidden: false,
          width: 120,
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: "발주일",
          width: gColdWidth_Date,
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          dataIndex: "ORDER_EMP_NAME",
          text: "발주작성자",
          width: 85,
        },
        {
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",
          width: gColdWidth_CustomerName,
        },
        {
          width: gColdWidth_BaseNm,
          dataIndex: "REQ_EMP_NAME",
          text: "요청자",
        },
        {
          text: "요청부서",
          align: "left",
          dataIndex: "REQ_DEPT_NAME",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 50,
        },
        {
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          hidden: false,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "PART_NO",
          text: "Part No",
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "MANUFACTORY",
          text: "제조사",
          exportStyle: {
            width: 200,
          },
        },
        {
          text: "단위",
          dataIndex: "UNIT_NAME",
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 100,
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: "납기일",
          width: 85,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "UNIT_QTY",
          width: 80,
          text: "중량(kg)",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.000") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          dataIndex: "ORDER_QTY",
          align: "end",
          width: 90,
          text: "발주량",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.00") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          width: 120,
          dataIndex: "ORDER_UPRICE",
          align: "end",
          text: "발주단가(원화)",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          width: 120,
          dataIndex: "ORDER_AMOUNT",
          align: "end",
          text: "공급가액",
          summaryType: "sum",
        },
        // {
        //     xtype: "checkcolumn",
        //     width: 50,
        //     dataIndex: "INSPECTFLAG",
        //     text: "검사</br>대상",
        //     hidden: true,
        // },
        // {
        //     xtype: "gridcolumn",
        //     dataIndex: "VAT_DFLAG",
        //     Width: 50,
        //     text: "부가세<br>구분",
        //     renderer: "onRenderer_VATFlag",
        //     hidden: true,
        // },
        // {
        //     xtype: "gridcolumn",
        //     dataIndex: "VAT_DGBN",
        //     Width: 50,
        //     text: "부가세<br>포함",
        //     renderer: "onRenderer_VATGbn",
        //     hidden: true,
        // },
        // {
        //     xtype: "gridcolumn",
        //     dataIndex: "ORDER_GBN_CODE",
        //     Width: 50,
        //     text: "발주<br>구분",
        //     hidden: true,
        // },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_VAT_AMT",
          width: gColdWidth_Price,
          text: "세액",
          summaryType: "sum",
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          width: 120,
          dataIndex: "ORDER_AMOUNT_TOTAL",
          text: "발주총금액",
          summaryType: "sum",
        },
        // {
        //     xtype: "numbercolumn",
        //     style: "text-align:center;",
        //     align: "end",
        //     dataIndex: "ORDER_FUPRICE",
        //     text: "외화단가",
        //     hidden: true,
        // },
        // {
        //     xtype: "numbercolumn",
        //     style: "text-align:center;",
        //     dataIndex: "ORDER_FAMT",
        //     align: "end",
        //     text: "외화금액",
        //     hidden: true,
        // },
        // {
        //     xtype: "numbercolumn",
        //     dataIndex: "CURRENCTY_NAME",
        //     text: "외화</br>통화",
        //     hidden: true,
        // },

        {
          xtype: "datecolumn",
          width: gColdWidth_Date,
          dataIndex: "PAY_PLAN_DATE",
          text: "결제예정일",
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          width: 250,
          dataIndex: "REMARK",
          text: "비고",
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          width: 250,
          dataIndex: "REFERENCE",
          text: "비고(구매요청)",
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "PURCHASE_REQ_NO",
          align: "center",
          width: gColdWidth_MainKeyNo,
          text: "구매요청번호",
          width: 100,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
        },
        {
          dataIndex: "WAREHOUSE_NAME",
          width: 90,
          align: "center",
          text: "입고창고",
          menuDisabled: "false",
          sortable: false,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
        },
        {
          width: 50,
          dataIndex: "USE_NAME",
          text: "사용</br>용도",
          menuDisabled: "false",
          exportStyle: {
            width: 100,
          },
        },
        {
          dataIndex: "INPUT_QTY",
          format: "0,000,000",
          align: "end",
          text: "(가)입고수량",
          exportRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value == 0) {
              value = "";
            } else if (value > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else if (value < 0) {
              value = Math.round(value)
                .toFixed(1)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }

            return value;
          },
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
        },
        // {
        //     xtype: "gridcolumn",
        //     dataIndex: "OUTPUT_REQ_NO",
        //     width: 90,
        //     text: "구매요청번호",
        //     menuDisabled: "false",
        //     sortable: false,
        //     hidden: true,
        // },
        {
          dataIndex: "PLANT_NAME",
          text: replaceLocale("사업장"),
          align: "center",
        },
        {
          dataIndex: "T_ORDER_NO",
          text: replaceLocale("수주번호"),
          align: "center",
        },
        {
          dataIndex: "T_ITEM_CODE",
          text: replaceLocale("제품코드"),
        },
        {
          dataIndex: "T_ITEM_NAME",
          text: replaceLocale("제품명"),
        }
      ],
    },
  ],
});
