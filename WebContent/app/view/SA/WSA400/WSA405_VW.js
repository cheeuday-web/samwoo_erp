/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 출하처리등록[거래명세서 발행]
 * 파  일  명 : wsa405_vw.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리등록[거래명세서 발행] view
 ***************************************************************************/
Ext.define("iPlusERP.view.SA.SA400.WSA405_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WSA405_VW",

  controller: "WSA405_CT",
  viewModel: "WSA405_ST",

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
      title: "상세검색",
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
                        emptytext: "From",
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: "5 0",
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptytext: "To",
                        width: 130,
                        editable: false,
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
                        itemId: "df_Search02_ToDate",
                        emptytext: "From",
                        width: 130,
                        padding: "5 0",
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptytext: "To",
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
                        itemId: "serchCustName",
                        emptyText: "거래처",
                        autoEl: {
                          "data-qtip": "거래처",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchItem",
                        emptyText: "품목코드",
                        autoEl: {
                          "data-qtip": "품목코드",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchItemName",
                        emptyText: "품목명",
                        autoEl: {
                          "data-qtip": "품목명",
                        },

                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchItemSpec",
                        emptyText: "규격",
                        autoEl: {
                          "data-qtip": "규격",
                        },

                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchDeptName",
                        emptyText: "실적부서",
                        autoEl: {
                          "data-qtip": "실적부서",
                        },

                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchCustomerOrderNo",
                        emptyText: "영업담당자",
                        autoEl: {
                          "data-qtip": "영업담당자",
                        },

                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchCustomerOrderNo",
                        emptyText: "고객발주번호",
                        autoEl: {
                          "data-qtip": "고객발주번호",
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
                        itemId: "serchShipOrderNo",
                        emptyText: "출고의뢰번호",
                        autoEl: {
                          "data-qtip": "출고의뢰번호",
                        },

                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchShippingNo",
                        emptyText: "출고번호",
                        autoEl: {
                          "data-qtip": "출고번호",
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
                        publishes: "value",
                        forceSelection: true,
                        editable: true,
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
                      },
                      {
                        xtype: "textfield",
                        itemId: "tfSaleManCode",
                        name: "SALE_MAN_CODE",
                        emptytext: "영업담당자",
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
                {
                  xtype: 'button',
                  itemId: 'btn_OptionAllReset',
                  text: replaceLocale('옵션 초기화'),
                  iconCls: 'fas fa-sync',
                  // hidden: true,
                  ui: 'btnCls_other3',
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "통합검색",
                  emptyText: "출고번호, 수주번호, 영업담당자, 거래처명, 품목명, 규격",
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
      xtype: "grid",
      itemId: "grid_OutExe1",
      stateId: "WSA405_grid_OutExe1",
      flex: 1.5,
      bind: {
        store: "{gridStore_OutExe1}",
      },
      columns: [
        {
          xtype: "rownumberer",
        },
        {
          xtype: "checkcolumn",
          width: 40,
          dataIndex: "PRINT",
          align: "center",
          locked: true,
          headerCheckbox: true,
          text: replaceLocale("선택"),
          listeners: {
            headercheckchange: function (column, checked, e, eOpts) {
              var grid = column.up("grid");
              var store = grid.getStore();

              store.each(function (record) {
                if (record.get("FIRST_FLAG") === "1") {
                  record.set("PRINT", checked);
                } else {
                  record.set("PRINT", false);
                }
              });
            },
          },
          renderer: function (value, meta, record) {
            if (record.get("FIRST_FLAG") !== "1") {
              meta.tdCls = "x-item-disabled";
            }
            return new Ext.grid.column.Check().renderer(value);
          },
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("출력<br>여부"),
          dataIndex: "PRINT_TIME_FLAG",
          disabled: true,
          locked: true,
        },
        {
          width: 60,
          align: "center",
          dataIndex: "INSPECT_FLAG",
          hidden: true,
          text: replaceLocale("성적서"),
          locked: true,
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:#3867E8;color:#fff;";
              value = "등록";
            } else {
              meta.tdStyle = "background-color:#03CF5D;color:#fff;";
              value = "미등록";
            }
            return value;
          },
        },
        {
          dataIndex: "SHIPPING_NO",
          width: 120,
          align: "center",
          text: replaceLocale("출고번호"),
          renderer: function (value, meta, record) {
            meta.tdCls = "fontImpotantCls";
            return value;
          },
          locked: true,
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "SHIPPING_DATE",
          text: replaceLocale("출고일"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          dataIndex: "SHIPPLAN_SEQ",
          width: 120,
          align: "center",
          text: replaceLocale("출고의뢰번호"),
          exportStyle: {
            width: 200,
          },
        },
        {
          dataIndex: "BASE_NAME",
          align: "center",
          width: 90,
          text: replaceLocale("의뢰자"), //발행자
          exportStyle: {
            width: 140,
          },
          hidden: true,
        },
        {
          text: replaceLocale("수주번호"),
          align: "center",
          width: 110,
          dataIndex: "ORDER_NO",
        },
        {
          dataIndex: "ORDER_GBN_NAME",
          align: "center",
          width: 70,
          text: replaceLocale("구분"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          dataIndex: "STATUS_GBN_NAME",
          align: "center",
          width: 70,
          text: replaceLocale("상태"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: replaceLocale("수주일"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          dataIndex: "CUST_ORDER_NO",
          text: replaceLocale("고객발주번호"),
          width: 100,
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "CUSTOMER_NAME",
          text: replaceLocale("거래처"),
          width: 150,
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: "SALE_DEPT_NAME",
          align: "center",
          width: 90,
          text: replaceLocale("실적<br>부서"), //발행자
          exportStyle: {
            width: 140,
          },
        },
        {
          dataIndex: "SALE_EMP_NAME",
          align: "center",
          width: 90,
          text: replaceLocale("영업<br>담당"), //발행자
          exportStyle: {
            width: 140,
          },
        },
        {
          dataIndex: "ITEM_CODE",
          align: "center",
          text: replaceLocale("품목코드"),
          width: 80,
          exportStyle: {
            width: 80,
          },
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("품목명"),
          width: 100,
          exportStyle: {
            width: 100,
          },
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("규격"),
          width: 100,
          exportStyle: {
            width: 100,
          },
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("K/D"),
          dataIndex: "DIVIDED",
          disabled: true,
        },
        {
          text: replaceLocale("K/D정보"),
          dataIndex: "CNT",
          align: "center",
          width: 70,
          renderer: function (value, meta, record) {
            if (value === "미설정") {
              value = "";
            } else if (value === "설정됨") {
              meta.tdStyle = "background-color:#03CF5D;color:#fff;";
            }
            return value;
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          width: 130,
          text: replaceLocale("수주량"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 130,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SHIP_ORDER_QTY",
          width: 130,
          text: replaceLocale("출고<br>의뢰량"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 130,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SHIPPING_QTY",
          width: 130,
          text: replaceLocale("출고량"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 120,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SHIPPING_UPRICE",
          width: 130,
          text: replaceLocale("단가"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 120,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SHIPPING_AMOUNT",
          width: 130,
          text: replaceLocale("공급가액"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 120,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SHIPPING_TAX_AMOUNT",
          width: 130,
          text: replaceLocale("세액"),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "right" },
            width: 120,
          },
        },
        {
          xtype: "checkcolumn",
          dateIndex: "VAT_INC_FLAG",
          width: 60,
          text: replaceLocale("부가세"),
          disabled: true,
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: replaceLocale("납기일"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 90,
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "LEAVE_DATE",
          text: replaceLocale("송장일"),
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 90,
          },
          hidden: true,
          format: "Y/m/d",
        },
        {
          text: replaceLocale("참조사항"),
          dataIndex: "REMARK",
          width: 100,
        },
        {
          text: replaceLocale("사업장"),
          dataIndex: "PLANT_NAME",
          align: "center",
          width: 80,
        },
      ],
    },
    {
      xtype: "form",
      itemId: "form_Main",
      layout: "center",
      style: "border-bottom:1px solid #eee;",
      bodyPadding: "5 0",
      // hidden: true,
      items: [
        {
          xtype: "button",
          itemId: "btn_MoveOutPlan",
          text: "거래명세서발행 적용",
          scale: "medium",
          hidden: true,
          iconCls: "fas fa-angle-double-down",
        },
        {
          xtype: "button",
          itemId: "btn_MoveOutItem",
          text: "거래명세서발행 적용",
          scale: "medium",
          iconCls: "fas fa-angle-double-down",
        },
      ],
    },
    {
      // xtype: 'form',
      // itemId: 'form_Main',
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      items: [
        {
          xtype: "grid",
          itemId: "grid_OutExe2", // 거래명세서 상세
          stateId: "WSA405_grid_OutExe2",
          title: "",
          flex: 1,
          bind: {
            store: "{gridStore_OutExe2}",
          },
          selModel: "cellmodel",
          columnLines: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
            overItemCls: "row-over-color-none",
          },
          plugins: [
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
            {
              ptype: "gridexporter",
            },
          ],
          features: [
            {
              ftype: 'summary',
              dock: 'top',
            },
          ],
          tbar: [
            {
              xtype: "datefield",
              itemId: "df_leaveDate",
              name: "LEAVE_DATE",
              fieldLabel: "송장일",
              beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
              value: new Date(),
              margin: "0 10 0 0",
              allowBlank: false,
            },
            {
              xtype: "checkboxfield",
              boxLabel: replaceLocale("PDF 출력"),
              itemId: "checkPdf",
              // flex: 1,
            },
            {
              xtype: 'button',
              itemId: 'btn_Move_WSA501_VW',
              text: '세금계산서 발행 이동',
              margin: '0 5 0 0',
              ui: 'btnCls_other2',
            },
            "->",
            {
              xtype: "button",
              itemId: "btn_onViewShippingNo",
              text: "조회",
              margin: "0 5 0 0",
              ui: "btnCls_other2",
            },
          ],
          // tbar: [
          //     {
          //         xtype: 'form',
          //         itemId: 'form_Main',
          //         flex: 1,
          //         // title: replaceLocale('상세정보'),
          //         // collapsible: true,
          //         layout: {
          //             type: 'vbox',
          //             align: 'stretch',
          //         },
          //         items: [
          //             {
          //                 xtype: 'fieldcontainer',
          //                 layout: {
          //                     type: 'hbox',
          //                     align: 'stretch',
          //                 },
          //                 items: [
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 name: 'SHIPPING_NO',
          //                                 itemId: 'tf_ShoppingNo',
          //                                 fieldLabel: replaceLocale('출고처리번호'),
          //                                 editable: false,
          //                                 hidden: true,
          //                                 fieldStyle: 'background-color:#eee;',
          //                                 margin: '0 10 0 0',
          //                                 flex: 1,
          //                                 triggers: {
          //                                     search: {
          //                                         cls: 'x-form-search-trigger',
          //                                         handler: 'onOpenWindow',
          //                                     },
          //                                 },
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 // xtype: 'datefield',
          //                                 xtype: 'datefield',
          //                                 itemId: 'df_SHIPPING_DATE',
          //                                 name: 'SHIPPING_DATE',
          //                                 fieldLabel: '출고일',
          //                                 editable: false,
          //                                 hideTrigger: true, //달력 버튼 숨김
          //                                 readOnly: true, //
          //                                 // disabled: true,
          //                                 fieldStyle: 'background-color:#eee;',
          //                                 //beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
          //                                 margin: '0 10 0 0',
          //                                 // allowBlank: false,
          //                                 flex: 1,
          //                                 // listeners: {
          //                                 //     render: function (field) {
          //                                 //         field.setValue(Ext.Date.format(field.up('form').down('#df_SHIPPING_DATE').getValue(), 'Y/m/d')); // 오늘 날짜로 설정
          //                                 //     },
          //                                 // },
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'datefield',
          //                                 itemId: 'df_leaveDate',
          //                                 name: 'LEAVE_DATE',
          //                                 fieldLabel: '송장일',
          //                                 beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
          //                                 value: new Date(),
          //                                 margin: '0 10 0 0',
          //                                 allowBlank: false,
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 name: 'M_CUSTOMER_CODE',
          //                                 itemId: 'tf_CustomerCode',
          //                                 hidden: true,
          //                             },
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '거래처',
          //                                 name: 'M_CUSTOMER_NAME',
          //                                 itemId: 'tf_CustomerName',
          //                                 margin: '0 10 0 0',
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },

          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 name: 'SHIPPING_DATE_ORIGIN',
          //                                 itemId: 'tf_ShippingDate_Origin',
          //                                 hidden: true,
          //                             },
          //                             {
          //                                 xtype: 'textfield',
          //                                 itemId: 'tf_ClosingDate',
          //                                 hidden: true,
          //                             },
          //                             {
          //                                 xtype: 'checkboxfield',
          //                                 boxLabel: replaceLocale('PDF 출력'),
          //                                 itemId: 'checkPdf',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                 ],
          //             },
          //             {
          //                 xtype: 'fieldcontainer',
          //                 layout: {
          //                     type: 'hbox',
          //                     align: 'stretch',
          //                 },
          //                 items: [
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '처리자',
          //                                 name: 'BASE_NAME',
          //                                 itemId: 'tf_baseName',
          //                                 margin: '0 10 0 0',
          //                                 hidden: true,
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '발행자',
          //                                 name: 'PRINT_CHARGE_NAME',
          //                                 itemId: 'tf_printChange',
          //                                 margin: '0 10 0 0',
          //                                 hidden: true,
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '발행일시',
          //                                 name: 'PRINT_TIME',
          //                                 itemId: 'df_PrintTime',
          //                                 // format: 'Y/m/d H:i',
          //                                 margin: '0 10 0 0',
          //                                 hidden: true,
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                                 listeners: {
          //                                     render: function (field) {
          //                                         if (!field.getValue()) {
          //                                             field.setValue(null);
          //                                         }
          //                                     },
          //                                 },
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '변경자',
          //                                 name: 'OPMAN_NAME2',
          //                                 itemId: 'tf_OpmanCode2',
          //                                 margin: '0 10 0 0',
          //                                 hidden: true,
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                     {
          //                         xtype: 'fieldcontainer',
          //                         flex: 1,
          //                         layout: {
          //                             type: 'hbox',
          //                             align: 'stretch',
          //                         },
          //                         defaults: {
          //                             margin: '0 10 0 0',
          //                         },
          //                         items: [
          //                             {
          //                                 xtype: 'textfield',
          //                                 fieldLabel: '변경일시',
          //                                 name: 'OPTIME2',
          //                                 itemId: 'df_Optime2',
          //                                 // format: 'Y/m/d H:i',
          //                                 margin: '0 10 0 0',
          //                                 hidden: true,
          //                                 readOnly: true,
          //                                 readOnlyCls: 'fieldReadOnlyCls',
          //                                 flex: 1,
          //                             },
          //                         ],
          //                     },
          //                 ],
          //             },
          //         ],
          //     },
          // ],//
          columns: [
            {
              xtype: "rownumberer",
            },
            {
              xtype: "checkcolumn",
              headerCheckbox: true,
              text: replaceLocale("저장"),
              dataIndex: "SELECT_CHECK",
            },
            {
              xtype: "checkcolumn",
              text: replaceLocale("인쇄"),
              dataIndex: "BATCH_FLAG",
              headerCheckbox: true,
            },
            {
              xtype: "checkcolumn",
              text: "마<br>감",
              disabled: true,
              dataIndex: "CLOSING_FLAG", //TSA407테이블에 컬럼이 없어 임시 히든처리
              // hidden: true,
            },
            {
              dataIndex: "SHIPPING_NO",
              width: 120,
              align: "center",
              text: replaceLocale("출고번호"),
              renderer: function (value, meta, record) {
                meta.tdCls = "fontImpotantCls";
                return value;
              },
              exportStyle: {
                width: 200,
              },
            },
            {
              xtype: "datecolumn",
              dataIndex: "SHIPPING_DATE",
              text: replaceLocale("출고일"),
              exportStyle: {
                alignment: { horizontal: "center" },
                width: 140,
              },
            },
            {
              text: "출고의뢰번호",
              dataIndex: "SHIPPLAN_SEQ",
              align: "center",
              width: 110,
            },
            {
              dataIndex: "SHIPPING_SEQNO",
              align: "center",
              text: replaceLocale("SHIPPING_SEQNO"),
              hidden: true,
            },
            {
              text: "수주번호",
              dataIndex: "ORDER_NO",
              align: "center",
              width: 110,
            },
            {
              text: "구분",
              dataIndex: "ORDER_GBN_NAME",
              align: "center",
              width: 70,
            },
            {
              xtype: "datecolumn",
              dataIndex: "ORDER_DATE",
              text: "수주일",
              editor: null,
            },
            {
              dataIndex: "ITEM_CODE",
              text: "품목코드",
              align: "center",
              width: 90,
            },
            {
              dataIndex: "MATERIAL_NAME",
              text: "품목명",
              width: 150,
            },
            {
              dataIndex: "MATERIAL_SPEC",
              text: "규격",
              width: 120,
            },
            {
              dataIndex: "CUSTOMER_NAME",
              text: replaceLocale("거래처"),
              width: 150,
              exportStyle: {
                width: 400,
              },
            },
            // {
            //     align: 'center',
            //     width: 50,
            //     dataIndex: 'UNIT_NAME',
            //     text: '단위',
            // },
            {
              xtype: "checkcolumn",
              dataIndex: "DIVIDED",
              text: "K/D",
              width: 50,
              disabled: true,
              exportStyle: {
                width: 60,
              },
            },
            {
              dataIndex: "CNT",
              text: "K/D<br>정보",
              width: 70,
              align: "center",
              renderer: function (value, meta, record) {
                if (value === "미설정") {
                  // meta.tdStyle = 'border:1px solid red;color:red;';
                  value = "";
                } else if (value === "설정됨") {
                  meta.tdStyle = "background-color:#d9d9d9;color:#000;font-weight:bold;";
                }
                return value;
              },
              exportStyle: {
                alignment: { horizontal: "Center" },
                width: 120,
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_QTY",
              width: 90,
              text: "수주량",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIP_UNIT_QTY",
              width: 90,
              text: "출고의뢰량",
              editor: null,
            },
            // {
            //     xtype: 'numbercolumn',
            //     dataIndex: 'ORDER_UNIT_QTY',
            //     width: 90,
            //     text: '현재고량<br>(출고시점)',
            //     editor: null,
            // },
            {
              xtype: "numbercolumn",
              dataIndex: "ENABLE_QTY",
              width: 90,
              text: "미출고량",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIPPING_QTY", // tsa403테이블
              width: 80,
              text: "출고량",
              editor: null,
            },
            // {
            //     dataIndex: 'PRODUCT_SERIAL_NO',
            //     text: '창고',
            // },
            {
              xtype: "datecolumn",
              dataIndex: "DELIVERY_DATE",
              text: "납기일",
              editor: null,
            },
            {
              dataIndex: "PLANT_NAME",
              text: "사업장",
              width: 80,
              align: "center",
            },
            {
              width: 150,
              dataIndex: "BIGO",
              text: "주문개요",
            },
            {
              width: 150,
              dataIndex: "BOX_METHOD",
              text: "포장방법",
            },
            {
              width: 150,
              dataIndex: "REMARK",
              text: "비고",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIPPING_UPRICE",
              width: 90,
              text: '<font color="#FF006C">*</font> ' + "단가",
              editor: {
                xtype: "numberfield",
              },
              cls: "editColumnCls",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIPPING_AMOUNT",
              width: 90,
              text: "공급가액",
              editor: null,
              format: '#,000',
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                return Ext.util.Format.number(value, '#,###.0');
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIPPING_TAX_AMOUNT",
              width: 90,
              text: "세액",
              editor: null,
              format: '#,000',
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                return Ext.util.Format.number(value, '#,###.0');
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "SHIPPING_TOTAMOUNT",
              width: 90,
              text: "합계",
              editor: null,
              format: '#,000',
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                return Ext.util.Format.number(value, '#,###.0');
              },
            },
            {
              xtype: "checkcolumn",
              dataIndex: "VAT_INC_FLAG",
              width: 70,
              text: "부가세",
              disabled: true,
            },
            {
              dataIndex: "BASE_NAME",
              align: "center",
              width: 90,
              text: replaceLocale("처리자"),
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: "LEAVE_DATE",
              align: "center",
              width: 90,
              text: replaceLocale("송장일"),
              exportStyle: {
                width: 140,
              },
              hidden: true,
              format: "Y/m/d",
            },
            {
              dataIndex: "PRINT_CHARGE_NAME",
              align: "center",
              width: 90,
              text: replaceLocale("발행자"),
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: "datecolumn",
              dataIndex: "PRINT_TIME",
              text: replaceLocale("발행일시"),
              exportStyle: {
                width: 140,
              },
            },
            {
              dataIndex: "OPMAN_NAME2",
              align: "center",
              width: 90,
              text: replaceLocale("최종 변경자"),
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: "datecolumn",
              dataIndex: "OPTIME2",
              text: replaceLocale("번경일시"),
              exportStyle: {
                width: 140,
              },
              format: "Y/m/d H:i",
              editor: null,
            },
            {
              xtype: "checkcolumn",
              width: 50,
              dataIndex: "DELETE",
              headerCheckbox: true,
              text: "삭제",
              hidden: true,
              listeners: {
                headercheckchange: function (column, checked, e, eOpts) {
                  var grid = column.up("grid");
                  var store = grid.getStore();

                  store.each(function (record) {
                    if (record.get("TAX_FLAG") !== "1") {
                      record.set("DELETE", checked);
                    } else {
                      record.set("DELETE", false);
                    }
                  });
                },
              },
              renderer: function (value, meta, record) {
                if (record.get("TAX_FLAG") === "1") {
                  meta.tdCls = "x-item-disabled";
                }
                return new Ext.grid.column.Check().renderer(value);
              },
            },
          ],
        },
      ],
    },
    {
      xtype: "fieldcontainer",
      layout: "hbox",
      hidden: true,
      items: [
        {
          xtype: "component",
          html:
            '<form id="viewerForm_WSA405">' +
            '<input name="FACTORY_CODE">' +
            '<input name="SHIPPING_NO">' +
            '<input name="SHIPPING_SEQNO">' +
            '<input name="SHIPPLAN_SEQ">' +
            '<input name="ORDER_NO">' +
            '<input name="ORDER_SEQNO">' +
            "</form>",
        },
      ],
    },
  ],
});
