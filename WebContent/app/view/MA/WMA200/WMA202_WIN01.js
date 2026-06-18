Ext.define("iPlusERP.view.MA.WMA200.WMA202_WIN01", {
  extend: "Ext.window.Window",
  xtype: "WMA202_WIN01",
  title: "구매확정 목록",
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
  controller: "WMA202_WIN01_CT",
  viewModel: {
    type: "WMA202_WIN01_ST",
  },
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
                  text: "구매확정일",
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
                        itemId: "btn_Apply1",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                  // menu: [

                  // ],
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
                        itemId: "searchCustName",
                        emptyText: "거래처통합검색",
                        autoEl: {
                          "data-qtip": "거래처통합검색",
                        },
                        enableKeyEvents: true,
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
                        itemId: "searchPurchaseCNFRMNo",
                        emptyText: "구매확정번호",
                        autoEl: {
                          "data-qtip": "구매확정번호",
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
                            iconCls: "x-fa fa-refresh",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "textfield",
                  itemId: "searchReqEmpNM",
                  emptyText: "요청자",
                  autoEl: {
                    "data-qtip": "요청자",
                  },
                  enableKeyEvents: true,
                },
                {
                  xtype: "textfield",
                  fieldLabel: "부서코드",
                  name: "",
                  itemId: "tf_reqdeptCD",
                  hidden: true,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_reqdeptNM",
                  name: "요청부서",
                  emptyText: "요청부서",
                  autoEl: {
                    "data-qtip": "요청부서",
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
                  xtype: "combo",
                  itemId: "combo_01",
                  fieldLabel: "회사명",
                  labelSeparator: "",
                  labelAlign: "right",
                  labelWidth: 80,
                  margin: "0 25 1 0",
                  editable: false,
                  queryMode: "local",
                  displayField: "CODE_NAME_FULL",
                  valueField: "CODE_ID2",
                  bind: {
                    store: "{storeCombo_02}",
                  },
                  hidden: true,
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  margin: "0 0 1 5",
                  fieldLabel: "선택한 발주거래처",
                  itemId: "txtCustCode",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 110,
                  readOnly: true,
                  hidden: false,
                },
                {
                  xtype: "textfield",
                  margin: "0 25 1 0",
                  fieldLabel: "",
                  itemId: "txtCustName",
                  labelAlign: "right",
                  labelSeparator: " ",
                  readOnly: true,
                  hidden: false,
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
      title: "",
      itemId: "grid_ReqList",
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
      //			listeners: {
      //				itemdblclick: 'onitemdblclick'
      //			},
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
        },
        {
          xtype: "gridcolumn",
          text: "긴급",
          align: "center",
          dataIndex: "EMERGENCY_FLAG",
          width: 50,
          sortable: false,
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
          locked: true,
        },
        {
          xtype: "checkcolumn",
          width: 35,
          dataIndex: "CHECK_FLAG",
          text: "선택",
          headerCheckbox: true,
          menuDisabled: true,
          sortable: false,
          listeners: {
            headercheckchange: "onHeaderCheckChange",
          },
          locked: true,
        },
        {
          xtype: "gridcolumn",
          width: 110,
          dataIndex: "PURCHASE_CNFRM_NO",
          align: "center",
          text: "구매확정번호",
          locked: true,
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          dataIndex: "REQ_EMP_NAME",
          width: 80,
          align: "center",
          text: "요청자",
          locked: true,
        },
        {
          xtype: "datecolumn",
          dataIndex: "CNFRM_DATE",
          align: "center",
          text: "구매확정일",
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          width: 100,
          dataIndex: "CUSTOMER_CODE",
          align: "center",
          text: "구매처코드",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          width: 80,
          dataIndex: "CUSTOMER_NAME",
          text: "구매처명",
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          width: 100,
          dataIndex: "REQ_DEPT_NAME",
          align: "center",
          text: "요청부서명",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 60,
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialCode,
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialName,
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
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
          hidden: false,
          width: gColdWidth_Manufactory,
        },

        {
          xtype: "gridcolumn",
          dataIndex: "LOCATION",
          text: "보관위치(Loc)",
          hidden: true,
        },

        {
          xtype: "gridcolumn",
          width: gColdWidth_Unit,
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "numbercolumn",
          width: 75,
          dataIndex: "SAVE_TIME_STOCK_QTY",
          text: "구매요청시<br>재고량",
          hidden: true,
        },
        {
          xtype: "numbercolumn",
          width: 75,
          dataIndex: "NOW_QTY",
          text: "재고량",
        },
        {
          xtype: "gridcolumn",
          width: 65,
          dataIndex: "LEAD_TIME",
          text: "구매<br>소요일",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "PURCHASE_QTY",
          text: "확정량",
          width: 75,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "KI_ORDER_QTY",
          text: "기발주량",
          width: 75,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: "발주수량",
          width: 75,
        },
        {
          xtype: "datecolumn",
          dataIndex: "DELIVERY_DATE",
          text: "요청납기일",
          width: gColdWidth_Date,
        },
        {
          xtype: "datecolumn",
          dataIndex: "CNFRM_DELIVERY_DATE",
          text: "확정납기일",
          width: gColdWidth_Date,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          width: 60,
          text: "사용<br>용도",
        },
        {
          xtype: "gridcolumn",
          width: 150,
          defaultWidth: 70,
          dataIndex: "CNFRM_REFERENCE",
          text: "비고",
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
        // {
        //   xtype: "button",
        //   itemId: "btn_Apply",
        //   margin: "0 10 1 40",
        //   text: "적용",
        //   ui: "default-small",
        // },
        // {
        //   xtype: "button",
        //   itemId: "btn_serch",
        //   text: "조회",
        //   ui: "default-small",
        // },

        {
          xtype: "button",
          itemId: "btn_Apply",
          text: replaceLocale("적용"),
          margin: "0 5 5 0",
          ui: "btnCls_other2",
          iconCls: "x-fas fa-check",
          // <i class="fas fa-check-square"></i>
        },
        {
          xtype: "button",
          itemId: "btn_serch",
          text: replaceLocale("조회"),
          margin: "0 5 5 0",
          ui: "btnCls_other2",
          iconCls: "x-fas fa-search",
          // <i class="fas fa-check-square"></i>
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
