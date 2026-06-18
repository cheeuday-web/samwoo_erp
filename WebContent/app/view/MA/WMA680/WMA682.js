Ext.define("iPlusERP.view.MA.WMA680.WMA682", {
  extend: "Ext.panel.Panel",
  xtype: "WMA682",
  controller: "WMA682Controller",
  viewModel: "WMA682",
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
        margin: "0 0 5 0",
      },
      items: [
        {
          xtype: "fieldcontainer",
          layout: {
            type: "hbox",
            align: "stretch",
          },
          flex: 1,
          fieldLabel: "입출고일",
          items: [
            {
              xtype: "datefield",
              itemId: "dfIoFromDate",
              format: "Y-m-d",
              invalidText: "올바른 날짜 형식이 아닙니다.",
              enableKeyEvents: true,
              value: new Date(),
              listeners: {
                afterrender: function (value) {
                  var settingDate = new Date();
                  settingDate.setDate(settingDate.getDate() - 7);
                  this.setValue(settingDate);
                },
                keydown: function (field_, e_) {
                  if (e_.getKey() != 9) {
                    e_.stopEvent();
                  }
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
              itemId: "dfIoToDate",
              format: "Y-m-d",
              invalidText: "올바른 날짜 형식이 아닙니다.",
              enableKeyEvents: true,
              value: new Date(),
              listeners: {
                keydown: function (field_, e_) {
                  if (e_.getKey() != 9) {
                    e_.stopEvent();
                  }
                },
              },
            },
          ],
        },
        {
          xtype: "tbspacer",
          flex: 0.5,
        },
        {
          xtype: "textfield",
          itemId: "tf_Search",
          flex: 1.5,
          fieldLabel: "품목통합검색",
          labelSeparator: " ",
          labelWidth: 90,
          enableKeyEvents: true,
          emptyText: "투입자재 LOT_NO, 생산 LOT_NO, 투입자재 품목코드",  
        },
      ],
    },
  ],
  items: [
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      flex: 1,
      region: "center",
      bind: {
        store: "{store_01}",
      },
      viewConfig: {
        emptyText: "<center>내역이 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
      },
      plugins: [
/*        {
          ptype: "cellediting",
          clicksToEdit: 1,
        },*/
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
          dataIndex: "SYSTEM_LOT_NO_S",
          text: replaceLocale("투입자재LOT_NO"),
          align: "left",    
          width: 120,
        },
            {
          xtype: "gridcolumn",
          text: "투입품목정보",
          columns: [
           {
              xtype: "gridcolumn",
              sortable: false,
              align: "center",
              dataIndex: "MATERIAL_CODE",
               text: replaceLocale("품목코드"),
              },
             {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "MATERIAL_NAME",
              text: replaceLocale("품목명"),
              width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "MATERIAL_SPEC",
              text: replaceLocale("규격"),
              width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "MATERIAL_UNIT",
              text: replaceLocale("단위"),
              width: 50,
            },
			{
              xtype: "gridcolumn",
              align: "center",
              dataIndex: 'PUR_CUSTOMER_NAME',
              text: "매입처",
            },
			{
                xtype: "datecolumn",
                width: gColdWidth_Date,
                dataIndex: "PUR_INPUT_DATE",
                text: "입고일"
            },
          ],
        },
        {
          xtype: "datecolumn",
          dataIndex: "INPUT_DATE",
          align: "center",
          text: replaceLocale("투입일자"),
          width: 100,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "OUTPUT_QTY",
          align: "right",
          text: replaceLocale("투입수량"),
          width: 80,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_NO",
          width: 140,
          align: "center",
          text: replaceLocale("생산오더번호"),
        },         
        {
          xtype: "gridcolumn",
          text: "생산품목정보",
          columns: [
			{
	          xtype: "gridcolumn",
	          dataIndex: "SYSTEM_LOT_NO",
	          width: 100,
	          align: "center",
	          text: replaceLocale("생산 Lot No"),
	        },
			{
                xtype: "datecolumn",
                width: gColdWidth_Date,
                dataIndex: "PROD_DATE",
				text: replaceLocale("생산일"),
            },
            {
              xtype: "gridcolumn",
              align: "center",
              dataIndex: "PROD_ITEM_CODE",
              text: "품목코드",
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "PROD_ITEM_NAME",
              text: "품목명",
              width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "PROD_ITEM_SPEC", 
              text: replaceLocale("규격"),
               width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "PROD_ITEM_UNIT",
              text: replaceLocale("단위"),
              width: 50,
            },
          ],
        },
		{
          xtype: "gridcolumn",
          text: '최종제품정보',
          columns: [
			{
              xtype: "gridcolumn",
              align: "center",
			  width : 110,
              dataIndex: 'ORDER_NO',
              text: "수주번호",
            },
			{
              xtype: "gridcolumn",
              align: "center",
              dataIndex: 'CUSTOMER_NAME',
              text: "거래처",
            },
			{
                xtype: "datecolumn",
                width: gColdWidth_Date,
                dataIndex: "ORDER_DATE",
                text: "수주일"
            },
			{
                xtype: "datecolumn",
                width: gColdWidth_Date,
                dataIndex: "SHIPPING_DATE",
                text: "출하일"
            },
            {
              xtype: "gridcolumn",
              align: "center",
              dataIndex: "ITEM_CODE",
              text: "품목코드",
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "ITEM_NAME",
              text: "품목명",
              width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "ITEM_SPEC", 
              text: replaceLocale("규격"),
               width: 150,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "ITEM_UNIT",
              text: replaceLocale("단위"),
              width: 50,
            },
          ],
        },
      ],
    },
  ],
});
