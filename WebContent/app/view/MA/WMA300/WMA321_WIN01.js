Ext.define( "iPlusERP.view.MA.WMA300.WMA321_WIN01", {
  extend: "Ext.window.Window",
  xtype: "WMA321_WIN01",
  title: "사급자재 소모처리",
  width: 1400,
  height: 700,
  modal: true,
  resizable: false,
  scrollable: true,
  closeToolText: "닫기",
  // layout: {
  //   type: "vbox",
  //   align: "stretch",
  // },
  layout: "fit",
  controller: "WMA321_WIN01",
  viewModel: {
    type: "WMA321_WIN01",
  },

  // flex: 1,
  // minWidth: 1250,
  // minHeight: 300,
  // activeTab: 0,
  items: [
    {
      xtype: "tabpanel",
      flex: 1,
      activeTab: 0,
      items: [
        {
          xtype: "grid",
          title: "사급자재 등록",
          itemId: "grid_01",
          flex: 1,
          minWidth: 700,
          selModel: "cellmodel",
          columnLines: true,
          bind: {
            store: "{store_01}",
          },
          viewConfig: {
            emptyText: "<center>데이터가 없습니다.</center>",
          },
          plugins: [
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
              text: "No",
            },
            // {
            //   text: "출고요청번호",
            //   dataIndex: "FROM_ORIGINAL_NO",
            // },
            // {
            //   text: "출고처리번호",
            //   dataIndex: "OUTPUT_NO",
            // },
            {
              xtype: "checkcolumn",
              width: 35,
              dataIndex: "SELECT",
              text: "선택",
              headerCheckbox: true,
              menuDisabled: true,
              sortable: false,
            },

            {
              xtype: "gridcolumn",
              width: gColdWidth_MaterialCode,
              dataIndex: "MAT_CODE",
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
              dataIndex: "MANUFACTORY",
              text: "제조사",
              width: gColdWidth_Manufactory,
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PART_NO",
              text: "Part No",
              width: gColdWidth_PartNo,
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "UNIT_NAME",
              text: "단위",
              width: gColdWidth_Unit,
            },
            {
              text: "사급출고",
              columns: [
                {
                  xtype: "numbercolumn",
                  width: 75,
                  dataIndex: "ORDER_QTY",
                  text: replaceLocale( "의뢰량" ),
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  width: 85,
                  dataIndex: "OUTPUT_QTY",
                  text: replaceLocale( "출고량" ),
                  editor: null,
                },
              ],
            },

            {
              xtype: "numbercolumn",
              width: 75,
              dataIndex: "NOW_QTY",
              text: replaceLocale( "현재고량" ),
              editor: null,
            },

            {
              xtype: "numbercolumn",
              width: 75,
              dataIndex: "INPUT_QTY_01",
              text: replaceLocale( "입고대상" ) + "<br>" + replaceLocale( "소모량" ),
              editor: null,
            },
            {
              xtype: "numbercolumn",
              width: 85,
              dataIndex: "INPUT_QTY",
              text: replaceLocale( "소모출고량" ),
              cls: "editColumnCls",
              editor: {
                xtype: "numberfield",
              },
              renderer: function ( value, meta, record ) {
                meta.tdStyle = "color:blue;";
                return value;
              },
            },
            {
              text: "소모 LOT",
              columns: [
                {
                  xtype: "gridcolumn",
                  dataIndex: "OUTPUT_WAREHOUSE_CODE",
                  hidden: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "OUTPUT_WAREHOUSE_NAME",
                  text: "소모창고",
                  width: 100,
                },
                {
                  align: "center",
                  dataIndex: "OUT_WL_CODE",
                  text: "OUT_LOCATION_CODE",
                  hidden: true,
                },
                {
                  align: "left",
                  width: 100,
                  dataIndex: "OUT_WL_NAME",
                  name: "OUT_LOCATION_NAME",
                  text: "LOCATION<br>(소모)",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "LOT_INFO",
                  width: 80,
                  align: "center",
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> LOT No',
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "col_LotInfo",
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        handler: "onOpenWindow",
                      },
                    },
                  },
                  filter: null,
                },
              ],
            },
            {
              xtype: "checkcolumn",
              width: 35,
              dataIndex: "DELETE",
              text: "삭제",
              headerCheckbox: true,
              menuDisabled: true,
              sortable: false,
              hidden: true,
            },
          ],

          bbar: [
            "->", // 오른쪽 정렬 시작
            {
              xtype: "container",
              layout: {
                type: "hbox",
                pack: "end",
                align: "middle",
              },
              margin: "10 0 0 0", // 그리드와 버튼 사이 간격
              items: [
                {
                  xtype: "button",
                  itemId: "btn_search01",
                  text: replaceLocale( "조회" ),
                  margin: "0 5 5 0",
                  ui: "default-small",
                  iconCls: "x-fas fa-search",
                },
                {
                  xtype: "button",
                  itemId: "btn_Save",
                  text: replaceLocale( "저장" ),
                  margin: "0 5 5 0",
                  ui: "default-small",
                  iconCls: "x-fas fa-save",
                },
                // {
                //   xtype: "button",
                //   itemId: "btn_Delete",
                //   text: replaceLocale("삭제"),
                //   margin: "0 5 5 0",
                //   ui: "default-small",
                //   iconCls: "x-fas fa-trash-alt",
                // },
                {
                  xtype: "button",
                  itemId: "btn_Close",
                  text: replaceLocale( "닫기" ),
                  margin: "0 5 5 0",
                  iconCls: "x-fas fa-times",
                  ui: "default-small",
                  listeners: {
                    click: function ( button ) {
                      var win = button.up( "window" );
                      win.close();
                    },
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: "grid",
          title: "사급자재 등록현황",
          itemId: "grid_02",
          flex: 1,
          minWidth: 700,
          selModel: "cellmodel",
          columnLines: true,
          bind: {
            store: "{store_02}",
          },
          viewConfig: {
            emptyText: "<center>데이터가 없습니다.</center>",
            // enableTextSelection: true,
          },
          // plugins: [
          //   {
          //     ptype: "cellediting",
          //     clicksToEdit: 1,
          //   },
          // ],
          columns: [
            {
              xtype: "rownumberer",
              text: "No",
            },
            {
              xtype: "gridcolumn",
              width: gColdWidth_MaterialCode,
              dataIndex: "MAT_CODE",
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
              dataIndex: "MANUFACTORY",
              text: "제조사",
              width: gColdWidth_Manufactory,
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PART_NO",
              text: "Part No",
              width: gColdWidth_PartNo,
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "UNIT_NAME",
              text: "단위",
              width: gColdWidth_Unit,
            },
            {
              xtype: "numbercolumn",
              width: 75,
              dataIndex: "OUTPUT_QTY",
              text: replaceLocale( "소모출고량" ),
              editor: null,
            },
            {
              xtype: "datecolumn",
              dataIndex: "OUTPUT_DATE",
              text: replaceLocale( "소모출고일" ),
              width: 90,
              editor: null,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "WAREHOUSE_NAME",
              text: replaceLocale( "소모출고창고" ),
              width: 100,
            },
            {
              xtype: "checkcolumn",
              width: 35,
              dataIndex: "DELETE",
              text: "삭제",
              headerCheckbox: true,
              menuDisabled: true,
              sortable: false,
            },
          ],
          bbar: [
            "->", // 오른쪽 정렬 시작
            {
              xtype: "container",
              layout: {
                type: "hbox",
              },
              margin: "0 0 0 0", // 그리드와 버튼 사이 간격
              items: [
                {
                  xtype: "button",
                  itemId: "btn_search02",
                  text: replaceLocale( "조회" ),
                  margin: "0 5 5 0",
                  ui: "default-small",
                  iconCls: "x-fas fa-search",
                },

                {
                  xtype: "button",
                  itemId: "btn_Delete",
                  text: replaceLocale( "삭제" ),
                  margin: "0 5 5 0",
                  ui: "default-small",
                  iconCls: "x-fas fa-trash-alt",
                },
                {
                  xtype: "button",
                  itemId: "btn_Close",
                  text: replaceLocale( "닫기" ),
                  margin: "0 5 5 0",
                  iconCls: "x-fas fa-times",
                  ui: "default-small",
                  listeners: {
                    click: function ( button ) {
                      var win = button.up( "window" );
                      win.close();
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
} );
