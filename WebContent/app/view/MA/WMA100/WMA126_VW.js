Ext.define("iPlusERP.view.MA.WMA100.WMA126_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA126_VW",
  controller: "WMA126_CT",
  viewModel: {
    type: "WMA126_ST",
  },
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
      itemId: "fs_Search",
      flex: 1,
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
      collapsible: true,
      items: [
        {
          xtype: "fieldcontainer",
          layout: {
            type: "hbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "button",
              text: "선택사항",
              iconAlign: "right",
              // iconCls: 'x-fa fa-caret-down',
              ui: "btnCls_other3",
              hidden: false,
              menu: {
                plain: true,
                defaults: {
                  padding: "5 0 0 0",
                },
                items: [
                  {
                    xtype: "tagfield",
                    itemId: "combo_01",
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
                    editable: true,
                  },
                  {
                    xtype: "combobox",
                    itemId: "combo_05",
                    emptyText: "사용구분",
                    queryMode: "local",
                    displayField: "CODE_NAME",
                    valueField: "CODE_ID",
                    bind: {
                      store: "{storeCombo_05}",
                    },
                    autoEl: {
                      "data-qtip": "사용구분",
                    },
                    forceSelection: true,
                    editable: true,
                  },
                  {
                    xtype: "combobox",
                    itemId: "cbf_PLANT",
                    emptyText: "사업장",
                    queryMode: "local",
                    displayField: "CODE_NAME",
                    valueField: "CODE_ID",
                    bind: {
                      store: "{cboStore_Plant}",
                    },
                    autoEl: {
                      "data-qtip": "사업장",
                    },
                    forceSelection: true,
                    editable: true,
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
              xtype: "checkbox",
              itemId: "ckb_SafeInvoiceFlag",
              margin: "0 10 0 10",
              value: false,
              boxLabel: "부족품만 보기",
            },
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
  items: [
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      flex: 1,
      title: replaceLocale("안전재고 미달품목"),
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA126_VW_grid_01" + window.sessionStorage.getItem("loginFlagUser"),
      // viewConfig: {
      //   emptyText: "<center>데이터가 없습니다.</center>",
      //   stripeRows: false,
      //   enableTextSelection: true,
      //   listeners: {
      //     refresh: function (dataview) {
      //       Ext.each(dataview.panel.columns, function (column) {
      //         column.exportRenderer = true;
      //         if (column.autoSizeColumn == true) {
      //           column.autoSize();
      //         }
      //       });
      //     },
      //   },
      // },
      plugins: [
        {
          ptype: "cellediting", //그리드 편집 가능
          clicksToEdit: 1, //편집시 클릭수
        },
        {
          ptype: "gridexporter",
        },
      ],
      tools: [
        {
          xtype: "fieldcontainer",
          layout: "hbox",
          items: [
            {
              xtype: "button",
              itemId: "btn_Move_WMA103_VW",
              text: replaceLocale("선택건 구매요청으로 이동"),
              ui: "btnCls_other2",
              handler: "onButtonClick",
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
          locked: true,
        },
        {
          xtype: "checkcolumn",
          width: 50,
          dataIndex: "CHECK_FLAG",
          text: "선택",
          locked: true,
        },
        {
          xtype: "actioncolumn",
          text: replaceLocale("예상") + "<br>" + replaceLocale("재고"),
          width: 50,
          locked: true,
          items: [
            {
              iconCls: "x-fas fa-search",
              handler: "onView_PlanStock",
            },
          ],
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "center",
          width: 50,
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          sortable: true,
          menuDisabled: true,
          autoSizeColumn: true,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ITEM_KIND_NAME2",
          width: 60,
          text: "구분",
          sortable: true,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          sortable: true,
          align: "center",
          width: gColdWidth_MaterialCode,
          locked: true,
        },

        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
          sortable: true,
          width: gColdWidth_MaterialName,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
          sortable: true,
          width: gColdWidth_MaterialSpec,
          locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
          locked: true,
          width: gColdWidth_PartNo,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
          locked: true,
          width: gColdWidth_Manufactory,
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          defaultWidth: 70,
          dataIndex: "LEAD_TIME",
          align: "right",
          width: 120,
          text: "구매소요일",
          sortable: true,
          renderer: function (value, meta, record) {
            if (value == "" || value == 0) {
              return "";
            } else {
              return Ext.util.Format.number(value, "0,000");
            }
          },
        },
        {
          xtype: "numbercolumn",
          style: "text-align:center;",
          defaultWidth: 70,
          dataIndex: "SAFE_INVOICE",
          width: 90,
          align: "right",
          text: "안전재고",
          sortable: true,
          format: "0,000",
          decimalPrecision: 0,
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = "font-weight:bold";
            if (value == "" || value == 0) {
              return "";
            } else {
              return value;
            }
          },
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          width: 60,
          defaultWidth: 70,
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "numbercolumn",
          width: 150,
          dataIndex: "NOW_QTY",
          width: 90,
          text: "현재고량",
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:#366fa4;font-weight:bold";
            if (value == "" || value == 0) {
              return "";
            } else if (value > 0) {
              return value;
            } else {
              return value;
            }
          },
          editor: null,
        },
        {
          xtype: "numbercolumn",
          defaultWidth: 70,
          width: 100,
          dataIndex: "PRE_INPUT_QTY",
          text: "입고예정량",
          renderer: function (value, meta, record) {
            if (value == "" || value == 0) {
              return "";
            } else {
              meta.tdStyle = "color:blue;font-weight:bold";
              return value;
            }
          },
          hidden: true,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          defaultWidth: 70,
          width: 100,
          dataIndex: "PRE_OUTPUT_QTY",
          text: "출고예정량",
          renderer: function (value, meta, record) {
            if (value == "" || value == 0) {
              return "";
            } else {
              meta.tdStyle = "color:red;font-weight:bold";
              return value;
            }
          },
          hidden: true,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          defaultWidth: 70,
          width: 90,
          dataIndex: "NEED_QTY",
          renderer: function (value, meta, record) {
            if (value > 0) {
              meta.tdStyle = "color:blue; font-weight:bold";
              return value;
            } else if (value < 0) {
              meta.tdStyle = "color:red; font-weight:bold";
              return value;
            } else if (value == 0) {
              return "";
            }
          },
          text: "과부족량",
          editor: null,
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          width: 50,
          defaultWidth: 70,
          dataIndex: "LEVEL",
          text: "등급",
          hidden: true,
        },
      ],
    },
    {},
  ],
});
