/***************************************************************************
 * 프로그램명 : 구매관리 > 구매요청관리 > 일괄자재 소요산출
 * 파  일  명 : WMA105_VW
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 일괄자재 소요산출 View
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA100.WMA105_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA105_VW",

  controller: "WMA105_CT",
  viewModel: "WMA105_ST",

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
      title: replaceLocale("상세검색"),
      flex: 1,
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
                  text: "수주일",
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
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: "5 0",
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
                        itemId: "serchMaterialCode",
                        emptyText: "품목코드검색",
                        autoEl: {
                          "data-qtip": "품목코드검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchMeterialName",
                        emptyText: "품목명검색",
                        autoEl: {
                          "data-qtip": "품목명검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchMaterialSpec",
                        emptyText: "규격검색",
                        autoEl: {
                          "data-qtip": "규격검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOrderNo",
                        emptyText: "수주/생산No검색",
                        autoEl: {
                          "data-qtip": "수주/생산No검색",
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
                            text: replaceLocale("검색"),
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_SearchReset",
                            ui: "btnCls_other3",
                            text: replaceLocale("초기화"),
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
                {
                  xtype: "textfield",
                  fieldLabel: "거래처코드",
                  name: "CUSTOMER_CODE",
                  itemId: "tfCustCode",
                  hidden: true,
                },
                {
                  xtype: "textfield",
                  itemId: "tfCustName",
                  name: "CUSTOMER_NAME",
                  emptyText: "거래처",
                  autoEl: {
                    "data-qtip": "거래처",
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
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  flex: 2,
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
      itemId: "grid_01",
      flex: 1.5,
      bind: {
        store: "{gridStore_01}",
      },
      columnLines: true,
      // viewConfig: {
      //   enableTextSelection: true,
      //   emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
      // },
      stateful: true,
      stateId: "WMA105_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
      features: [
        {
          ftype: "summary",
          dock: "bottom",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
        },
        {
          xtype: "checkcolumn",
          dataIndex: "SELECT",
          text: replaceLocale("선택"),
          // locked: true,
          headerCheckbox: true,
        },
        {
          //   xtype: "checkcolumn",
          dataIndex: "MAT_CNT",
          text: replaceLocale("제조") + "<br>" + replaceLocale("BOM"),
          align: "center",
          width: 70,
          renderer: function (value, meta, record) {
            if (value == 0) {
              meta.tdStyle = "color:red;";
              return "미설정";
            } else if (value > 0) {
              meta.tdStyle = "background-color:#03CF5D;color:#fff;";
              return "설정";
            }
          },
          //   renderer: function (value, meta, record, row, col) {
          //     meta.tdCls = "x-item-disabled";
          //     if (value > 0) {
          //       return new Ext.ux.CheckColumn().renderer(true);
          //     } else {
          //       return new Ext.ux.CheckColumn().renderer(false);
          //     }
          //   },
        },
        {
          //   xtype: "checkcolumn",
          dataIndex: "CHILD_CNT",
          text: replaceLocale("표준") + "<br>" + replaceLocale("BOM"),
          align: "center",
          width: 70,
          renderer: function (value, meta, record) {
            if (value == 0) {
              meta.tdStyle = "color:red;";
              return "미설정";
            } else if (value > 0) {
              meta.tdStyle = "background-color:#03CF5D;color:#fff;";
              return "설정";
            }
          },
          //   renderer: function (value, meta, record, row, col) {
          //     meta.tdCls = "x-item-disabled";

          //     if (value > 0) {
          //       return new Ext.ux.CheckColumn().renderer(true);
          //     } else {
          //       return new Ext.ux.CheckColumn().renderer(false);
          //     }
          //   },
        },
        {
          dataIndex: "ORDER_NO",
          text: replaceLocale("수주번호"),
          width: 110,
        },
        {
          dataIndex: "PROD_END_FLAG_NAME",
          text: replaceLocale("생산<br>상태"),
          width: 70,
          align: "center",
        },
        {
          dataIndex: "ORDER_GEN_GBN",
          text: replaceLocale("구분1"),
          width: 70,
          align: "center",
        },
        {
          dataIndex: "ORDER_GBN_NAME",
          text: replaceLocale("구분2"),
          width: 70,
        },
        {
          dataIndex: "STATUS_GBN_NAME",
          text: replaceLocale("상태"),
          width: 70,
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: replaceLocale("수주일"),
        },
        {
          dataIndex: "CUST_ORDER_NO",
          text: replaceLocale("고객발주<br>번호"),
          width: 110,
        },
        {
          dataIndex: "CUSTOMER_NAME",
          text: replaceLocale("거래처"),
          width: 150,
        },
        {
          dataIndex: "ITEM_CODE",
          text: replaceLocale("품목코드"),
          width: 100,
          align: "center",
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("품목명"),
          width: 150,
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("규격"),
          width: 150,
        },
        {
          //   xtype: "checkcolumn",
          dataIndex: "DIVIDED",
          text: replaceLocale("K/D"),
          align: "center",
          width: 70,
          renderer: function (value, meta, record) {
            if (value == 0) {
              meta.tdStyle = "color:red;";
              return "미설정";
            } else if (value > 0) {
              meta.tdStyle = "background-color:#03CF5D;color:#fff;";
              return "설정";
            }
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: replaceLocale("납기일"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: replaceLocale("수주량"),
          width: 100,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NOW_QTY",
          text: replaceLocale("현재고량"),
          width: 100,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "PROD_PLAN_QTY",
          text: replaceLocale("생산계획량"),
          width: 100,
        },
        {
          xtype: "datecolumn",
          dataIndex: "DIRECT_START_DATE",
          text: replaceLocale("작업지시일<br>(계획)"),
        },
        {
          xtype: "datecolumn",
          dataIndex: "DIRECT_END_DATE",
          text: replaceLocale("작업종료일<br>(계획)"),
        },
        {
          xtype: "numbercolumn",
          editor: null,
          dataIndex: "CNT",
          text: replaceLocale("변경<br>차수"),
          width: 60,
        },
        {
          dataIndex: "BASE_NAME",
          width: 100,
          align: "center",
          text: replaceLocale("영업담당자"),
        },
        {
          dataIndex: "WAREHOUSE_NAME",
          text: replaceLocale("창고"),
          width: 100,
        },
        {
          dataIndex: "BIGO",
          text: replaceLocale("주문개요"),
          width: 100,
        },
        {
          dataIndex: "BOX_METHOD",
          text: replaceLocale("포장방법"),
          width: 100,
        },
        {
          dataIndex: "REMARK",
          text: replaceLocale("비고"),
          width: 100,
        },
        {
          dataIndex: "PLANT_NAME",
          text: replaceLocale("사업장"),
          width: 90,
          align: "center",
        },
        {
          dataIndex: "SALE_OVERSEA_NAME",
          text: replaceLocale("국내수출"),
          width: 90,
          align: "center",
        },
      ],
    },
    {
      xtype: "splitter",
      style: "background-color: #3892d4 !important; border: none;",
      height: 6,
    },
    {
      xtype: "container",
      flex: 2,
      layout: {
        type: "vbox",
        align: "stretch",
      },
      items: [
        {
          layout: "center",
          // style: "border-bottom:1px solid #eee;",
          bodyPadding: "5 0",
          items: [
            {
              xtype: "button",
              itemId: "btn_MoveOutPlan",
              text: '<span style="font-size:14px;">집계</span>',
              padding: "7 50",
              ui: "btnCls_other2",
              iconCls: "fas fa-angle-double-down",
            },
          ],
        },
        {

          xtype: "form",
          itemId: "form_Main",
          layout: {
            type: "vbox",
            align: "stretch",
          },
          flex: 1,
          trackResetOnLoad: true,
          items: [
            {
              xtype: "grid",
              itemId: "grid_02",
              flex: 1,
              minHeight: 300,
              bind: {
                store: "{gridStore_02}",
              },
              selModel: "cellmodel",
              columnLines: true,
              // viewConfig: {
              //   enableTextSelection: true,
              //   emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
              //   // overItemCls: "row-over-color-none",
              // },
              stateful: true,
              stateId: "WMA105_grid_02_v1" + window.sessionStorage.getItem("loginFlagUser"),
              tbar: [
                {
                  xtype: "fieldcontainer",
                  layout: {
                    type: "vbox",
                    align: "stretch",
                  },
                  flex: 1,
                  items: [
                    // {
                    //   xtype: "fieldcontainer",
                    //   layout: {
                    //     type: "hbox",
                    //     align: "stretch",
                    //   },
                    //   flex: 1,
                    //   items: [
                    //     {
                    //       xtype: "displayfield",
                    //       value:
                    //         "☜ 상단의 생산/개발의뢰No건을 선택후 '소요자재내역 집계' 를 하여 해당 자재를 선택후 구매요청을 하십시오.",
                    //       fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
                    //     },
                    //     {
                    //       xtype: "tbspacer",
                    //       flex: 1,
                    //     },

                    //   ],
                    // },
                    // {
                    //   xtype: "fieldcontainer",
                    //   layout: {
                    //     type: "hbox",
                    //     align: "stretch",
                    //   },
                    //   flex: 1,
                    //   items: [
                    //     {
                    //       xtype: "displayfield",
                    //       value:
                    //         "☜ 소요자재내역 조회후 '입고예정량', '불출요청량'항목을 더블클릭시 상세보기화면 기동합니다.",
                    //       fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
                    //     },
                    //   ],
                    // },
                    {
                      xtype: "fieldset",
                      // title: replaceLocale("상세검색"),
                      flex: 1.5,
                      // collapsible: true,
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
                            type: "hbox",
                            align: "stretch",
                          },
                          margin: "0 0 5 0",
                          items: [
                            {
                              xtype: "button",
                              itemId: "btn_SearchDate03",
                              dfLink: "df_Search03",
                              text: "조회기준일",
                              iconAlign: "right",
                              // iconCls: 'x-fa fa-caret-down',
                              ui: "btnCls_other3",
                              ytype: true,
                              hidden: false,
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
                                    itemId: "df_Search03_FromDate",
                                    emptyText: "From",
                                    format: "Y-m-d",
                                    width: 120,
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                    editable: false,
                                  },
                                  {
                                    xtype: "datefield",
                                    itemId: "df_Search03_ToDate",
                                    emptyText: "To",
                                    format: "Y-m-d",
                                    width: 120,
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, +1),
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
                            },
                            {
                              xtype: "checkbox",
                              itemId: "ck_NoShow", // 완료건 안보이게
                              boxLabel: "완료건 안보이기",
                            },
                            {
                              xtype: "tbspacer",
                              flex: 1,
                            },
                            {
                              xtype: "textfield",
                              itemId: "searchField",
                              fieldLabel: "구성품 문자열 찾기",
                              labelAlign: "right",
                              labelSeparator: " ",
                              labelWidth: 200,
                              flex: 1,
                              emptyText: "품목코드, 품목명, 규격 검색, 구매처",
                              autoEl: {
                                "data-qtip": "품목코드, 품목명, 규격, 구매처 검색",
                              },
                              checkChangeBuffer: 300,
                              enableKeyEvents: true,
                              inputType: "search",
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: "fieldcontainer",
                      layout: {
                        type: "hbox",
                        align: "stretch",
                      },
                      flex: 1,
                      items: [
                        // {
                        //   xtype: "tbspacer",
                        //   flex: 1,
                        // },
                        {
                          xtype: "textfield",
                          itemId: "tf_WareCode",
                          fieldLabel: replaceLocale("창고"),
                          labelWidth: 30,
                          inputType: "search",
                          editable: false,
                          fieldStyle: "background-color:#eee;",
                          triggers: {
                            search: {
                              cls: "x-form-search-trigger",
                              hideOnReadOnly: false,
                              handler: "onOpenWindow",
                            },
                          },
                        },
                        {
                          xtype: "button",
                          itemId: "btn_WareHouseCode_Apply",
                          text: replaceLocale("적용"),
                          ui: "btnCls_other2",
                          margin: "0 5 0 0",
                        },
                        {
                          xtype: "textfield",
                          fieldLabel: replaceLocale("사용용도"),
                          labelWidth: 45,
                          itemId: "tf_UseName",
                          enableKeyEvents: true,
                          value: "",
                          editable: false,
                          inputType: "search",
                          fieldStyle: "background-color:#eee;",
                          triggers: {
                            search: {
                              cls: "x-form-search-trigger",
                              hideOnReadOnly: false,
                              handler: "onOpenWindow",
                            },
                          },
                        },
                        {
                          xtype: "button",
                          itemId: "btn_UseCode_Apply",
                          text: replaceLocale("적용"),
                          ui: "btnCls_other2",
                        },
                        {
                          xtype: "tbspacer",
                          flex: 1,
                        },
                        {
                          xtype: "button",
                          itemId: "btn_PURCHASE",
                          text: replaceLocale("구매요청"),
                          margin: "0 2 0 0",
                          ui: "btnCls_other2",
                        },
                        {
                          xtype: "button",
                          itemId: "btn_Delete",
                          text: replaceLocale("구매요청 삭제"),
                          margin: "0 2 0 0",
                          ui: "btnCls_other2",
                        },
                        {
                          xtype: "button",
                          itemId: "btn_Move_WCO315",
                          text: replaceLocale("구매단가등록화면"),
                          margin: "0 2 0 0",
                          ui: "btnCls_other2",
                        },
                        {
                          xtype: "button",
                          itemId: "btn_Move_WCO319",
                          text: replaceLocale("구매소요일 변경"),
                          margin: "0 2 0 0",
                          ui: "btnCls_other2",
                        },
                        {
                          xtype: "button",
                          itemId: "btn_Open_WMA622",
                          text: replaceLocale("재고조회"),
                          ui: "btnCls_other2",
                          handler: function () {
                            var Open_WMA622 = Ext.create("iPlusERP.view.MA.WMA600.WMA622_VW", {});
                            Open_WMA622.showWindowFlag = true;
                            var Window = Ext.create("Ext.window.Window", {
                              title: "재고현황",
                              width: "80%",
                              height: "80%",
                              layout: "fit",
                              items: [Open_WMA622],
                            });

                            Window.show();
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
              plugins: [
                {
                  ptype: "cellediting",
                  clicksToEdit: 1,
                },
              ],
              viewConfig: {
                emptyText: "<center>조회내역이 없습니다.</center>",
                stripeRows: false,
                enableTextSelection: true,
                getRowClass: function (record) {
                  console.log(record.get("PURCHASE_REQ_NO"));
                  if (record.get("PURCHASE_REQ_NO")) {
                    return "row-color-1";
                  } else {
                    return "row-color-2";
                  }
                },
              },
              columns: [
                {
                  xtype: "rownumberer",
                  locked: true,
                },
                {
                  xtype: "checkcolumn",
                  dataIndex: "SELECT_FLAG",
                  text: replaceLocale("선택"),
                  width: 50,
                  locked: true,
                  headerCheckbox: true,
                  renderer: function (value, meta, record) {
                    if (record.get("PURCHASE_REQ_NO") != "") {
                      return;
                    }
                    return new Ext.grid.column.Check().renderer(value);
                  },
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MAT_LEVEL",
                  text: replaceLocale("레벨"),
                  align: "center",
                  width: 50,
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "BOM_FLAG_NAME",
                  text: replaceLocale("구성품<br>구분"),
                  width: 90,
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_CODE",
                  itemId: "MATERIAL_CODE",
                  text: replaceLocale("품목코드"),
                  align: "center",
                  width: 75,
                  renderer: "onRenderer",
                  renderer: function (value, meta, record) {
                    meta.tdCls = "fontImpotantCls";
                    return value;
                  },
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_NAME",
                  text: replaceLocale("품목명"),
                  renderer: "onRenderer",
                  width: 150,
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_SPEC",
                  text: replaceLocale("규격"),
                  renderer: "onRenderer",
                  width: 150,
                  locked: true,
                },
                {
                  dataIndex: "LEAD_TIME",
                  text: replaceLocale("구매<br>소요일"),
                  width: 90,
                  align: " right",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "SAFE_INVOICE",
                  text: replaceLocale("안전재고"),
                  align: "end",
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY",
                  text: replaceLocale("현재고량"),
                  renderer: function (value, meta, record) {
                    meta.tdStyle = "font-weight:bold;";
                    return value != null ? value.toLocaleString() : "";
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOT_INPUT_QTY",
                  text: replaceLocale("입고예정량"),
                  editor: null,
                  format: "0,000",
                  listeners: {
                    dblclick: function (grid, record, item, index, e, eOpts) {
                      var selectedRecord = grid.getStore().getAt(index);
                      var sm = grid.getSelectionModel().getSelection()[0];
                      var win = Ext.create("iPlusERP.view.MA.WMA100.WMA105_WIN01");
                      win.show();

                      var controller = win.getController();
                      controller.showWindow(
                        sm.get("MATERIAL_NAME"),
                        sm.get("MATERIAL_CODE"),
                        sm.get("MATERIAL_SPEC"),
                        sm.get("LEAD_TIME"),
                        sm.get("SAFE_INVOICE"),
                        sm.get("NOW_QTY")
                      );
                    },
                  },
                  renderer: function (value, meta, record) {
                    meta.tdStyle = "font-weight:bold;color:blue;";
                    return value;
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOT_OUTPUT_QTY",
                  text: replaceLocale("불출요청량"),
                  editor: null,
                  format: "0,000",

                  renderer: function (value, meta, record) {
                    meta.tdStyle = "font-weight:bold;color:red;";
                    return value != null ? value.toLocaleString() : "";
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "MAT_REQ_QTY",
                  text: replaceLocale("소요량"),
                  editor: null,
                  format: "0,000",
                  renderer: function (value, meta, record) {
                    meta.tdStyle = "font-weight:bold;color:black;";
                    return value != null ? value.toLocaleString() : "";
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "OVER_QTY",
                  text: replaceLocale("과부족량"),
                  editor: null,
                  format: "0,000",
                  renderer: function (value, meta, record) {
                    if (value < 0) {
                      meta.tdStyle = "font-weight:bold;color:black;";
                    }
                    return value != null ? value.toLocaleString() : "";
                  },
                },
                {
                  xtype: "datecolumn",
                  dataIndex: "DELIVERY_DATE",
                  text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>요청납기일'),
                  cls: "editColumnCls",
                  editor: {
                    xtype: "datefield",
                    minValue: new Date(), // 오늘 날짜 이후만 선택 가능 (예: 오늘 포함)
                    allowBlank: false, // 빈 값 허용 여부
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "OUTPUT_QTY",
                  text: replaceLocale("출고량"),
                  editor: null,
                  format: "0,000",
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "PURCHASE_QTY",
                  text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>구매확정량'),
                  cls: "editColumnCls",
                  format: "0,000",
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "INPUT_UPRICE",
                  text: replaceLocale("구매단가"),
                  editor: null,
                  format: "0,000",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "CUSTOMER_NAME",
                  text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>구매처'),
                  enableKeyEvents: true,
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "col_CustName",
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        handler: "onOpenWindow",
                      },
                    },
                  },
                },
                {
                  dataIndex: "CUSTOMER_CODE",
                  text: replaceLocale("구매처코드"),
                  hidden: true,
                },
                {
                  dataIndex: "WAREHOUSE_NAME",
                  text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고명'),
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "WareHouseName",
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        handler: "onOpen_Window",
                      },
                    },
                  },
                },
                {
                  dataIndex: "WAREHOUSE_CODE",
                  text: replaceLocale("창고코드"),
                  hidden: true,
                },
                {
                  dataIndex: "ORDER_NO",
                  text: replaceLocale("수주/생산No"),
                  width: 110,
                },
                {
                  dataIndex: "ITEM_CODE",
                  text: replaceLocale("제품코드"),
                  width: 100,
                },
                {
                  dataIndex: "ITEM_NAME",
                  text: replaceLocale("제품명"),
                  width: 150,
                },
                {
                  dataIndex: "USE_NAME",
                  text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사용용도'),
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "col_useName",
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        handler: "onOpen_Window",
                      },
                    },
                  },
                },
                {
                  dataIndex: "USE_CODE",
                  text: replaceLocale("사용용도코드"),
                  hidden: true,
                },
                {
                  xtype: "checkcolumn",
                  dataIndex: "DELETE_FLAG",
                  text: replaceLocale("삭제"),
                  renderer: function (value, meta, record) {
                    if (record.get("PURCHASE_REQ_NO") == "") {
                      return;
                    }
                    return new Ext.grid.column.Check().renderer(value);
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "ORDER_QTY",
                  text: replaceLocale("발주량"),
                  editor: null,
                  format: "0,000",
                },
                {
                  dataIndex: "PURCHASE_REQ_NO",
                  itemId: "PURCHASE_REQ_NO",
                  text: replaceLocale("구매요청번호"),
                  width: 110,
                },
                {
                  dataIndex: "PURCHASE_CNFRM_NO",
                  itemId: "PURCHASE_CNFRM_NO",
                  text: replaceLocale("구매확정번호"),
                  width: 110,
                },
                {
                  dataIndex: "PURCHASE_REQ_FLAG",
                  text: replaceLocale("구매<br>요청"),
                  width: 50,
                  align: "center",
                  renderer: function (value, meta, record) {
                    if (record.get("PURCHASE_REQ_NO")) {
                      meta.tdStyle = "color:blue;";
                      value = "O";
                    } else if (!record.get("PURCHASE_REQ_NO")) {
                      meta.tdStyle = "color:red;";
                      value = "X";
                    }
                    return value;
                  },
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "PURCHASE_CNFRM_FLAG",
                  text: replaceLocale("구매<br>확정"),
                  width: 50,
                  align: "center",
                  renderer: function (value, meta, record) {
                    if (record.get("PURCHASE_CNFRM_NO")) {
                      meta.tdStyle = "color:blue;";
                      value = "O";
                    } else if (!record.get("PURCHASE_CNFRM_NO")) {
                      meta.tdStyle = "color:red;";
                      value = "X";
                    }
                    return value;
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
