/***************************************************************************
 * 프로그램명 : 구매관리 > 재고관리 > 재품입고현황
 * 파  일  명 : WMA626
 * 작  성  자 : 
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 
 *       - 수정내역 : 


 * 설      명 :  view
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA600.WMA626", {
  extend: "Ext.panel.Panel",
  xtype: "WMA626",
  controller: "WMA626",
  viewModel: "WMA626",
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
                  text: "조회기간",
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
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: "5 0",
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptyText: "To",
                        width: 130,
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
                  text: "납기일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  hidden: true,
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
                        width: 130,
                        padding: "5 0",
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptyText: "To",
                        width: 130,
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
                  itemId: "btn_SearchDate03",
                  dfLink: "df_Search03",
                  text: "반입일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  hidden: true,
                  menu: [
                    { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                    { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                    { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                    { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                    { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                    { xtype: "menuseparator" },
                    { text: "직접입력" },
                    {
                      xtype: "datefield",
                      itemId: "df_Search03_ToDate",
                      emptyText: "To",
                      format: "Y-m-d",
                      width: 130,
                      editable: false,
                    },
                    {
                      xtype: "datefield",
                      itemId: "df_Search03_FromDate",
                      emptyText: "From",
                      format: "Y-m-d",
                      width: 130,
                      editable: false,
                    },
                    {
                      xtype: "button",
                      itemId: "btn_Apply3",
                      margin: 5,
                      gubun: "05",
                      ui: "btnCls_other2",
                      text: "적용하기",
                    },
                  ],
                },
                {
                  xtype: "checkbox",
                  itemId: "chk_zeroFlag",
                  boxLabel: '<span style="color: blue;"></span>' + replaceLocale("0재고 표시"),
                  checked: false,
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "button",
                  text: "검색어",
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
                        xtype: "textfield",
                        itemId: "SearchItem",
                        emptyText: "품목통합검색",
                        autoEl: {
                          "data-qtip": "품목통합검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOrderNo",
                        emptyText: "수주번호",
                        autoEl: {
                          "data-qtip": "수주번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchPoNo",
                        emptyText: "PO/No",
                        autoEl: {
                          "data-qtip": "PO/No",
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
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "tagfield",
                        itemId: "cbo_WareHouse",
                        emptyText: "창고",
                        autoEl: {
                          "data-qtip": "창고",
                        },
                        queryMode: "local",
                        displayField: "WAREHOUSE_NAME",
                        valueField: "WAREHOUSE_CODE",
                        bind: {
                          store: "{panelStore_WareHouse}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                      },

                      {
                        xtype: "textfield",
                        itemId: "serchCustName",
                        emptyText: "거래처",
                        autoEl: {
                          "data-qtip": "거래처",
                        },
                        valueTag: "",
                        inputType: "search",
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        // readOnly: true,
                        editable: false,
                        hidden: true,
                        // readOnlyCls: 'fieldReadOnlyCls',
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
                        itemId: "serchCustCode",
                        valueTag: "",
                        inputType: "search",
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        hidden: true,
                      },

                      {
                        xtype: "tagfield",
                        itemId: "cboPlant",
                        emptyText: replaceLocale("사업장"),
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
                        hidden: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cboOrderGbn2",
                        emptyText: "수주구분",
                        autoEl: {
                          "data-qtip": "수주구분",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStoreOrderGbn}",
                        },
                        forceSelection: true,
                        hidden: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tfSaleManName",
                        name: "SALE_MAN_NAME",
                        emptyText: "영업담당자",
                        autoEl: {
                          "data-qtip": "영업담당자",
                        },
                        editable: false,
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onOpenWindow",
                          },
                        },
                        hidden: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tfSaleManCode",
                        name: "SALE_MAN_CODE",
                        emptyText: "영업담당자",
                        hidden: true,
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
                // {
                //   xtype: "checkbox",
                //   itemId: "chk_zeroFlag",
                //   boxLabel: '<span style="color: blue;"></span>' + replaceLocale("0재고 표시"),
                //   checked: true,
                // },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "통합검색",
                  //   emptyText: "수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격, Part No, 제조사",
                  flex: 2,
                  inputType: "search",
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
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
      //   title: replaceLocale("수주현황"),
      itemId: "grid_01",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      features: [
        {
          ftype: "summary",
          dock: "top",
        },
      ],
      //   tools: [
      //     {
      //       xtype: "button",
      //       itemId: "btn_Move_WSA311",
      //       text: "수주등록으로 이동",
      //       margin: "0 5 0 0",
      //       ui: "btnCls_other2",
      //     },
      //     {
      //       xtype: "button",
      //       itemId: "btn_Move_WCS503",
      //       ui: "btnCls_other2",
      //       text: "Repair 조치내역으로 이동",
      //       hidden: true,
      //     },
      //   ],
      columns: [
        {
          xtype: "rownumberer",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return "합계";
          },
        },
        {
          dataIndex: "WAREHOUSE_NAME",
          text: "창고",
        },
        {
          dataIndex: "TYPE_NAME",
          text: "Type",
        },
        {
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
        },
        {
          dataIndex: "LEVEL_NAME",
          text: "등급",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SAFE_INVOICE",
          text: "안전재고",
        },
        {
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          text: "이월재고",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "IWOLQTY",
              text: "수량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "STANDARD_PRICE",
              text: "단가",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "IWOL_AMT",
              text: "금액",
              width: 150,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          text: "당월입고",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "CUR_IN_QTY",
              text: "수량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "STANDARD_PRICE",
              text: "단가",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "CUR_IN_AMT",
              text: "금액",
              width: 150,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          text: "당월출고",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "CUR_OUT_QTY",
              text: "수량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "STANDARD_PRICE",
              text: "단가",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "CUR_OUT_AMT",
              text: "금액",
              width: 150,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        {
          text: "재고",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_QTY",
              text: "수량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "STANDARD_PRICE",
              text: "단가",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_AMT",
              text: "금액",
              width: 150,
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                  return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                }
              },
            },
          ],
        },
        // {
        //   align: "center",
        //   dataIndex: "M_ORDER_NO",
        //   width: 120,
        //   text: "수주번호",
        //   locked: true,
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 200,
        //   },
        //   renderer: function (value, meta, record) {
        //     meta.tdCls = "fontImpotantCls";
        //     return value;
        //   },
        // },
        // {
        //   dataIndex: "ORDER_GUBUN_NAME1",
        //   width: 60,
        //   text: "수주구분<br>(대)",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   hidden: true,
        // },
        // {
        //   dataIndex: "ORDER_GUBUN_NAME2",
        //   width: 60,
        //   text: "수주구분<br>(중)",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   hidden: true,
        // },
        // {
        //   dataIndex: "ORDER_GUBUN_NAME3",
        //   width: 60,
        //   text: "수주구분<br>(소)",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   hidden: true,
        // },
        // {
        //   dataIndex: "M_ORDER_GBN",
        //   align: "center",
        //   width: 70,
        //   text: "수주구분",
        //   locked: true,
        //   renderer: "onRenderer_OrderGbn",
        //   exportRenderer: true,
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 120,
        //   },
        // },
        // {
        //   align: "center",
        //   dataIndex: "ORDER_STATUS",
        //   text: "수주</br>상태",
        //   locked: true,
        //   width: 70,
        //   renderer: function (value, meta, record) {
        //     if (value == "01") {
        //       // 진행
        //       meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
        //       value = "진행";
        //     } else if (value == "02") {
        //       // 종결
        //       meta.tdStyle = "background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;";
        //       value = "완료";
        //     } else if (value == "03") {
        //       meta.tdStyle = "border:1px solid red;color:red;";
        //       value = "지연";
        //     }
        //     return value;
        //   },
        //   exportRenderer: function (value, meta, record) {
        //     if (value == "01") {
        //       // 진행
        //       value = "진행";
        //     } else if (value == "02") {
        //       // 종결
        //       value = "완료";
        //     } else if (value == "03") {
        //       value = "지연";
        //     }
        //     return value;
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 100,
        //   },
        // },
        // {
        //   xtype: "datecolumn",
        //   dataIndex: "M_ORDER_DATE",
        //   width: 90,
        //   text: "수주일",
        //   locked: true,
        //   editor: null,
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 140,
        //   },
        // },

        // {
        //   text: replaceLocale("국내<br>수출"), //컬럼
        //   dataIndex: "SALE_OVERSEA_NAME",
        //   align: "center",
        //   width: 80,
        // },
        // {
        //   text: replaceLocale("고객발주번호"), //컬럼
        //   dataIndex: "M_CUST_ORDER_NO",
        //   width: 100,
        // },
        // {
        //   dataIndex: "M_CUSTOMER_NAME",
        //   width: 200,
        //   text: replaceLocale("거래처"), //수주처
        //   exportStyle: {
        //     width: 400,
        //   },
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "ORDER_AMOUNT",
        //   text: replaceLocale("총수주액<br>(부가세제외)"),
        //   width: 100,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "sum",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        // },
        // {
        //   text: replaceLocale("실적부서"),
        //   dataIndex: "SALE_DEPT_NAME",
        //   align: "center",
        //   width: 100,
        // },
        // {
        //   align: "center",
        //   dataIndex: "M_SALE_CHARGE_NAME",
        //   width: 80,
        //   text: replaceLocale("영업<br>담당자"),
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 140,
        //   },
        // },
        // {
        //   xtype: "numbercolumn",
        //   text: replaceLocale("통보횟수"),
        //   dataIndex: "WF_CNT",
        //   width: 70,
        //   editor: null,
        // },
        // {
        //   xtype: "numbercolumn",
        //   text: replaceLocale("첨부문서"),
        //   dataIndex: "DOCU_CNT",
        //   width: 70,
        // },
        // {
        //   dataIndex: "ITEM_CODE",
        //   text: "품목코드",
        //   align: "center",
        //   width: 90,
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 120,
        //   },
        // },
        // {
        //   dataIndex: "MATERIAL_NAME",
        //   text: "품목명",
        //   width: 200,
        //   exportStyle: {
        //     width: 400,
        //   },
        // },
        // {
        //   dataIndex: "MATERIAL_SPEC",
        //   text: "규격",
        //   width: 200,
        //   exportStyle: {
        //     width: 400,
        //   },
        // },
        // {
        //   text: replaceLocale("출하<br>Inter-Lock"),
        //   dataIndex: "INTER_LOCK_FLAG",
        //   align: "center",
        //   width: 100,
        //   renderer: function (value, meta, record) {
        //     if (value == "1") {
        //       meta.tdStyle = "border:1px solid red;color:red;";
        //       value = "Lock진행";
        //     } else if (value == "2") {
        //       meta.tdStyle = "border:1px solid blue;color:blue;";
        //       value = "Lock해제";
        //     } else {
        //       meta.tdStyle = "";
        //       value = "";
        //     }
        //     return value;
        //   },
        // },
        // {
        //   xtype: "checkcolumn",
        //   text: replaceLocale("K/D"),
        //   dataIndex: "DIVIDED",
        //   disabled: true,
        // },
        // {
        //   text: replaceLocale("K/D정보"),
        //   dataIndex: "CNT",
        //   align: "center",
        //   width: 70,
        //   renderer: function (value, meta, record) {
        //     if (value == "미설정") {
        //       meta.tdStyle = "border:1px solid red;color:red;";
        //     } else if (value == "설정됨") {
        //       meta.tdStyle = "background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;";
        //     }
        //     return value;
        //   },
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "ORDER_UNIT_QTY",
        //   menuDisabled: true,
        //   draggable: false,
        //   text: "수주량", //수량
        //   width: 90,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "sum",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        // },
        // {
        //   xtype: "datecolumn",
        //   dataIndex: "DELIVERY_DATE",
        //   width: 90,
        //   text: "납기일",
        //   renderer: function (value, meta, record) {
        //     if (record.get("DELIVERY_DATE") < value) {
        //       meta.tdStyle = "border:1px solid red;color:red;";
        //     }
        //     return Ext.util.Format.date(value, "Y/m/d");
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 140,
        //   },
        // },
        // {
        //   xtype: "numbercolumn",
        //   text: replaceLocale("변경차수"),
        //   dataIndex: "CHANGE_CNT",
        //   width: 80,
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "ORDER_PRICE",
        //   text: "수주단가",
        //   width: 80,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "average",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        // },
        // {
        //   text: replaceLocale("직접제조원가"),
        //   columns: [
        //     {
        //       xtype: "numbercolumn",
        //       text: replaceLocale("합계"),
        //       dataIndex: "SUM_COST",
        //       format: "#,##0.###",
        //       editor: null,
        //       renderer: function (value, meta, record) {
        //         meta.tdCls = "fontImpotantCls";
        //         return Ext.util.Format.number(value, "#,##0.###");
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       text: replaceLocale("%"),
        //       dataIndex: "COST_RATE",
        //       format: "#,##0.###",
        //       editor: null,
        //       renderer: function (value, meta, record) {
        //         return Ext.util.Format.number(value, "#,##0.###");
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       text: replaceLocale("재료비"),
        //       dataIndex: "LABOR_COST",
        //       format: "#,##0.###",
        //       editor: null,
        //       renderer: function (value, meta, record) {
        //         return Ext.util.Format.number(value, "#,##0.###");
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       text: replaceLocale("조립비"),
        //       dataIndex: "LABOR_COST1",
        //       format: "#,##0.###",
        //       editor: null,
        //       renderer: function (value, meta, record) {
        //         return Ext.util.Format.number(value, "#,##0.###");
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       text: replaceLocale("기타노무비"),
        //       dataIndex: "LABOR_COST2",
        //       format: "#,##0.###",
        //       editor: null,
        //       renderer: function (value, meta, record) {
        //         return Ext.util.Format.number(value, "#,##0.###");
        //       },
        //     },
        //   ],
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "ORDER_AMOUNT",
        //   text: "공급가액",
        //   width: 100,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "sum",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "TOTAL_AMOUNT",
        //   text: "총금액",
        //   width: 100,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "sum",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        // },
        // {
        //   text: replaceLocale("생산/개발부서"),
        //   dataIndex: "PROD_DEPT_NAME",
        //   align: "center",
        //   width: 100,
        // },
        // {
        //   text: replaceLocale("창고"),
        //   dataIndex: "WAREHOUSE_NAME",
        //   width: 100,
        // },
        // {
        //   text: replaceLocale("주문개요"),
        //   dataIndex: "M_BIGO",
        //   width: 100,
        // },
        // {
        //   text: replaceLocale("포장방법"),
        //   dataIndex: "BOX_METHOD",
        //   width: 100,
        // },
        // {
        //   width: 250,
        //   dataIndex: "REMARK",
        //   text: "비고",
        //   exportStyle: {
        //     width: 400,
        //   },
        //   exportRenderer: function (value, record) {
        //     const reg = /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\*"]/gi;
        //     //                    		  //특수문자 검증
        //     if (reg.test(value)) {
        //       //특수문자 제거후 리턴
        //       // console.log(value.replace(reg, ''));
        //       return value.replace(reg, "");
        //     } else {
        //       //특수문자가 없으므로 본래 문자 리턴
        //       return value;
        //     }
        //   },
        // },

        // {
        //   dataIndex: "M_CUSTOMER_NAME",
        //   width: 200,
        //   text: "수주처",
        //   exportStyle: {
        //     width: 400,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "PART_NO",
        //   text: "Part No",
        //   width: 200,
        //   exportStyle: {
        //     width: 400,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "MANUFACTORY",
        //   text: "제조사",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   align: "center",
        //   dataIndex: "ORDER_UNIT_NAME",
        //   width: 50,
        //   text: "단위",
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 100,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "ORDER_UNIT_QTY",
        //   text: "수량",
        //   width: 60,
        //   editor: {
        //     xtype: "numberfield",
        //   },
        //   summaryType: "sum",
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportStyle: {
        //     alignment: { horizontal: "Right" },
        //     width: 140,
        //   },
        //   exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //     if (parseFloat(value) > 0) {
        //       value = Ext.util.Format.number(value, "0,000.0");
        //     } else {
        //       value = "0.0";
        //     }
        //     return value;
        //   },
        //   exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     if (value > 0) {
        //       return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //     }
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   text: "원화",
        //   align: "center",
        //   exportRenderer: false,
        //   ignoreExport: true,
        //   columns: [
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "ESTIMATE_PRICE",
        //       text: "견적단가",
        //       width: 80,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "average",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "NEGO_AMOUNT",
        //       text: "Nego액",
        //       width: 80,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "ORDER_AMOUNT",
        //       text: "공급가액",
        //       width: 100,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "sum",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "VAT_AMOUNT",
        //       text: "부가세액",
        //       width: 80,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "sum",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "TOTAL_AMOUNT",
        //       text: "합계액",
        //       width: 100,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "sum",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //   ],
        // },
        // {
        //   text: "외화",
        //   exportRenderer: false,
        //   ignoreExport: true,
        //   columns: [
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "ORDER_FOR_PRICE",
        //       text: "외화단가",
        //       width: 80,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "sum",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //     {
        //       xtype: "numbercolumn",
        //       dataIndex: "ORDER_FOR_AMOUNT",
        //       text: "외화금액",
        //       width: 80,
        //       editor: {
        //         xtype: "numberfield",
        //       },
        //       summaryType: "sum",
        //       summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //       exportStyle: {
        //         alignment: { horizontal: "Right" },
        //         width: 140,
        //       },
        //       exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
        //         if (parseFloat(value) > 0) {
        //           value = Ext.util.Format.number(value, "0,000.0");
        //         } else {
        //           value = "0.0";
        //         }
        //         return value;
        //       },
        //       exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //         if (value > 0) {
        //           return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
        //         }
        //       },
        //     },
        //   ],
        // },
        // {
        //   align: "center",
        //   dataIndex: "VAT_FLAG_NAME",
        //   width: 100,
        //   text: "계산서<br>구분",
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 200,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   align: "center",
        //   dataIndex: "VAT_INC_FLAG_NAME",
        //   width: 60,
        //   text: "부가세<br>여부",
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 120,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   align: "center",
        //   dataIndex: "VAT_GBN_NAME",
        //   width: 60,
        //   text: "부가세<br>구분",
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 120,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "M_DEL_CUST_NAME",
        //   width: 120,
        //   text: "납품처",
        //   exportStyle: {
        //     width: 400,
        //   },
        //   exportRenderer: false,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "M_SAL_CUST_NAME",
        //   width: 120,
        //   text: "매출처",
        //   exportStyle: {
        //     width: 400,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "SERIAL_NO",
        //   text: "S/No",
        //   exportStyle: {
        //     width: 200,
        //   },
        //   hidden: true,
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "PRODUCT_SERIAL_NO",
        //   width: 100,
        //   text: "제조번호",
        //   exportStyle: {
        //     width: 200,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "CS_NO",
        //   text: "C/S No",
        //   width: 100,
        //   exportStyle: {
        //     width: 200,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "PO_DATE",
        //   text: "PO일자",
        //   exportStyle: {
        //     alignment: { horizontal: "Center" },
        //     width: 140,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "PO_NO",
        //   width: 80,
        //   text: "PO/No",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "PR",
        //   width: 80,
        //   text: "PR",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   dataIndex: "CUST_ITEM_CODE",
        //   width: 100,
        //   text: "업체품목코드",
        //   exportStyle: {
        //     width: 140,
        //   },
        //   ignoreExport: true,
        // },
        // {
        //   align: "center",
        //   dataIndex: "OPMAN_NAME",
        //   width: 100,
        //   text: "최종수정자",
        //   // exportStyle: {
        //   //   alignment: { horizontal: 'Center' },
        //   //   width: 140,
        //   // },
        //   ignoreExport: true,
        // },
        // {
        //   xtype: "datecolumn",
        //   dataIndex: "OPTIME",
        //   format: "Y/m/d H:i",
        //   width: 120,
        //   text: "최종수정일시",
        //   editor: null,
        //   ignoreExport: true,
        // },
      ],
    },
  ],
});
