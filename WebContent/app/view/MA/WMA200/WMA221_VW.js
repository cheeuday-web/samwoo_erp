Ext.define("iPlusERP.view.MA.WMA200.WMA221_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA221_VW",
  requires: ["iPlusERP.controller.MA.WMA200.WMA221_CT", "iPlusERP.store.MA.WMA200.WMA221_ST"],
  controller: "WMA221_CT",
  viewModel: {
    type: "WMA221_ST",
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
                        itemId: "searchItem",
                        emptyText: "품목통합검색",
                        autoEl: {
                          "data-qtip": "품목통합검색",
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
                  hidden: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "combobox",
                        itemId: "cboFactory",
                        emptyText: "사업장",
                        autoEl: {
                          "data-qtip": "사업장",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStore_Factory}",
                        },
                        forceSelection: true,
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
      stateful: true,
      stateId: "WMA221_VW_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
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
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: true,
        enableTextSelection: true,
        // listeners: {
        //   refresh: function (dataview) {
        //     Ext.each(dataview.panel.columns, function (column) {
        //       if (column.autoSizeColumn == true) {
        //         column.autoSize();
        //       }
        //     });
        //   },
        // },
      },
      // xtype: "grid",
      // itemId: "grid_01",
      // flex: 1,
      // bind: {
      //   store: "{store_01}",
      // },
      // columnLines: true,
      // stateful: true,
      // stateId: "WMA221_VW_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
      // features: [
      //   {
      //     ftype: "summary",
      //     dock: "top",
      //   },
      // ],

      // tools: [
      //   {
      //     xtype: "fieldcontainer",
      //     layout: "hbox",
      //     items: [
      //       {
      //         xtype: "button",
      //         itemId: "btn_Move_WMA202",
      //         text: replaceLocale("발주등록으로 이동"),
      //         margin: "0 5 0 0",
      //         ui: "btnCls_other2",
      //       },
      //     ],
      //   },
      // ],
      columns: [
        {
          xtype: "rownumberer",
          width: gColdWidth_RowNumber3,
          text: "No",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return "합계";
          },
        },

        {
          xtype: "checkcolumn",
          width: 75,
          dataIndex: "CLOSING_FLAG",
          text: "입고대기<br>마감",
          headerCheckbox: false,
          readOnly: true,
          disabled: false,
        },
        {
          xtype: "gridcolumn",
          text: "상태",
          dataIndex: "STATUS",
          width: 80,
          renderer: function (value, meta, record) {
            if (value == "3") {
              meta.tdStyle = "background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;";
              value = "입고";
            } else if (value == "2") {
              meta.tdStyle = "border:1px solid #D39237;color:#D39237;";
              value = "가입고";
            } else if (value == "1") {
              meta.tdStyle = "border:1px solid #9C00AD;color:#9C00AD;";
              value = "발주";
            } else if (value == "4") {
              meta.tdStyle = "border:1px solid red;color:red;";
              value = "입고지연";
            }
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_NO",
          width: gColdWidth_MainKeyNo,
          text: "발주번호",
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: "발주일",
          format: "Y-m-d",
          width: gColdWidth_Date,
        },
        {
          xtype: "gridcolumn",
          width: 70,
          dataIndex: "ORDER_EMP_NAME",
          text: "발주작성자",
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_CustomerName,
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_BaseNm,
          dataIndex: "REQ_EMP_NAME",
          text: "요청자",
        },
        {
          text: "요청부서",
          width: gColdWidth_DeptNm,
          dataIndex: "REQ_DEPT_NAME",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: replaceLocale("품목") + "<br>" + replaceLocale("계정"),
          width: 60,
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialCode,
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          hidden: false,
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialName,
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
          sortable: false,
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialSpec,
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
          width: gColdWidth_PartNo,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
          width: gColdWidth_Manufactory,
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_Unit,
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "datecolumn",
          format: "Y-m-d",
          dataIndex: "DELIVERY_DATE",
          text: "납기일",
          width: gColdWidth_Date,
        },
        {
          text: "발주",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_QTY",
              width: 80,
              text: replaceLocale("중량") + "(kg)",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
              renderer: function (value, meta, record) {
                meta.tdStyle = "font-weight:bold;color:#3867E8;";
                return value;
              },
            },

            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_QTY",
              width: 60,
              text: "발주량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
              renderer: function (value, meta, record) {
                meta.tdStyle = "font-weight:bold;color:#3867E8;";
                return value;
              },
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Price,
              dataIndex: "ORDER_UPRICE",
              text: "발주단가(원화)",
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Price,
              dataIndex: "ORDER_AMOUNT",
              text: "공급가액",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          text: "가입고",
          columns: [
            {
              xtype: "gridcolumn",
              dataIndex: "FAKE_INPUT_DATE",
              text: "가입고일",
              width: 90,
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "FAKE_UNIT_QTY",
              text: "중량(kg)",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "FAKE_INPUT_QTY",
              text: "가입고량",
              menuDisabled: "false",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          text: "입고",
          columns: [
            {
              xtype: "gridcolumn",
              dataIndex: "INPUT_DATE",
              text: "입고일",
              width: 90,
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "INPUT_UNIT_QTY",
              text: "중량(kg)",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "INPUT_QTY",
              text: "입고량",
              menuDisabled: "false",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PURCHASE_DATE",
          text: "매입일자",
          width: 80,
          hidden: true,
        },
      ],
    },
  ],
});
