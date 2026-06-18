/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주발주대비 가입고현황
 * 파  일  명 : WPR208
 * 작  성  자 : 김기형
 * 작  성  일 : 2024.11.18
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주발주대비 가입고현황 view
 ***************************************************************************/
Ext.define("iPlusERP.view.PR.WPR200.WPR208", {
  extend: "Ext.panel.Panel",
  xtype: "WPR208",

  controller: "WPR208",
  viewModel: {
    type: "WPR208",
  },

  layout: {
    type: "vbox",
    align: "stretch",
  },

  dockedItems: [
    {
      xtype: "commonToolbar2",
    },
  ],

  tbar: [
    {
      xtype: "fieldset",
      width: "100%",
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
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: "기본",
                        gubun: "00",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      {
                        text: "1개월",
                        gubun: "03",
                        handler: "onBtn_Menu_Click",
                      },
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
                        itemId: "txtSearch1",
                        emptyText: "품목통합검색",
                        autoEl: {
                          "data-qtip": "품목통합검색",
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtSearch2",
                        emptyText: "외주처검색",
                        autoEl: {
                          "data-qtip": "외주처검색",
                        },
                        inputType: "search",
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
                  text: replaceLocale("선택사항"),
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
                        xtype: "combobox",
                        itemId: "cboPlant",
                        emptyText: replaceLocale("사업장"),
                        inputAttrTpl: "사업장",
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_Plant}",
                        },
                        editable: true,
                        forceSelection: true,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "cbo_MaterialFlag",
                        emptyText: replaceLocale("수주구분"),
                        inputAttrTpl: "수주구분",
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_OrderGbn}",
                        },
                        publishes: "value",
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_OptionApply",
                            ui: "btnCls_other2",
                            text: replaceLocale("적용하기"),
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_OptionReset",
                            ui: "btnCls_other3",
                            text: replaceLocale("초기화"),
                          },
                        ],
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: "gridpanel",
      title: replaceLocale("외주발주대비 가입고현황"),
      itemId: "gridOutOrder",
      flex: 1,
      bind: {
        store: "{gridStoreOutOrder}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WPR208_gridOutOrder_V2" + window.sessionStorage.getItem("loginFlagUser"),
      features: [
        {
          ftype: "grouping",
          groupHeaderTpl: '{columnName}: {name} ({rows.length} Item{[values.rows.length > 1 ? "s" : ""]})',
          expandTip:
            window.localStorage.getItem("lang") == "ko_KR"
              ? "열기. CTRL + 클릭시 다른 모든 항목 닫힘"
              : "Click to collapse. CTRL/click collapses all others",
          collapseTip:
            window.localStorage.getItem("lang") == "ko_KR"
              ? "닫기. CTRL + 클릭시 다른 모든 항목 닫힘"
              : "Click to expand. CTRL/click collapses all others",
          showSummaryRow: true,
        },
        {
          ftype: "summary",
          dock: "top",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
        },
        {
          dataIndex: "OUTORDER_NO",
          text: replaceLocale("발주번호"),
          width: 110,
          renderer: function (value, meta, record) {
            meta.tdCls = "fontImpotantCls";
            return value;
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: replaceLocale("발주일"),
        },
        {
          dataIndex: "PLANT_NAME",
          text: replaceLocale("사업장"),
          align: "center",
        },
        {
          dataIndex: "CUSTOMER_NAME",
          text: replaceLocale("외주처"),
          width: 200,
        },
        {
          xtype: "checkcolumn",
          dataIndex: "FAKE_INPUT_CLOSING_FLAG",
          text: replaceLocale("가입고마감"),
          disabled: true,
          width: 110,
        },
        {
          dataIndex: "MATERIAL_CODE",
          text: replaceLocale("품목코드"),
          align: "center",
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("외주품목명"),
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("외주품규격"),
        },
        {
          dataIndex: "UNIT_NAME",
          text: replaceLocale("단위"),
          align: "center",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SAFE_INVOICE",
          text: replaceLocale("안전재고량"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "DIRECT_ORDER_QTY",
          text: replaceLocale("작업지시량"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: replaceLocale("발주량"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_UPRICE",
          text: replaceLocale("발주단가"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_AMOUNT",
          text: replaceLocale("발주금액"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: replaceLocale("납기일"),
        },
        {
          text: replaceLocale("가입고"),
          columns: [
            {
              xtype: "datecolumn",
              dataIndex: "MAX_INPUT_DATE",
              text: replaceLocale("최종가입고일"),
            },
            {
              xtype: "numbercolumn",
              dataIndex: "FAKE_INPUT_QTY",
              text: replaceLocale("가입고량"),
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, "0,000.###");
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "REST_QTY",
              text: replaceLocale("가입고잔량"),
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, "0,000.###");
              },
            },
          ],
        },
        {
          text: replaceLocale("품질"),
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "INSPECT_QTY",
              text: replaceLocale("검사량"),
              renderer: function (value, meta, record) {
                return value;
              },
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, "0,000.###");
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "GD_QTY",
              text: replaceLocale("합격량"),
              renderer: function (value, meta, record) {
                meta.tdStyle = "color: blue;";
                return value;
              },
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="color: blue;">' + Ext.util.Format.number(value, "0,000.###") + "</span>";
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "NGD_QTY",
              text: replaceLocale("불합격량"),
              renderer: function (value, meta, record) {
                meta.tdStyle = "color: red;";
                return value;
              },
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '<span style="color: red;">' + Ext.util.Format.number(value, "0,000.###") + "</span>";
              },
            },
            {
              dataIndex: "INSPECT_REG_NAME",
              align: "center",
              text: replaceLocale("검사자"),
            },
            {
              xtype: "datecolumn",
              dataIndex: "INSPECT_REG_TIME",
              text: replaceLocale("검사시간"),
              width: 125,
              format: "Y/m/d H:i",
            },
          ],
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INSPECT_AMOUNT",
          text: replaceLocale("외주입고금액"),
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, "0,000.###");
          },
        },
        {
          dataIndex: "BIGO",
          text: replaceLocale("비고"),
        },
        {
          dataIndex: "ORDER_NO",
          text: replaceLocale("수주번호"),
          align: "center",
          width: 110,
        },
      ],
    },
  ],
});
