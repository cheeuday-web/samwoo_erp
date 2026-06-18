Ext.define("iPlusERP.view.MA.WMA500.WMA528_WIN01", {
  extend: "Ext.window.Window",
  xtype: "WMA528_WIN01",
  title: "가용LOT",
  closeToolText: "닫기",
  width: 1200,
  height: 600,
  modal: true,
  resizable: false,
  maximizable: false,
  monitorResize: true,
  scrollable: true,
  controller: "WMA528_WIN01",
  viewModel: "FrmSY114_Window_ST",
  layout: "fit",
  items: [
    {
      xtype: "grid",
      itemId: "grid_01",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: true,
        enableTextSelection: false,
        plugins: {
          gridviewdragdrop: {
            containerScroll: true,
          },
        },
      },

      tbar: [
        {
          xtype: "displayfield",
          itemId: "dpf_Info_01",
          margin: "0 100 0 0",
          fieldLabel: '<span style="color:blue;font-weight:bold;">' + replaceLocale("요청량:") + "</span>",
          value: "0",
        },
        {
          xtype: "displayfield",
          itemId: "dpf_Info_02",
          fieldLabel: '<span style="color:red;font-weight:bold;">' + replaceLocale("선택량:") + "</span>",
          value: "0",
        },
        "->",
        {
          xtype: "button",
          itemId: "btn_Apply",
          text: "적용",
          iconCls: "x-fa fa-search",
          ui: "btnCls_other2",
        },
        {
          xtype: "button",
          itemId: "btn_Close",
          text: replaceLocale("닫기"),
          ui: "btnCls_other2",
          iconCls: "x-fa fa-window-close",
          listeners: {
            click: function (btn) {
              btn.up("window").close();
            },
          },
        },
      ],
      columns: [
        {
          xtype: "checkcolumn",
          text: "선택",
          dataIndex: "SELECT",
          width: 40,
          // headerCheckbox: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "WAREHOUSE_NAME",
          text: "창고명",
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
          dataIndex: "VIEW_LOT_NO",
          text: "제조Lot",
          width: 110,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "SYSTEM_LOT_NO",
          text: "Lot No",
          width: 110,
        },
        {
          xtype: "numbercolumn",
          align: "end",
          header: "재고량",
          dataIndex: "STOCK_QTY",
          width: 80,
          editor: {
            xtype: "numberfield",
          },
        },
      ],
    },
  ],
});
