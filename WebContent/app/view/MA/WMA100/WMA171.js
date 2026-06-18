/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>품목별 후가공절차등록 
 * 파  일  명 : WMA171.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.01
 * 수정이력 
 *    1. 2023.11.01
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : 품목별 후가공절차등록하는 view
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA100.WMA171", {
  extend: "Ext.panel.Panel",
  xtype: "WMA171",
  controller: "WMA171",
  viewModel: {
    type: "WMA171",
  },
  layout: {
    type: "vbox", // layout 세로
    align: "stretch", // 수평방향에서 화면펴준다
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
                        xtype: "combobox",
                        itemId: "cbo_Factory",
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
                        hidden: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cbo_Account",
                        emptyText: "품목계정",
                        autoEl: {
                          "data-qtip": "품목계정",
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
              ],
            },
            //======================
            {
              xtype: "tbspacer",
              flex: 1,
            },
            {
              xtype: "textfield",
              itemId: "tf_Search",
              fieldLabel: "통합검색",
              emptyText: "",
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
              hidden: true,
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: "panel",
      flex: 1,
      layout: "border",
      title: "",
      items: [
        {
          xtype: "gridpanel",
          excelTitle: "품목",
          itemId: "grid_01",
          region: "west",
          width: 300,
          minWidth: 300, //최소길이
          bind: {
            store: "{gridStore_01}",
          },
          split: true, //크기 수동 조정
          // viewConfig: {
          //   emptyText: "<center>데이터가 없습니다.</center>",
          //   stripeRows: true,
          //   enableTextSelection: true,
          // },
          plugins: [
            {
              ptype: "gridexporter", // 플러그인 필수, 그리드 데이터 내보낼때 사용
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
              renderer: function (value, meta, record) {
                if (record.get("CNT") != 0) {
                  meta.tdCls = "row-color-1";
                } else {
                  meta.tdCls = "row-color-2";
                }
                return value;
              },
            },
            {
              xtype: "gridcolumn",
              align: "center",
              dataIndex: "MATERIAL_CODE",
              text: replaceLocale("품목코드"),
              itemId: "MATERIAL_CODE",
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
          flex: 1,
          region: "center",
          activeTab: 0,
          deferredRender: false, //탭활성화
          scrollable: true,
          layout: {
            type: "vbox",
            align: "stretch",
          },
          dockedItems: [
            {
              xtype: "toolbar",
              dock: "top",
              margin: 0,
              padding: "0 0 5 0",
              items: [
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "button",
                  itemId: "onBtn_New",
                  margin: "0 5 0 0",
                  ui: "btnCls_other2",
                  text: "행추가",
                },
                {
                  xtype: "button",
                  itemId: "onBtn_Delete",
                  margin: "0 5 0 0",
                  ui: "btnCls_other2",
                  text: "행삭제",
                },
              ],
            },
          ],
          items: [
            {
              xtype: "gridpanel",
              itemId: "grid_02",
              title: replaceLocale("후가공 절차등록 내역"),
              margin: "0 5 0 0",
              flex: 2,
              padding: "0 0 10 10",
              bind: {
                store: "{gridStore_02}",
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
              columns: [
                {
                  xtype: "rownumberer",
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "GBN_NAME",
                  text: replaceLocale("발주구분"),
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "GBN_Name",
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
                  text: "투입자재",
                  menuDisabled: "false",
                  sortable: false,
                  columns: [
                    {
                      dataIndex: "BF_MATERIAL_CODE",
                      text: "품목코드",
                      hidden: false,
                    },
                    {
                      xtype: "gridcolumn",
                      dataIndex: "BF_MATERIAL_NAME",
                      text: replaceLocale("품목명"),
                      cls: "editColumnCls",
                      width: 120,
                      editor: {
                        xtype: "textfield",
                        itemId: "Bf_MaterialName",
                        editable: false,
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onOpenWindow",
                          },
                        },
                      },
                    },
                  ],
                },
                {
                  text: "가공후",
                  menuDisabled: "false",
                  sortable: false,
                  columns: [
                    {
                      dataIndex: "AF_MATERIAL_CODE",
                      text: "품목코드",
                      hidden: false,
                    },
                    {
                      xtype: "gridcolumn",
                      dataIndex: "AF_MATERIAL_NAME",
                      text: replaceLocale("품목명"),
                      cls: "editColumnCls",
                      width: 120,
                      editor: {
                        xtype: "textfield",
                        itemId: "Af_MaterialName",
                        editable: false,
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onOpenWindow",
                          },
                        },
                      },
                    },
                  ],
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "CUSTOMER_NAME",
                  text: replaceLocale("후가공처"),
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
                  xtype: "gridcolumn",
                  dataIndex: "CUSTOMER_CODE",
                  text: replaceLocale("후가공처코드"),
                  hidden: true,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "MN_UPRICE",
                  text: replaceLocale("가공단가"),
                  cls: "editColumnCls",
                },
                {
                  xtype: "checkcolumn",
                  dataIndex: "INPUT_UPRICE_FLAG",
                  text: replaceLocale("구매단가<br>연동"),
                  cls: "editColumnCls",
                  width: 80,
                  hidden: true,
                },
                {
                  xtype: "checkcolumn",
                  dataIndex: "DELETE_FLAG",
                  text: replaceLocale("삭제"),
                  cls: "editColumnCls",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
