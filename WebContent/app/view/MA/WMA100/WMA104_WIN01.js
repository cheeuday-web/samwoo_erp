Ext.define("iPlusERP.view.MA.WMA100.WMA104_WIN01", {
  extend: "Ext.window.Window",
  xtype: "WMA104_WIN01",
  title: "구매요청 목록",
  width: 1200,
  height: 700,
  modal: true,
  resizable: false,
  scrollable: true,
  closeToolText: "닫기",
  layout: {
    type: "vbox",
    align: "stretch",
  },
  requires: ["iPlusERP.controller.MA.WMA100.WMA104_WIN01_CT", "iPlusERP.store.MA.WMA100.WMA104_WIN01_ST"],
  controller: "WMA104_WIN01_CT",
  viewModel: {
    type: "WMA104_WIN01_ST",
  },
  tbar: [
    {
      xtype: "fieldset",
      flex: 1,
      title: "",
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
                  text: "구매요청일",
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
                  ui: "btnCls_other3",
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "textfield",
                        itemId: "serchPurchaseReqNo",
                        emptyText: "구매요청번호",
                        autoEl: {
                          "data-qtip": "구매요청번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchReqDept",
                        emptyText: "요청부서",
                        autoEl: {
                          "data-qtip": "요청부서",
                        },
                        enableKeyEvents: true,
                      },
                      // {
                      //   xtype: "textfield",
                      //   itemId: "serchReqName",
                      //   emptyText: "요청자",
                      //   autoEl: {
                      //     "data-qtip": "요청자",
                      //   },
                      //   enableKeyEvents: true,
                      // },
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
                  xtype: "textfield",
                  fieldLabel: "요청자",
                  labelWidth: 40,
                  itemId: "serchReqName",
                  // emptyText: "요청자",
                  autoEl: {
                    "data-qtip": "요청자",
                  },
                  enableKeyEvents: true,
                },
              ],
            },
          ],
        },
        {
          xtype: "tbspacer",
          flex: 1,
        },
        {
          xtype: "textfield",
          itemId: "tf_Search",
          fieldLabel: "품목통합검색",
          margin: "0 0 5 0",
          flex: 1,
          enableKeyEvents: true,
          labelAlign: "right",
        },
        {
          xtype: "combo",
          itemId: "combo_01",
          fieldLabel: "회사명",
          labelSeparator: "",
          labelAlign: "right",
          labelWidth: 80,
          margin: "0 ",
          editable: false,
          queryMode: "local",
          displayField: "CODE_NAME_FULL",
          valueField: "CODE_ID2",
          bind: {
            store: "{storeCombo_02}",
          },
          hidden: true,
        },
      ],
    },
    // {
    //   xtype: "container",
    //   layout: {
    //     type: "vbox",
    //     align: "stretch",
    //   },
    //   items: [
    //     {
    //       xtype: "fieldset",
    //       margin: 0,
    //       collapsible: true,
    //       title: "",
    //       width: 1180,
    //       layout: {
    //         type: "hbox",
    //         align: "stretch",
    //       },
    //       items: [
    //         {
    //           xtype: "button",
    //           itemId: "btn_SearchDate01",
    //           dfLink: "df_Search01",
    //           text: "구매요청일",
    //           iconAlign: "right",
    //           // iconCls: 'x-fa fa-caret-down',
    //           ui: "btnCls_other3",
    //           ytype: true,
    //           menu: {
    //             plain: true,
    //             items: [
    //               { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
    //               { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
    //               { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
    //               { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
    //               { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
    //               { xtype: "menuseparator" },
    //               { text: "직접입력" },
    //               {
    //                 xtype: "datefield",
    //                 itemId: "df_Search01_FromDate",
    //                 emptyText: "From",
    //                 format: "Y-m-d",
    //                 width: 120,
    //                 value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
    //                 editable: false,
    //               },
    //               {
    //                 xtype: "datefield",
    //                 itemId: "df_Search01_ToDate",
    //                 emptyText: "To",
    //                 format: "Y-m-d",
    //                 width: 120,
    //                 value: new Date(),
    //                 editable: false,
    //               },
    //               {
    //                 xtype: "button",
    //                 itemId: "btn_Apply",
    //                 margin: 5,
    //                 gubun: "05",
    //                 ui: "btnCls_other2",
    //                 text: "적용하기",
    //               },
    //             ],
    //           },
    //         },

    //         {
    //           xtype: "button",
    //           ytype: true,
    //           text: "검색어",
    //           iconAlign: "right",
    //           // iconCls: 'x-fa fa-caret-down',
    //           ui: "btnCls_other3",
    //           menu: {
    //             plain: true,
    //             defaults: {
    //               padding: "5 0 0 0",
    //             },
    //             items: [
    //               {
    //                 xtype: "textfield",
    //                 itemId: "serchPurchaseReqNo",
    //                 emptyText: "구매요청번호",
    //                 autoEl: {
    //                   "data-qtip": "구매요청번호",
    //                 },
    //                 enableKeyEvents: true,
    //               },
    //               {
    //                 xtype: "textfield",
    //                 itemId: "serchReqDept",
    //                 emptyText: "요청부서",
    //                 autoEl: {
    //                   "data-qtip": "요청부서",
    //                 },
    //                 enableKeyEvents: true,
    //               },
    //               {
    //                 xtype: "textfield",
    //                 itemId: "serchReqName",
    //                 emptyText: "요청자",
    //                 autoEl: {
    //                   "data-qtip": "요청자",
    //                 },
    //                 enableKeyEvents: true,
    //               },
    //               {
    //                 xtype: "toolbar",
    //                 items: [
    //                   {
    //                     xtype: "button",
    //                     itemId: "btn_Search",
    //                     ui: "btnCls_other2",
    //                     text: "검색",
    //                   },
    //                   "->",
    //                   {
    //                     xtype: "button",
    //                     itemId: "btn_SearchReset",
    //                     ui: "btnCls_other3",
    //                     iconCls: "x-fa fa-refresh",
    //                     text: "초기화",
    //                   },
    //                 ],
    //               },
    //             ],
    //           },
    //         },
    //         {
    //           xtype: "tbspacer",
    //           flex: 1,
    //         },
    //         {
    //           xtype: "textfield",
    //           itemId: "tf_Search",
    //           margin: "0 0 5 0",
    //           fieldLabel: "품목통합검색",
    //           labelAlign: "right",
    //           labelSeparator: " ",
    //           labelWidth: 90,
    //           width: 450,
    //           enableKeyEvents: true,
    //           labelAlign: "right",
    //         },
    //         {
    //           xtype: "combo",
    //           itemId: "combo_01",
    //           fieldLabel: "회사명",
    //           labelSeparator: "",
    //           labelAlign: "right",
    //           labelWidth: 80,
    //           margin: "0 ",
    //           editable: false,
    //           queryMode: "local",
    //           displayField: "CODE_NAME_FULL",
    //           valueField: "CODE_ID2",
    //           bind: {
    //             store: "{storeCombo_02}",
    //           },
    //           hidden: true,
    //         },
    //       ],
    //     },
    //     {
    //       xtype: "panel",
    //       title: replaceLocale("구매요청품목"),
    //       margin: "5 0 0 0",
    //       bodyPadding: "5 0 0 0",
    //       layout: {
    //         type: "vbox",
    //         align: "stretch",
    //       },
    //       tools: [
    //         {
    //           xtype: "button",
    //           itemId: "btn_Apply1",
    //           text: replaceLocale("적용"),
    //           margin: "0 5 0 0",
    //           ui: "btnCls_other2",
    //         },
    //       ],
    //     },
    //   ],
    // },
  ],
  items: [
    {
      xtype: "grid",
      title: "",
      itemId: "grid_ReqList",
      columnLines: true,
      flex: 1,
      minWidth: 700,
      bind: {
        store: "{gridStore_ReqList}",
      },
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
        getRowClass: function (record) {
          return "boldText2";
        },
      },
      columns: [
        {
          xtype: "rownumberer",
          locked: true,
        },
        {
          xtype: "checkcolumn",
          dataIndex: "CHECK_FLAG",
          text: replaceLocale("선택"),
          headerCheckbox: true,
          locked: true,
          width: 60,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "EMERGENCY_FLAG",
          text: replaceLocale("긴급") + "<br>" + replaceLocale("구분"),
          width: 50,
          align: "center",
          locked: true,
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:red;color:#fff;";
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
        },

        {
          xtype: "gridcolumn",
          dataIndex: "PURCHASE_REQ_NO",
          text: replaceLocale("구매요청번호"),
          width: 105,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "REQ_EMP_NAME",
          text: replaceLocale("요청자"),
          width: 60,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: replaceLocale("품목<br>계정"),
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_CODE",
          text: replaceLocale("품목코드"),
          locked: true,
        },

        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("품목명"),
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("규격"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: replaceLocale("Part No"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: replaceLocale("제조사"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "LOCATION",
          text: replaceLocale("보관위치(Loc)"),
          hidden: true,
        },

        {
          xtype: "gridcolumn",
          dataIndex: "UNIT_NAME",
          text: replaceLocale("단위"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SAVE_TIME_STOCK_QTY",
          text: replaceLocale("구매요청시<br>재고수량"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NOW_QTY",
          text: replaceLocale("재고수량"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "LEAD_TIME",
          text: replaceLocale("구매<br>소요일"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "REQ_QTY",
          text: replaceLocale("<bold>요청수량</bold>"),
          editor: {
            xtype: "numberfield",
            selectOnFocus: true,
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: replaceLocale("요청납기일"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          text: replaceLocale("사용<br>용도"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "REFERENCE",
          text: replaceLocale("비고"),
          editor: {
            xtype: "textfield",
            selectOnFocus: true,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "PURCHASE_CRNFM_QTY",
          text: replaceLocale("확정<br>수량"),
        },
      ],
    },
    {
      xtype: "container",
      layout: {
        type: "hbox",
        pack: "end",
        align: "middle",
      },
      margin: "10 0 0 0", // 그리드와 버튼 사이 간격
      items: [
        {
          xtype: "button",
          itemId: "btn_Apply1",
          text: replaceLocale("적용"),
          margin: "0 5 5 0",
          ui: "default-small",
          iconCls: "x-fas fa-check",
        },
        {
          xtype: "button",
          itemId: "btn_View",
          text: replaceLocale("조회"),
          margin: "0 5 5 0",
          ui: "default-small",
          iconCls: "x-fa fa-search",
        },
        {
          xtype: "button",
          itemId: "btn_Close",
          text: replaceLocale("닫기"),
          margin: "0 5 5 0",
          iconCls: "x-fas fa-times",
          ui: "default-small",
          listeners: {
            click: function (button) {
              var win = button.up("window");
              win.close();
            },
          },
        },
      ],
    },
  ],
});
