/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>품목별 후가공절차등록 현황
 * 파  일  명 : WMA172.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.01
 * 수정이력 
 *    1. 2023.11.01
 *       - 수정자   : 
 *       - 수정내역 :  

 * 설      명 : 품목별 후가공절차등록 현황 view
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA100.WMA172", {
  extend: "Ext.panel.Panel",
  xtype: "WMA172",

  controller: "WMA172",
  viewModel: {
    type: "WMA172",
  },

  layout: {
    type: "hbox",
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
                        itemId: "txtMaterialCode",
                        emptyText: "품목코드검색",
                        autoEl: {
                          "data-qtip": "품목코드검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtMaterialName",
                        emptyText: "품목명검색",
                        autoEl: {
                          "data-qtip": "품목명검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtMaterialSpec",
                        emptyText: "규격검색",
                        autoEl: {
                          "data-qtip": "규격검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtManuFactory",
                        emptyText: "제조사검색",
                        autoEl: {
                          "data-qtip": "제조사검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtPartNo",
                        emptyText: "Part No검색",
                        autoEl: {
                          "data-qtip": "Part No검색",
                        },
                        enableKeyEvents: true,
                        hidden: true,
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
                        itemId: "cboPlant",
                        emptyText: replaceLocale("사업장"),
                        autoEl: {
                          "data-qtip": "사업장",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME_FULL",
                        valueField: "CODE_ID2",
                        bind: {
                          store: "{storeCombo_Plant}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cbo_Account",
                        emptyText: "계정분류검색",
                        autoEl: {
                          "data-qtip": "계정분류검색",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_01}",
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "combo_01",
                        emptyText: "대분류",
                        autoEl: {
                          "data-qtip": "대분류",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_02}",
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "combo_02",
                        emptyText: "중분류",
                        autoEl: {
                          "data-qtip": "중분류",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_03}",
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "combo_03",
                        emptyText: "소분류",
                        autoEl: {
                          "data-qtip": "소분류",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_04}",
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
                  xtype: "checkbox",
                  itemId: "ck_NoShow",
                  boxLabel: '<span style="color: blue;">등록된 품목만 조회</span>',
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "통합검색",
                  emptyText: "품목코드, 품목명, 규격, 계정, 제조사",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  margin: "0 0 5 0",
                  triggers: {
                    clear: {
                      cls: "x-form-clear-trigger",
                      handler: "onClearTriggerClick",
                      hidden: true,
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
  items: [
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      title: replaceLocale("품목별 후가공절차등록 현황"),
      flex: 2,
      bind: {
        store: "{gridStore_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA172_grid_01_v1_" + window.sessionStorage.getItem("loginFlagUser"),
      // viewConfig: {
      //   enableTextSelection: true,
      //   emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
      //   overItemCls: "row-over-color-none",
      // },
      // plugins: [],
      tools: [
        {
          xtype: "button",
          itemId: "btn_Move_WMA171",
          margin: "0 5 0 0",
          text: replaceLocale("후가공절차등록으로 이동"),
          ui: "btnCls_other2",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
        },
        {
          xtype: "gridcolumn",
          align: "center",
          dataIndex: "MATERIAL_CODE",
          text: replaceLocale("품목코드"),
          renderer: function (value, meta, record) {
            meta.tdCls = "fontImpotantCls";
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("품목명"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("규격"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: replaceLocale("제조사"),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: replaceLocale("Part No"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "STANDARD_PRICE",
          text: replaceLocale("표준단가"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "LABOR_COST",
          text: replaceLocale("표준노무비"),
        },
        {
          xtype: "numbercolumn",
          dataIndex: "MANU_EXPENSES",
          text: replaceLocale("표준경비"),
        },
      ],
    },
    {
      xtype: "panel",
      layout: {
        type: "hbox",
        align: "stretch",
      },
      flex: 1.2,
      items: [
        {
          xtype: "gridpanel",
          itemId: "grid_02",
          title: replaceLocale("후가공 절차등록 내역"),
          margin: "0 5 0 0",
          flex: 2,
          padding: "0 10 10 10",
          bind: {
            store: "{gridStore_02}",
          },
          selModel: "cellmodel",
          stateful: true,
          stateId: "WMA172_grid_02_v1_" + window.sessionStorage.getItem("loginFlagUser"),
          columnLines: true,
          // viewConfig: {
          //   enableTextSelection: true,
          //   emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
          //   overItemCls: "row-over-color-none",
          // },
          plugins: [
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
            {
              ptype: "gridexporter",
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "GBN_NAME",
              text: replaceLocale("발주구분"),
            },
            {
              xtype: "gridcolumn",
              dataIndex: "BF_MATERIAL_NAME",
              text: replaceLocale("투입자재명"),
            },
            {
              xtype: "gridcolumn",
              dataIndex: "AF_MATERIAL_NAME",
              text: replaceLocale("가공후 품목명"),
            },
            {
              xtype: "gridcolumn",
              dataIndex: "CUSTOMER_NAME",
              text: replaceLocale("후가공처"),
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MN_UPRICE",
              text: replaceLocale("가공단가"),
            },
          ],
        },
      ],
    },
  ],
});
