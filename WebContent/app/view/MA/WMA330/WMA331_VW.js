Ext.define("iPlusERP.view.MA.WMA330.WMA331_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA331_VW",
  controller: "WMA331_CT",
  viewModel: {
    type: "WMA331_ST",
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
          layout: "hbox",
          defaults: {
            // flex: 1,
            margin: "0 5 5 0",
          },
          items: [
            {
              xtype: "combobox",
              margin: "0 25 0 0",
              itemId: "cboFactory",
              fieldLabel: "회사명",
              displayField: "CODE_NAME",
              valueField: "CODE_ID",
              bind: {
                store: "{cboStore_Factory}",
              },
              editable: true,
              hidden: true,
            },
            {
              xtype: "button",
              itemId: "btn_SearchDate01",
              dfLink: "df_Search01",
              text: "입고일",
              iconAlign: "right",
              // iconCls: 'x-fa fa-caret-down',
              ui: "btnCls_other3",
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
                    format: "Y-m-d",
                    width: 120,
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    editable: false,
                  },
                  {
                    xtype: "datefield",
                    itemId: "df_Search01_ToDate",
                    emptyText: "To",
                    format: "Y-m-d",
                    width: 120,
                    value: new Date(),
                    editable: false,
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
                    itemId: "searchItem",
                    emptyText: "품목통합검색",
                    autoEl: {
                      "data-qtip": "품목통합검색",
                    },
                    enableKeyEvents: true,
                    hidden: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchPurchaseReqNo",
                    emptyText: "구매요청번호",
                    autoEl: {
                      "data-qtip": "구매요청번호",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchOrderNo",
                    emptyText: "발주번호",
                    autoEl: {
                      "data-qtip": "발주번호",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    hidden: true,
                    itemId: "searchFakeInputNo",
                    emptyText: "가입고번호",
                    autoEl: {
                      "data-qtip": "가입고번호",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    hidden: true,
                    itemId: "searchFakeInputName",
                    emptyText: "가입고등록자",
                    autoEl: {
                      "data-qtip": "가입고등록자",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    hidden: true,
                    itemId: "searchPurchaseReqName",
                    emptyText: "구매요청자",
                    autoEl: {
                      "data-qtip": "구매요청자",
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
              text: replaceLocale("선택사항"),
              iconAlign: "right",
              ui: "btnCls_other3",
              menu: {
                plain: true,
                defaults: {
                  padding: "5 0 0 0",
                },
                items: [
                  {
                    // xtype: "combobox",
                    xtype: "tagfield",
                    itemId: "cboPlant",
                    emptyText: "사업장",
                    autoEl: {
                      "data-qtip": "사업장",
                    },
                    queryMode: "local",
                    displayField: "CODE_NAME",
                    valueField: "CODE_ID",
                    bind: {
                      store: "{storeCombo_Plant}",
                    },
                    publishes: "value",
                    forceSelection: true,
                    editable: true,
                  },
                  {
                    xtype: "tagfield",
                    itemId: "cbo_WareHouse_Out",
                    emptyText: "창고",
                    autoEl: {
                      "data-qtip": "창고",
                    },
                    queryMode: "local",
                    displayField: "WAREHOUSE_NAME",
                    valueField: "WAREHOUSE_CODE",
                    bind: {
                      store: "{panelStore_WareHouse_01}",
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
                // clear: {
                //   cls: "x-form-clear-trigger",
                //   hidden: true,
                //   hideOnReadOnly: false,
                //   handler: "onClearTrigger",
                // },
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
              xtype: "tbspacer",
              flex: 1,
            },
            {
              xtype: "textfield",
              itemId: "tf_Search",
              margin: "0 25 0 0",
              fieldLabel: "품목통합검색",
              flex: 1.5,
              labelWidth: 90,
              width: 450,
              enableKeyEvents: true,
              labelAlign: "right",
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
      padding: "0 10 0 10",
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA331_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
      // viewConfig: {
      //   emptyText: "<center>조회내역이 없습니다.</center>",
      //   stripeRows: false,
      //   enableTextSelection: true,
      //   getRowClass: function (record) {
      //     return "";
      //   },
      // },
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
            {
              xtype: "button",
              itemId: "btn_Move_WMA321",
              text: replaceLocale("입고등록으로 이동"),
              margin: "0 5 0 0",
              ui: "btnCls_other2",
            },
          ],
        },
      ],
      dockedItems: [
        {
          xtype: "toolbar",
          dock: "top",
          hidden: true,
          items: [
            {
              xtype: "button",
              itemId: "btn_Move_WMA321",
              text: "입고등록으로 이동",
              ui: "btnCls_other2",
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          defaultWidth: 40,
          text: "No",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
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
          dataIndex: "INPUT_NO",
          text: "입고번호",
          width: gColdWidth_MainKeyNo,
          width: 110,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
        },
        // {
        //   xtype: "gridcolumn",
        //   dataIndex: "VIEW_LOT_NO",
        //   width: 80,
        //   text: "LOT번호",
        //   sortable: false,
        //   hidden: true,
        // },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_NO",
          text: "발주번호",
          width: 110,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PURCHASE_REQ_NO",
          text: "구매요청번호",
          width: gColdWidth_MainKeyNo,
          exportStyle: {
            width: 200,
          },
        },

        {
          xtype: "datecolumn",
          style: "text-align:center;",
          align: "center",
          dataIndex: "INPUT_DATE",
          text: "입고일",
          format: "Y-m-d",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",
          exportStyle: {
            width: 400,
          },
        },

        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: gColdWidth_AccSeq,
          exportStyle: {
            width: 140,
          },
        },
        {
          style: "text-align:center;",
          align: "left",
          width: gColdWidth_MaterialCode,
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          style: "text-align:center;",
          align: "left",
          width: gColdWidth_MaterialName,
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
          exportStyle: {
            width: 400,
          },
        },
        {
          style: "text-align:center;",
          align: "left",
          width: gColdWidth_MaterialSpec,
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
          exportStyle: {
            width: 400,
          },
        },
        // {
        //   xtype: "gridcolumn",
        //   dataIndex: "PART_NO",
        //   text: "Part No",
        //   width: gColdWidth_PartNo,
        //   exportStyle: {
        //     width: 400,
        //   },
        // },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY_CUSTOMER_NAME",
          text: "제조업체",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
        },
        {
          dataIndex: "UNIT_NAME",
          text: "단위",
          width: gColdWidth_Unit,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 100,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_UNIT_QTY",
          text: "중량(kg)",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return Ext.util.Format.number(value, "0,000.0");
            }
          },
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:#3867E8;";
            return Ext.util.Format.number(value, "0,000.0");
          },
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return Ext.util.Format.number(value, "0,000.0");
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_QTY",
          text: "입고량",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return Ext.util.Format.number(value, "0,000.0");
            }
          },
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:#3867E8;";
            return Ext.util.Format.number(value, "0,000.0");
          },
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return Ext.util.Format.number(value, "0,000.0");
            }
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          align: "right",
          dataIndex: "INPUT_UPRICE",
          text: "입고단가",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 160,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_AMT",
          text: "입고액",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return Ext.util.Format.number(value, "0,000.0");
              //                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 160,
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return Ext.util.Format.number(value, "0,000.0");
              //                        	return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        // {
        //   style: "text-align:center;",
        //   align: "center",
        //   dataIndex: "WAREHOUSE_CODE",
        //   text: "창고",
        //   hidden: true,
        // },
        {
          style: "text-align:center;",
          align: "center",
          dataIndex: "WAREHOUSE_NAME",
          name: "WAREHOUSE_NAME",
          text: "창고명",
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
        },
        // {
        //   style: "text-align:center;",
        //   dataIndex: "WL_CODE",
        //   text: "LOCATION_CODE",
        //   hidden: true,
        // },
        // {
        //   style: "text-align:center;",
        //   align: "center",
        //   dataIndex: "WL_NAME",
        //   name: "LOCATION_NAME",
        //   text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>LOCATION',

        //   hidden: true,
        // },

        {
          dataIndex: "REMARK",
          text: "비고",
          width: 250,
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          dataIndex: "SYSTEM_LOT_NO",
          width: 80,
          align: "center",
          text: "LOT번호",

          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
        },
        {
          style: "text-align:center;",
          align: "center",
          dataIndex: "REQ_EMP_NAME",
          text: "요청자",
          width: gColdWidth_BaseNm,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          align: "right",
          width: gColdWidth_Qty,
          dataIndex: "REQ_QTY",
          text: "요청량",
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
        {
          dataIndex: "REG_MAN_NAME",
          text: replaceLocale("등록자"),
        },
        {
          dataIndex: "T_ORDER_NO",
          text: replaceLocale("수주번호"),
          width: 110
        },
        {
          dataIndex: "T_ITEM_CODE",
          text: replaceLocale("제품코드"),
        },
        {
          dataIndex: "T_ITEM_NAME",
          text: replaceLocale("제품명"),
          width: 200
        },
      ],
    },
  ],
});
