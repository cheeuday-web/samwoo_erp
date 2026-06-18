Ext.define("iPlusERP.view.MA.WMA360.WMA364", {
  extend: "Ext.panel.Panel",
  xtype: "WMA364",
  controller: "WMA364Controller",
  viewModel: {
    type: "WMA364",
  },
  dockedItems: [
    {
      xtype: "commonToolbar2",
    },
  ],
  layout: {
    type: "vbox",
    align: "stretch",
  },
  tbar: [
    {
      xtype: "fieldset",
      title: replaceLocale("상세검색"),
      flex: 1,
      collapsible: true,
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
      items: [
        {
          xtype: "fieldcontainer",
          items: [
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                flex: 1,
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "combobox",
                  itemId: "cboFactory",
                  fieldLabel: "회사명",
                  queryMode: "local",
                  displayField: "CODE_NAME",
                  valueField: "CODE_ID",
                  bind: {
                    store: "{cboStore_Factory}",
                  },
                  editable: false,
                  hidden: true,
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
                        itemId: "searchCustName",
                        emptyText: "거래처통합검색",
                        autoEl: {
                          "data-qtip": "거래처통합검색",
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
                            text: "검색",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_SearchReset",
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
                        // xtype: "combobox",
                        xtype: "tagfield",
                        itemId: "cbo_Plant",
                        emptyText: "사업장",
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
                        filterPickList: true,
                        editable: true,
                      },

                      {
                        xtype: "tagfield",
                        itemId: "cbo_WareHouse",
                        emptyText: "창고",
                        autoEl: {
                          "data-qtip": "창고",
                        },
                        queryMode: "local",
                        displayField: "WAREHOUSE_NAME",
                        valueField: "WAREHOUSE_CODE",
                        bind: {
                          store: "{panelStore_WareHouse}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cbo_OrderGbn",
                        emptyText: "발주구분",
                        autoEl: {
                          "data-qtip": "발주구분",
                        },
                        queryMode: "local",
                        displayField: "GBN_NAME",
                        valueField: "GBN_CODE",
                        bind: {
                          store: "{cboStore_OrderGBN}",
                        },
                      },

                      {
                        xtype: "tagfield",
                        itemId: "cbo_MaterialFlag",
                        emptyText: "품목계정",
                        autoEl: {
                          "data-qtip": "품목계정",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{panelStore_MaterialFlag}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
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
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  fieldLabel: "조회월",
                  items: [
                    {
                      xtype: "button",
                      itemId: "btn_ArrowLeft",
                      iconCls: "x-fa fa-angle-left",
                    },
                    {
                      xtype: "datefield",
                      itemId: "df_Search_Month",
                      fieldStyle: "text-align:center;",
                      format: "Y/m",
                      width: 70,
                      value: new Date(),
                      editable: false,
                      readOnly: true,
                    },
                    {
                      xtype: "button",
                      itemId: "btn_ArrowRight",
                      iconCls: "x-fa fa-angle-right",
                    },
                  ],
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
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
      xtype: "tabpanel",
      flex: 1,
      scrollable: true,
      deferredRender: false,
      activeTab: 0,
      items: [
        {
          xtype: "gridpanel",
          title: "상세",
          flex: 1,
          padding: "10 ",
          itemId: "grid_01",
          bind: {
            store: "{store_01}",
          },
          plugins: [
            {
              ptype: "gridexporter",
            },
          ],
          viewConfig: {
            emptyText: "<center>데이터가 없습니다.</center>",
            stripeRows: false,
            getRowClass: function (record) {
              if (record.get("GUBUN") == "2") {
                return "backgroudChange-eee";
              }
            },
            enableTextSelection: true,
          },
          features: [
            {
              ftype: "summary",
              dock: "top",
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
              text: "No",
              width: 40,
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                return "합계";
              },
            },
            {
              dataIndex: "INPUT_NO",
              text: "입고번호",
              width: 120,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "ORDER_NO",
              text: "발주번호",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PURCHASE_REQ_NO",
              text: "구매요청번호",
            },
            {
              dataIndex: "INPUT_NO",
              text: "입고번호",
            },
            {
              xtype: "datecolumn",
              dataIndex: "INPUT_DATE",
              text: "입고일",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "CUSTOMER_NAME",
              text: "매입처",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "ORDER_GBN_NAME",
              text: "발주<br>구분",
              width: 60,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_FLAG_NAME",
              text: "품목<br>계정",
              width: 50,
              sortable: false,
              exportStyle: {
                width: 140,
              },
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "ITEM_KIND_NAME2",
              text: "구분",
              width: 50,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_CODE",
              text: "품목코드",
              align: "center",
              width: gColdWidth_MaterialCode,
              sortable: false,
              exportStyle: {
                alignment: { horizontal: "center" },
                width: 140,
              },
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_NAME",
              text: "품목명",
              width: gColdWidth_MaterialName,
              sortable: false,
              exportStyle: {
                width: 400,
              },
            },

            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_SPEC",
              text: "규격",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PART_NO",
              text: "Part No",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MANUFACTORY",
              text: "제조사",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "UNIT_NAME",
              text: "단위",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_QTY",
              text: "입고량",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_UPRICE",
              text: "입고단가",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_AMOUNT",
              text: "입고금액",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
              },
            },
            {
              xtype: "gridcolumn",
              dataIndex: "WAREHOUSE_NAME",
              text: "창고",
              width: 90,
            },
            {
              dataIndex: "WL_NAME",
              text: "LOCATION",
              width: 80,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "USE_NAME",
              text: "사용</br>용도",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "REQ_EMP_NAME",
              text: "요청자",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "REQ_DEPT_NAME",
              text: "요청부서",
            },
            {
              text: "비고",
              columns: [
                {
                  xtype: "gridcolumn",
                  dataIndex: "BIGO_TMA104",
                  text: "구매요청",
                  width: 250,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "BIGO_TMA103A",
                  text: "구매확정",
                  width: 250,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "BIGO_TMA108",
                  text: "발주",
                  width: 250,
                },
              ],
            },
          ],
        },
        {
          xtype: "gridpanel",
          title: "집계",
          flex: 1,
          padding: "10 ",
          itemId: "grid_02",
          bind: {
            store: "{store_02}",
          },
          plugins: [
            {
              ptype: "gridexporter",
            },
          ],
          viewConfig: {
            emptyText: "<center>데이터가 없습니다.</center>",
            stripeRows: false,
            getRowClass: function (record) {
              if (record.get("GUBUN") == "2") {
                return "backgroudChange-eee";
              }
            },
            enableTextSelection: true,
          },
          features: [
            {
              ftype: "summary",
              dock: "top",
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
              summaryType: "sum",
              summaryRenderer: function (value, summaryData, dataIndex) {
                return "합계";
              },
            },
            {
              dataIndex: "CUSTOMER_NAME",
              text: "거래처",
              renderer: function (value, meta, record, rowIndex, colIndex, store) {
                var first = !rowIndex || value !== store.getAt(rowIndex - 1).get("CUSTOMER_NAME"),
                  last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get("CUSTOMER_NAME");
                meta.css += "row-span" + (first ? " row-span-first" : "") + (last ? " row-span-last" : "");
                if (first) {
                  var i = rowIndex + 1;
                  while (i < store.getCount() && value === store.getAt(i).get("CUSTOMER_NAME")) {
                    i++;
                  }
                  var rowHeight = 20,
                    padding = 6,
                    height = rowHeight * (i - rowIndex) - padding + "px";
                  meta.attr = 'style="height:' + height + ";line-height:" + height + ';"';
                }
                return first ? value : "";
              },
            },
            {
              text: "매입현황",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "INPUT_AMT",
                  text: "공급가액",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "INPUT_VAT_AMT",
                  text: "부가세액",
                  width: gColdWidth_Qty,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "INPUT_TOTAL_AMT",
                  text: "합계액",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
