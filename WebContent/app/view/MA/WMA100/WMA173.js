Ext.define("iPlusERP.view.MA.WMA100.WMA173", {
  extend: "Ext.form.Panel",
  xtype: "WMA173",
  controller: "WMA173",
  viewModel: {
    type: "WMA173",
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
  items: [
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      flex: 1,
      title: replaceLocale("발주구분등록"),
      bind: {
        store: "{gridStore_OrderGbn}",
      },

      viewConfig: {
        enableTextSelection: true,
        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
        overItemCls: "row-over-color-none",
        plugins: {
          gridviewdragdrop: {
            containerScroll: true,
          },
        },
      },
      plugins: [
        {
          ptype: "cellediting",
          clicksToEdit: 1,
        },
      ],
      tools: [
        {
          xtype: "button",
          text: replaceLocale("행추가"),
          margin: "0 1 0 0",
          handler: "onAddRow",
          ui: "btnCls_other2",
        },
        {
          xtype: "button",
          text: replaceLocale("행삭제"),
          handler: "onDelRow",
          ui: "btnCls_other2",
        },
      ],

      columns: [
        {
          xtype: "rownumberer",
        },
        {
          xtype: "checkcolumn",
          text: "수불<br>여부",
          width: 50,
          dataIndex: "SUBUL_USE_FLAG",
        },
        {
          text: replaceLocale("구분<br>코드"),
          width: 60,
          dataIndex: "GBN_CODE",
          menuDisabled: true,
        },
        {
          text: replaceLocale("구분명"),
          width: 100,
          dataIndex: "GBN_NAME",
          sortable: false,
          menuDisabled: true,
          editor: {
            xtype: "textfield",
            selectOnFocus: true,
          },
        },
        {
          flex: 1,
          text: "전표 구분",
          sortable: false,
          menuDisabled: true,
          hidden: true,
          columns: [
            {
              text: replaceLocale("국내"),
              width: 100,
              dataIndex: "TAC_NAME",
              menuDisabled: true,
              editor: {
                xtype: "textfield",
                itemId: "TAC_NAME",
                selectOnFocus: true,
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
            },
            {
              text: replaceLocale("수입"),
              width: 100,
              dataIndex: "TAC_NAME_EXP",
              menuDisabled: true,
              editor: {
                xtype: "textfield",
                itemId: "TAC_NAME_EXP",
                selectOnFocus: true,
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
            },
          ],
        },
        {
          text: "등록자",
          width: gColdWidth_BaseNm,
          dataIndex: "BASE_NAME",
          menuDisabled: true,
          width: 60,
        },
        {
          text: "등록일",
          width: gColdWidth_Date,
          dataIndex: "OPTIME",
          menuDisabled: true,
          renderer: function (value) {
            return value.substring(0, 4) + "-" + value.substring(4, 6) + "-" + value.substring(6, 8);
          },
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("삭제"),
          dataIndex: "DELETE_FLAG",
          listeners: {
            beforecheckchange: function (column, rowIndex, checked, record) {
              var grid = column.up("grid");
              var store = grid.getStore();
            },
          },
        },
      ],
    },
  ],
});
