Ext.define("iPlusERP.view.CO.WCO100.WCO104_WIN01", {
  extend: "Ext.window.Window",
  xtype: "WCO104_WIN01",
  title: "창고선택",
  width: 1200,
  height: 700,
  modal: true,
  resizable: false,
  scrollable: true,
  closeToolText: "닫기",
  layout: {
    type: "hbox",
    align: "stretch",
  },
  requires: ["iPlusERP.controller.CO.WCO100.WCO104_WIN01_CT", "iPlusERP.store.CO.WCO100.WCO104_WIN01_ST"],
  controller: "WCO104_WIN01_CT",
  viewModel: {
    type: "WCO104_WIN01_ST",
  },
  items: [
    {
      xtype: "grid",
      title: "창고목록",
      itemId: "grid_01",
      flex: 1,
      minWidth: 700,
      bind: {
        store: "{store_01}",
      },
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: true,
        enableTextSelection: false,
        getRowClass: function (record) {
          // return record.get("USE_YN") == "0" ? "" : "textChangeColor_red";
          let type = record.get("TYPE_FLAG");
          return "row-color-" + type; // row-color-1, row-color-2 ...
        },
      },
      listeners: {
        itemdblclick: "onitemdblclick",
      },

      tools: [
        {
          xtype: "fieldcontainer",
          layout: "hbox",
          margin: "0 0 1 0",
          items: [
            {
              xtype: "textfield",
              itemId: "tf_Search",
              fieldLabel: "창고명검색",
              labelAlign: "right",
              labelSeparator: "",
              labelWidth: 80,
              width: 300,
              enableKeyEvents: true,
              triggers: {
                clear: {
                  cls: "x-form-clear-trigger",
                  handler: "onClearTriggerClick",
                  hidden: true,
                },
              },
              listeners: {
                change: "onChange",
                render: function (field) {
                  this.searchField = field;
                },
              },
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          menuDisabled: true,
          sortable: false,
        },
        {
          text: "창고구분",
          dataIndex: "TYPE_FLAG_NAME",
          align: "left",
          width: 100,
          renderer: function (value, metaData, record, rowIndex, colIndex, store) {
            var prevRecord = store.getAt(rowIndex - 1);
            // 이전 행과 TYPE_FLAG 값이 같으면 빈 문자열 반환
            if (prevRecord && prevRecord.get("TYPE_FLAG_NAME") === value) {
              return "";
            } else {
              return value;
            }
          },
        },
        {
          text: replaceLocale("사업장"),
          dataIndex: "PLANT_NAME",
          width: 60,
        },
        {
          text: "창고코드",
          width: 70,
          style: "text-align:center;",
          align: "center",
          menuDisabled: true,
          dataIndex: "WAREHOUSE_CODE",
          renderer: function (value, meta, record) {
            meta.tdCls = "fontImpotantCls";
            return value;
          },
        },
        {
          text: "창고명",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "WAREHOUSE_NAME",
          renderer: "onRenderer",
        },

        {
          xtype: "checkcolumn",
          text: "삭제<br>불가",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          disabled: true,
          dataIndex: "DONT_DELETE_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "불용<br>창고",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "NOT_USE_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "현재고<br>표시포함",
          width: 70,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "NOW_QTY_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "수불<br>처리",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "SUBUL_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "안전재고<br>미달시팝업",
          width: 90,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "SAFE_INVOICE_CALL_FLAG",
          renderer: function (value, meta, record) {
            if (record.get("TYPE_FLAG") == "3") {
              var cssPrefix = Ext.baseCSSPrefix,
                cls = cssPrefix + "grid-checkcolumn";
              if (value) {
                cls += " " + cssPrefix + "grid-checkcolumn-checked";
              }
              return '<div class="' + cls + '"></div>';
            }
          },
        },
        {
          xtype: "checkcolumn",
          text: "재고현황<br>디폴트선택",
          width: 90,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "DEFAULT_CHK",
        },
        {
          text: "*사업장",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "PLANT_CODE",
          editor: {
            xtype: "combo",
            queryMode: "local",
            displayField: "CODE_NAME_FULL",
            valueField: "CODE_ID2",
            forceSelection: true,
            editable: false,
            bind: {
              store: "{storeCombo_02}",
            },
          },
          renderer: "onRenderer_02",
        },
        {
          text: "*담당자",
          width: 80,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "CHARGER_NAME",
        },
        {
          text: "담당부서",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "CHARGER_DEPT_NAME",
        },
        {
          text: "전화번호",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "TELEPHONE_NO",
        },
        {
          text: "팩스번호",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "FACSIMILIE_NO",
        },
        {
          text: "주소",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "ADDRESS",
        },
        {
          text: "비고",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "ETC",
        },
      ],
    },
    {
      itemId: "panel_BtnAll",
      width: 50,
      layout: { type: "vbox", align: "center", pack: "center" },
      style: "border:1px solid #eee",
      items: [
        {
          xtype: "button",
          itemId: "btn_Right",
          iconCls: "fa fa-angle-right",
        },
        {
          xtype: "button",
          itemId: "btn_DoubleRight",
          margin: "5 0 20 0",
          iconCls: "fa fa-angle-double-right",
        },
        {
          xtype: "button",
          itemId: "btn_Left",
          margin: "5 0 0 0",
          iconCls: "fa fa-angle-left",
        },
        {
          xtype: "button",
          itemId: "btn_DoubleLeft",
          margin: "5 0 0 0",
          iconCls: "fa fa-angle-double-left",
        },
      ],
    },
    {
      xtype: "grid",
      title: "선택한 창고목록",
      itemId: "grid_02",
      flex: 1,
      bind: {
        store: "{store_02}",
      },
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: true,
        enableTextSelection: false,
      },
      listeners: {
        itemdblclick: "onitemdblclick",
      },
      tools: [
        {
          xtype: "button",
          itemId: "btn_Apply",
          text: "적용",
          ui: "default-small",
        },
      ],
      columns: [
        {
          xtype: "checkcolumn",
          text: "선택",
          align: "center",
          sortable: false,
          menuDisabled: true,
          width: 50,
          dataIndex: "DELETE",
        },
        {
          text: "창고코드",
          width: 70,
          style: "text-align:center;",
          align: "center",
          menuDisabled: true,
          dataIndex: "WAREHOUSE_CODE",
        },
        {
          text: "창고명",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "WAREHOUSE_NAME",
        },
        {
          text: "창고구분",
          dataIndex: "TYPE_FLAG",
          style: "text-align:center;",
          align: "left",
          width: 100,
          sortable: false,
          menuDisabled: true,
          editor: {
            xtype: "combo",
            queryMode: "local",
            displayField: "CODE_NAME",
            valueField: "CODE_ID",
            editable: false,
            allowBlank: false,
            bind: {
              store: "{storeCombo_01}",
            },
          },
          renderer: "onRenderer_01",
        },
        {
          xtype: "checkcolumn",
          text: "삭제<br>불가",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          disabled: true,
          dataIndex: "DONT_DELETE_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "불용<br>창고",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "NOT_USE_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "현재고<br>표시포함",
          width: 70,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "NOW_QTY_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "수불<br>처리",
          width: 50,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "SUBUL_FLAG",
        },
        {
          xtype: "checkcolumn",
          text: "안전재고<br>미달시팝업",
          width: 90,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "SAFE_INVOICE_CALL_FLAG",
          renderer: function (value, meta, record) {
            if (record.get("TYPE_FLAG") == "3") {
              var cssPrefix = Ext.baseCSSPrefix,
                cls = cssPrefix + "grid-checkcolumn";
              if (value) {
                cls += " " + cssPrefix + "grid-checkcolumn-checked";
              }
              return '<div class="' + cls + '"></div>';
            }
          },
        },
        {
          xtype: "checkcolumn",
          text: "재고현황<br>디폴트선택",
          width: 90,
          style: "text-align:center;",
          sortable: false,
          stopSelection: true,
          menuDisabled: true,
          dataIndex: "DEFAULT_CHK",
        },
        {
          text: "*사업장",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "PLANT_CODE",
          editor: {
            xtype: "combo",
            queryMode: "local",
            displayField: "CODE_NAME_FULL",
            valueField: "CODE_ID2",
            forceSelection: true,
            editable: false,
            bind: {
              store: "{storeCombo_02}",
            },
          },
          renderer: "onRenderer_02",
        },
        {
          text: "*담당자",
          width: 80,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "CHARGER_NAME",
        },
        {
          text: "담당부서",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "CHARGER_DEPT_NAME",
        },
        {
          text: "전화번호",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "TELEPHONE_NO",
        },
        {
          text: "팩스번호",
          width: 100,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "FACSIMILIE_NO",
        },
        {
          text: "주소",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "ADDRESS",
        },
        {
          text: "비고",
          width: 200,
          style: "text-align:center;",
          align: "left",
          menuDisabled: true,
          dataIndex: "ETC",
        },
      ],
    },
  ],
});
