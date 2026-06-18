Ext.define("iPlusERP.view.MA.common.InfoPlanStock", {
  extend: "Ext.window.Window",
  xtype: "InfoPlanStock",
  title: replaceLocale("예상재고 일정표"),
  controller: "InfoPlanStock",
  viewModel: {
    type: "InfoPlanStock",
  },

  width: "45%",
  height: "70%",

  layout: {
    type: "vbox",
    align: "stretch",
  },
  bodyPadding: 5,
  tbar: [
    {
      xtype: "fieldset", // 또는 panel
      flex: 1,
      title: replaceLocale("품목정보"),
      layout: {
        type: "vbox",
        align: "stretch", // 또는 "left", "center"
      },

      items: [
        {
          xtype: "container", // 또는 panel
          layout: {
            type: "hbox",
            align: "stretch", // 또는 "left", "center"
          },
          margin: "0 0 5 0",
          items: [
            {
              xtype: "textfield",
              itemId: "tf_MaterialCode",
              fieldLabel: replaceLocale("품목코드"),
              margin: "0 5 0 0",
              fieldStyle: "background-color: #f0f0f0;", // 회색 배경
              readOnly: true,
            },
            {
              xtype: "textfield",
              itemId: "tf_MaterialName",
              fieldLabel: replaceLocale("품목명"),
              fieldStyle: "background-color: #f0f0f0;", // 회색 배경
              margin: "0 5 0 0",
              readOnly: true,
            },
            {
              xtype: "textfield",
              itemId: "tf_MaterialSpec",
              fieldLabel: replaceLocale("규격"),
              fieldStyle: "background-color: #f0f0f0;",
              readOnly: true,
            },
          ],
        },
        {
          xtype: "container", // 또는 panel
          layout: {
            type: "hbox",
            align: "stretch", // 또는 "left", "center"
          },
          margin: "0 0 5 0",
          items: [
            {
              xtype: "numberfield",
              itemId: "tf_NowQty1",
              fieldLabel: replaceLocale("CNT재고"),
              margin: "0 5 0 0",
              fieldStyle: "background-color: #f0f0f0;", // 회색 배경
              readOnly: true,
            },
            {
              xtype: "numberfield",
              itemId: "tf_NowQty2",
              fieldLabel: replaceLocale("CAB재고"),
              margin: "0 5 0 0",
              fieldStyle: "background-color: #f0f0f0;", // 회색 배경
              readOnly: true,
            },
            {
              xtype: "numberfield",
              itemId: "tf_NowQty3",
              fieldLabel: replaceLocale("EVC재고"),
              margin: "0 5 0 0",
              fieldStyle: "background-color: #f0f0f0;", // 회색 배경
              readOnly: true,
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
      bind: {
        store: "{store_01}",
      },
      dockedItems: [
        {
          xtype: "toolbar",
          dock: "top",
          items: [
            {
              xtype: "datefield",
              itemId: "df_Search01",
              fieldLabel: "예정량산출 기준일",
              // labelAlign: "right",
              listeners: {
                afterrender: function (field) {
                  var settingDate = Ext.Date.add(new Date(), Ext.Date.MONTH, -1);
                  field.setValue(settingDate);
                },
              },
            },
            {
              xtype: "label",
              padding: "5 7 0 7",
              text: "~",
            },
            {
              xtype: "datefield",
              itemId: "df_Search02",
              listeners: {
                afterrender: function (field) {
                  var settingDate = Ext.Date.add(new Date(), Ext.Date.MONTH, 2);
                  field.setValue(settingDate);
                },
              },
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
        },
        {
          text: replaceLocale("품목코드"),
          dataIndex: "MATERIAL_CODE",
        },
        {
          text: replaceLocale("품목명"),
          dataIndex: "MATERIAL_NAME",
        },
        {
          text: replaceLocale("규격"),
          dataIndex: "MATERIAL_SPEC",
        },
        {
          xtype: "datecolumn",
          text: replaceLocale("날짜"),
          dataIndex: "PLAN_DATE",
        },
        {
          text: "재고",
          columns: [
            {
              xtype: "numbercolumn",
              text: replaceLocale("입고"),
              dataIndex: "NOT_INPUT_QTY",
              renderer: function (value, meta, record) {
                meta.tdStyle = "font-weight:bold;color:red;";
                return value;
              },
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("출고"),
              dataIndex: "NOT_OUTPUT_QTY",
              renderer: function (value, meta, record) {
                meta.tdStyle = "font-weight:bold;color:blue;";
                return value;
              },
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("예상"),
              dataIndex: "STOCK_QTY",
              renderer: function (value, meta, record) {
                meta.tdStyle = "font-weight:bold;";
                return value;
              },
            },
          ],
        },
      ],
    },
  ],
  bbar: {
    ui: "footer",
    items: [
      "->",
      {
        xtype: "button",
        text: replaceLocale("조회"),
        itemId: "btn_Search",
        ui: "btnCls_other2",
      },
      {
        xtype: "button",
        text: replaceLocale("닫기"),
        ui: "btnCls_other2",
        listeners: {
          click: function (btn) {
            btn.up("window").close();
          },
        },
      },
    ],
  },
});
