Ext.define("iPlusERP.view.MA.WMA300.WMA302_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA302_VW",
  controller: "WMA302_CT",
  viewModel: {
    type: "WMA302_ST",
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
            margin: "0 0 5 0",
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
              text: "가입고일",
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
                    emptyText: "To",
                    format: "Y-m-d",
                    width: 120,
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    editable: false,
                  },
                  {
                    xtype: "datefield",
                    itemId: "df_Search01_ToDate",
                    emptyText: "From",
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
                    itemId: "searchFakeInputNo",
                    emptyText: "가입고번호",
                    autoEl: {
                      "data-qtip": "가입고번호",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchFakeInputName",
                    emptyText: "가입고등록자",
                    autoEl: {
                      "data-qtip": "가입고등록자",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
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
              text: "선택사항",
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
                    itemId: "cbo_WareHouse_Out",
                    emptyText: "창고",
                    autoEl: {
                      "data-qtip": "사업장",
                    },
                    queryMode: "local",
                    displayField: "WAREHOUSE_NAME",
                    valueField: "WAREHOUSE_CODE",
                    bind: {
                      store: "{panelStore_WareHouse_01}",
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
              itemId: "tfCustName",
              name: "CUSTOMER_NAME",
              emptyText: "구매처",
              autoEl: {
                "data-qtip": "구매처",
              },
              enableKeyEvents: true,
              triggers: {
                search: {
                  cls: "x-form-search-trigger",
                  hideOnReadOnly: false,
                  handler: "onOpenWindow",
                },
                clear: {
                  cls: "x-form-clear-trigger",
                  hidden: true,
                  hideOnReadOnly: false,
                  handler: "onClearTrigger",
                },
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
              fieldLabel: "품목통합검색",
              labelAlign: "right",
              labelWidth: 90,
              enableKeyEvents: true,
              flex: 1,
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
      itemId: "reqMatGrid",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA302_VW_reqMatGrid_v1" + window.sessionStorage.getItem("loginFlagUser"),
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
              itemId: "btn_Move_WMA301",
              text: replaceLocale("가입고등록으로 이동"),
              margin: "0 5 0 0",
              ui: "btnCls_other2",
            },
          ],
        },
      ],

      columns: [
        {
          xtype: "rownumberer",
          style: "text-align:center;",
          align: "center",
          width: gColdWidth_RowNumber3,
          align: "center",
          dataIndex: "string",
          text: "No",
          // locked: true,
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
          // locked: true,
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
          locked: true,
        },

        {
          dataIndex: "FAKE_INPUT_NO",
          text: "가입고번호",
          width: 105,
          locked: true,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 200,
          },
          width: 110,
        },

        {
          xtype: "datecolumn",
          // align: "center",
          // width: 105,
          style: "text-align:center;",
          dataIndex: "FAKE_INPUT_DATE",
          menuDisabled: true,
          sortable: true,
          text: "가입고일",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        // {
        //   xtype: "gridcolumn",
        //   style: "text-align:center;",
        //   align: "left",
        //   dataIndex: "BASE_NAME",
        //   text: "등록자",
        //   width: 60,
        //   exportStyle: {
        //     width: 140,
        //   },
        // },
        {
          dataIndex: "REG_MAN_NAME",
          text: replaceLocale("등록자"),
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          width: gColdWidth_CustomerName,
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",
          exportStyle: {
            width: 400,
          },
        },

        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          width: gColdWidth_BaseNm,
          dataIndex: "REQ_EMP_NAME",
          text: "요청자",
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 60,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "center",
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
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
          width: gColdWidth_PartNo,
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY_CUSTOMER_NAME",
          text: replaceLocale("제조업체"),
          editor: null,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
          hidden: true,
        },
        {
          style: "text-align:center;",
          align: "center",
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "datecolumn",
          width: gColdWidth_Date,
          dataIndex: "DELIVERY_DATE",
          text: "납기일",
        },
        {
          text: "가입고",
          columns: [
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "FAKE_UNIT_QTY",
              text: replaceLocale("가입고량") + "(kg)",
              renderer: function (value, meta, record) {
                if (Number(value) > 0) {
                  meta.tdStyle = "color : blue";
                  return Ext.util.Format.number(value, "0,000.0");
                }
              },

              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return Ext.util.Format.number(value, "0,000.0");
                }
              },
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Qty,
              dataIndex: "FAKE_INPUT_QTY",
              text: "가입고량",
              renderer: function (value, meta, record) {
                if (Number(value) > 0) {
                  meta.tdStyle = "color : blue";
                  return Ext.util.Format.number(value, "0,000.0");
                }
              },
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return Ext.util.Format.number(value, "0,000.0");
                }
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
              width: gColdWidth_Price,
              dataIndex: "FAKE_INPUT_UPRICE",
              text: "가입고단가",
              exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: "right" },
                width: 140,
              },
            },
            {
              xtype: "numbercolumn",
              width: gColdWidth_Price,
              dataIndex: "FAKE_INPUT_AMOUNT",
              text: "가입고금액",
              summaryType: "sum",
              // summaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //   if (value > 0) {
              //     metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              //     return value > 0 ? Ext.util.Format.number(value, "0,000.00") : "";
              //   }
              // },
              // exportRenderer: true,
              // exportStyle: {
              //   alignment: { horizontal: "right" },
              //   width: 140,
              // },
              // exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //   if (value > 0) {
              //     return value > 0 ? Ext.util.Format.number(value, "0,000.00") : "";
              //   }
              // },
            },
          ],
        },
        {
          text: "입고",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_UNIT_QTY",
              text: replaceLocale("입고량") + "(kg)",
              width: gColdWidth_Price,
              format: "0,000.0",
              summaryType: "sum",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_QTY",
              text: "입고량",
              width: gColdWidth_Price,
              summaryType: "sum",
              editor: null,
            },
          ],
        },
        {
          text: "발주",
          columns: [
            {
              xtype: "datecolumn",
              dataIndex: "ORDER_DATE",
              text: "발주일",
              width: gColdWidth_Date,
              exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: "center" },
                width: 140,
              },
            },
            {
              xtype: "gridcolumn",
              width: 80,
              dataIndex: "ORDER_EMP_NAME",
              text: replaceLocale("발주등록자"),
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: "numbercolumn",

              dataIndex: "ORDER_QTY",
              width: gColdWidth_Qty,
              text: "발주량",
              exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: "right" },
                width: 140,
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_UPRICE",
              text: "발주단가",
              width: gColdWidth_Price,
              exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: "right" },
                width: 140,
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_AMOUNT",
              text: "발주금액",
              width: gColdWidth_Price,
              exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: "right" },
                width: 140,
              },
            },
          ],
        },
        {
          xtype: "numbercolumn",
          dataIndex: "GD_QTY",
          text: replaceLocale("합격량"),
          width: gColdWidth_Price,
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          summaryType: "sum",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NGD_QTY",
          text: replaceLocale("부적합량"),
          width: gColdWidth_Price,
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          summaryType: "sum",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_REQ_QTY",
          text: replaceLocale("입고요청량"),
          width: gColdWidth_Price,
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 140,
          },
          summaryType: "sum",
        },
        {
          text: "발주",
          columns: [
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "WAREHOUSE_NAME",
              text: "창고",
              width: 90,
              exportStyle: {
                width: 200,
              },
            },
            {
              style: "text-align:center;",
              align: "left",
              width: 80,
              dataIndex: "WL_NAME",
              text: "Location",
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: "gridcolumn",
              style: "text-align:center;",
              align: "center",
              width: 80,
              dataIndex: "SYSTEM_LOT_NO",
              text: "Lot번호",
              exportStyle: {
                alignment: { horizontal: "center" },
                width: 200,
              },
            },
          ],
        },
        {
          text: "비고",
          width: 200,
          dataIndex: "REMARK",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_NO",
          text: "발주번호",
          width: gColdWidth_MainKeyNo,
          exportStyle: {
            width: 200,
          },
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
        },

      ],
    },
  ],
});
