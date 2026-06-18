Ext.define("iPlusERP.view.MA.WMA530.WMA533", {
  extend: "Ext.panel.Panel",
  xtype: "WMA533",
  controller: "WMA533",
  viewModel: "WMA533",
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
      flex: 1,
      title: replaceLocale("상세검색"),
      collapsible: true,
      layout: {
        type: "vbox",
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
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "button",
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: "출고일",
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
                        itemId: "df_Search01_ToDate",
                        emptyText: "From",
                        format: "Y-m-d",
                        width: 120,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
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
                  itemId: "btn_SearchDate02",
                  dfLink: "df_Search02",
                  text: "불출요청일",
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
                        itemId: "df_Search02_ToDate",
                        emptyText: "From",
                        format: "Y-m-d",
                        width: 120,
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptyText: "To",
                        format: "Y-m-d",
                        width: 120,
                        editable: false,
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
                        itemId: "serchOutputReqNo",
                        emptyText: "출고의뢰번호",
                        autoEl: {
                          "data-qtip": "출고의뢰번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOutputNo",
                        emptyText: "출고번호",
                        autoEl: {
                          "data-qtip": "츨고번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchLotNo",
                        emptyText: "Lot No",
                        autoEl: {
                          "data-qtip": "Lot No",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemNo",
                        emptyText: "제품코드",
                        autoEl: {
                          "data-qtip": "제품코드",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemName",
                        emptyText: "제품명",
                        autoEl: {
                          "data-qtip": "제품명",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemSpec",
                        emptyText: "제품규격",
                        autoEl: {
                          "data-qtip": "제품규격",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchItemPartNo",
                        emptyText: "제품PartNo",
                        autoEl: {
                          "data-qtip": "제품PartNo",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "toolbar",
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
                        xtype: "tagfield",
                        itemId: "cbo_Plant",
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
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "cbo_MaterialFlag",
                        emptyText: "품목계정",
                        autoEl: {
                          "data-qtip": "품목계정",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{panelStore_MaterialFlag}",
                        },
                        publishes: "value",
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "cbo_WareHouse_Out",
                        emptyText: "출고창고",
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
                        xtype: "tagfield",
                        itemId: "cbo_WareHouse_In",
                        emptyText: "의뢰창고",
                        autoEl: {
                          "data-qtip": "창고",
                        },
                        queryMode: "local",
                        displayField: "WAREHOUSE_NAME",
                        valueField: "WAREHOUSE_CODE",
                        bind: {
                          store: "{panelStore_WareHouse_02}",
                        },
                        publishes: "value",
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cbo_OUTPUT_STATUS",
                        emptyText: "출고여부",
                        autoEl: {
                          "data-qtip": "출고여부",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_OUTPUT_STATUS}",
                        },
                        forceSelection: true,
                        value: "0",
                      },
                      {
                        xtype: "toolbar",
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
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  emptyText: "품목코드, 품목명, 규격, 제조사, Part_No, 요청부서, 요청자, 연관번호",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: "x-form-clear-trigger",
                      handler: "onClearTriggerClick",
                      hidden: false,
                    },
                  },
                },
                {
                  xtype: "component",
                  hidden: true,
                  html:
                    '<form id="printForm_WSA414_01">' +
                    '<input name="FACTORY_CODE">' +
                    '<input name="SHIPPING_NO">' +
                    '<input name="OPMAN_CODE">' +
                    "</form>",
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
      xtype: "grid",
      itemId: "grid_01",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: 'WMA533_grid_01_V1_' + window.sessionStorage.getItem('loginFlagUser'),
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
              itemId: "btn_Move_WMA528",
              text: replaceLocale("자재출고처리로 이동"),
              margin: "0 5 0 0",
              ui: "btnCls_other2",
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
          locked: true,
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
            return "합계";
          },
        },
        // {
        //   xtype: "checkcolumn",
        //   style: "text-align:center;",
        //   dataIndex: "PRINT_FLAG",
        //   align: "center",
        //   text: "출력",
        //   locked: true,
        //   hidden: true,
        // },

        {
          dataIndex: "OUTPUT_NO",
          text: "출고번호",
          locked: true,
        },
        {
          xtype: "datecolumn",
          format: "Y-m-d",
          dataIndex: "OUTPUT_DATE",
          text: "출고일",
          locked: true,
        },
        {
          dataIndex: "OUTPUTEMP_NAME",
          text: "출고자",
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "OUTPUT_REQ_NO",
          text: "출고의뢰번호",
          locked: true,
          exportStyle: {
            width: 200,
          },
        },

        {
          xtype: "datecolumn",
          align: "center",
          format: "Y-m-d",
          dataIndex: "OUT_DATE",
          text: "불출요청일",
        },
        {
          dataIndex: "OUTREQEMP_NAME",
          align: "center",
          text: "요청자",
        },
        {
          dataIndex: "OUTREQDEPT_NAME",
          align: "center",
          text: "요청부서",
        },
        {
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
        },
        {
          dataIndex: "PART_NO",
          text: "Part No",
        },
        {
          dataIndex: "MANUFACTORY",
          text: "제조사",
        },
        {
          xtype: "gridcolumn",
          align: "center",
          width: gColdWidth_Unit,
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          align: "center",
          dataIndex: "OUT_TERM_GBN",
          text: replaceLocale("출고") + "<br>" + replaceLocale("준수"),
          width: 50,
          renderer: function (value, meta, record) {
            if (value == "지연") {
              meta.tdStyle = "border:1px solid red;color:red;";
            } else if (value == "정상") {
              meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
            }
            return value;
          },
        },
        {
          align: "left",
          dataIndex: "REQ_WAREHOUSE_NAME",
          text: "의뢰창고",
        },

        {
          align: "left",
          dataIndex: "OUTPUT_STATUS",
          text: replaceLocale("출고") + "<br>" + replaceLocale("여부"),
          width: 85,
          renderer: function (value, meta, record) {
            if (value == "출고진행중") {
              meta.tdStyle = "border:1px solid red;color:red;";
            } else if (value == "출고완료") {
              meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
            }
            return value;
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: "의뢰량",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },
          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_AMT",
          text: "의뢰금액",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },
          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "OUTPUT_QTY",
          text: "출고량",

          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:#3867E8;";
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },

          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "TOTOUTPUT_QTY",
          text: "총출고량",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },

          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NOT_OUTPUT_QTY",
          text: "미출고량<br>(의뢰량-총출고량)",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            if (Number(value) != 0) {
              meta.tdStyle = "color : red";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },

          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SUBUL_UPRICE",
          text: "단가",
          renderer: function (value, meta, record) {
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },

          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "OUTPUT_AMT",
          text: "금액",

          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          renderer: function (value, meta, record) {
            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
          },

          exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
            if (parseInt(value) > 0) {
              value = Ext.util.Format.number(value, "0,000.0");
            } else {
              value = "";
            }
            return value;
          },
          exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          align: "center",
          dataIndex: "USE_NAME",
          text: "사용<br>용도",
        },
        {
          align: "left",
          dataIndex: "CLOSING_FLAG",
          text: "출고<br>마감",
          width: 80,
          renderer: function (value, meta, record) {
            if (value == "마감전") {
              meta.tdStyle = "border:1px solid red;color:red";
              return value;
            } else {
              meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
              return value;
            }
          },
        },

        {
          dataIndex: "WAREHOUSE_NAME",
          text: "출고창고",
        },
        {
          text: "연관번호",
          columns: [
            {
              dataIndex: 'T_ORDER_NO',
              text: replaceLocale("수주번호"),
              width: 110
            },
            {
              dataIndex: 'T_ITEM_CODE',
              text: replaceLocale("제품코드")
            },
            {
              dataIndex: 'T_ITEM_NAME',
              text: replaceLocale("제품명")
            },
            {
              dataIndex: "LOT_INFO",
              text: "Lot No",
            },
            //     {
            //       xtype: "gridcolumn",
            //       dataIndex: "T_ORDER_NO_01",
            //       text: "C/S No",
            //       width: gColdWidth_MainKeyNo,
            //       align: "left",
            //     },
            //     {
            //       xtype: "gridcolumn",
            //       dataIndex: "T_ORDER_NO_02",
            //       text: "생산의뢰번호",
            //     },
            //     {
            //       xtype: "gridcolumn",
            //       dataIndex: "SERIAL_NO",
            //       text: "S/NO",
            //       align: "left",
            //     },
            //     {
            //       xtype: "gridcolumn",
            //       dataIndex: "T_CUSTOMER_NAME",
            //       text: "거래처명",
            //       align: "left",
            //     },
            //     {
            //       dataIndex: "T_ITEM_CODE",
            //       text: "제품코드",
            //       align: "left",
            //     },
            //     {
            //       dataIndex: "T_ITEM_NAME",
            //       text: "제품명",
            //     },
            //     {
            //       dataIndex: "T_ITEM_SPEC",
            //       text: "제품규격",
            //     },
            //     {
            //       dataIndex: "T_ITEM_PART_NO",
            //       text: "제품 Part No",
            //     },
          ],
        },
        // {
        //   dataIndex: "REFE2",
        //   text: "비고(의뢰시)",
        //   hidden: true,
        // },
        // {
        //   dataIndex: "REFE",
        //   text: "비고(처리시)",
        //   hidden: true,
        // },
        // {
        //   dataIndex: "LOT_INFO",
        //   text: "Lot No",
        // },
        {
          dataIndex: "REFE2",
          text: "비고(의뢰시)",
        },
        {
          dataIndex: "REFE",
          text: "비고(처리시)",
        },
      ],
    },
  ],
});
