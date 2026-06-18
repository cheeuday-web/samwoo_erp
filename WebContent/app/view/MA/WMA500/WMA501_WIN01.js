Ext.define("iPlusERP.view.MA.WMA500.WMA501_WIN01", {
  extend: "Ext.panel.Panel",
  xtype: "WMA501_WIN01",
  controller: "WMA501_WIN01_CT",
  viewModel: "WMA501_WIN01_ST",
  layout: {
    type: "vbox",
    align: "stretch",
  },
  dockedItems: [
    {
      xtype: "commonToolbar4",
      baseParams: {
        MODULE_ID: "D0000", // 프로그램 모듈 최상부모코드
        FORM_ID: "WMA501_WIN01", // 프로그램 화면명
      },
    },
    {
      xtype: "container",
      layout: {
        type: "vbox",
        align: "stretch",
      },
      margin: "0 5",
      items: [
        {
          xtype: "fieldset",
          title: "상세검색",
          flex: 1,
          layout: "hbox",
          defaults: {
            margin: "0 5 5 0",
          },
          collapsible: true,
          items: [
            {
              xtype: "button",
              itemId: "btn_SearchDate01",
              dfLink: "df_Search01",
              text: "출고의뢰일",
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
                    itemId: "searchMaterialCode",
                    emptyText: "품목코드",
                    autoEl: {
                      "data-qtip": "품목코드",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchMaterialName",
                    emptyText: "품목명",
                    autoEl: {
                      "data-qtip": "품목명",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchMaterialSpec",
                    emptyText: "규격",
                    autoEl: {
                      "data-qtip": "규격",
                    },
                    enableKeyEvents: true,
                  },
                  // { xtype: "menuseparator" },
                  {
                    xtype: "textfield",
                    itemId: "searchOutputReqNo",
                    emptyText: "출고의뢰번호",
                    autoEl: {
                      "data-qtip": "출고의뢰번호",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchReqDeptName",
                    emptyText: "요청부서",
                    autoEl: {
                      "data-qtip": "요청부서",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchReqBaseName",
                    emptyText: "요청자",
                    autoEl: {
                      "data-qtip": "요청자",
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: "textfield",
                    itemId: "searchReqWareHouseName",
                    emptyText: "의뢰창고",
                    autoEl: {
                      "data-qtip": "의뢰창고",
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
                        iconCls: "fas fa-search",
                        text: "검색",
                      },
                      "->",
                      {
                        xtype: "button",
                        itemId: "btn_SearchReset",
                        ui: "btnCls_other3",
                        iconCls: "fas fa-sync",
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
                    itemId: "cboPlant",
                    emptyText: "사업장",
                    autoEl: {
                      "data-qtip": "사업장",
                    },
                    queryMode: "local",
                    // displayField: "CODE_NAME_FULL",
                    // valueField: "CODE_ID2",
                    displayField: "CODE_NAME",
                    valueField: "CODE_ID",
                    bind: {
                      store: "{storeCombo_Plant}",
                    },
                    forceSelection: true,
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
                        iconCls: "x-fa fa-refresh",
                        text: "초기화",
                      },
                    ],
                  },
                ],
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
        {
          xtype: "fieldcontainer",
          layout: "hbox",
          defaults: {
            margin: "0 1 0 0",
          },
          items: [
            {
              xtype: "button",
              itemId: "btn_Move_WSA404",
              ui: "btnCls_other2",
              text: "출하등록으로 이동",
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
        store: "{gridStore_01}",
      },
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
      },
      features: [
        {
          ftype: "summary",
          dock: "bottom",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
          width: 40,
          //                    locked: true,
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
            return "합계";
          },
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "OUTPUT_REQ_NO",
          width: 110,
          text: "출고의뢰번호",
        },
        {
          xtype: "datecolumn",
          dataIndex: "REG_DATE",
          width: 100,
          text: "출고의뢰일",
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "BASE_NAME",
          width: 60,
          text: "요청자",
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "DEPARTMENT_NAME",
          width: 70,
          text: "요청부서",
        },
        {
          xtype: "datecolumn",
          dataIndex: "OUT_DATE",
          width: 80,
          text: "불출요청일",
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
          width: gColdWidth_MaterialName,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
          width: gColdWidth_MaterialSpec,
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
          align: "center",
          width: 40,
          dataIndex: "MATERIAL_UNIT",
          text: "단위",
        },
        {
          xtype: "numbercolumn",
          align: "end",
          dataIndex: "ORDER_QTY",
          width: 80,
          text: "요청량",
          editor: {
            xtype: "numberfield",
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },

        {
          xtype: "gridcolumn",
          align: "center",
          width: 70,
          dataIndex: "WAREHOUSE_NAME",
          text: "입고창고",
        },

        {
          xtype: "gridcolumn",
          align: "center",
          width: 60,
          dataIndex: "USE_NAME",
          text: "사용용도",
        },
        {
          xtype: "gridcolumn",
          align: "center",
          width: 100,
          dataIndex: "REFE",
          text: "비고",
        },
        {
          xtype: "gridcolumn",
          align: "center",
          width: 100,
          dataIndex: "PLANT_NAME",
          text: "사업장",
        },
        {
          xtype: "numbercolumn",
          align: "end",
          dataIndex: "OUTPUT_QTY",
          width: 60,
          text: "출고량",
          editor: {
            xtype: "numberfield",
          },
        },
      ],
    },
  ],
});
