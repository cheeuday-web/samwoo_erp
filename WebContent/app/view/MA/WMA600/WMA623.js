Ext.define("iPlusERP.view.MA.WMA600.WMA623", {
  extend: "Ext.panel.Panel",
  xtype: "WMA623",
  controller: "WMA623",
  viewModel: {
    type: "WMA623",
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
      },
      items: [
        {
          xtype: "fieldcontainer",
          layout: {
            type: "hbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "fieldcontainer",
              width: 410,
              layout: "vbox",
              defaults: {
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "combobox",
                  itemId: "cboFactory",
                  fieldLabel: replaceLocale("회사명"),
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
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: "조회기간",
                  iconAlign: "right",
                  ui: "btnCls_other3",
                  ytype: true,
                  hidden: true,
                  menu: {
                    plain: true,
                    items: [
                      { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptyText: "From",
                        padding: "5 0",
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_ToDate",
                        emptyText: "To",
                        width: 130,
                        value: new Date(),
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  text: "선택사항",
                  iconAlign: "right",
                  ui: "btnCls_other3",
                  ytype: true,
                  hidden: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "tagfield",
                        itemId: "cbo_WareHouse",
                        emptyText: replaceLocale("창고"),
                        autoEl: {
                          "data-qtip": replaceLocale("창고"),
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
                        xtype: "tagfield",
                        itemId: "cbo_MaterialFlag",
                        emptyText: replaceLocale("품목계정"),
                        autoEl: {
                          "data-qtip": replaceLocale("품목계정"),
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
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_OptionApply",
                            ui: "btnCls_other2",
                            text: replaceLocale("적용하기"),
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_OptionReset",
                            ui: "btnCls_other3",
                            text: replaceLocale("초기화"),
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  fieldLabel: "조회기간",

                  items: [
                    {
                      xtype: "datefield",
                      itemId: "df_Search_FromDate",
                      width: 130,
                      value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    },
                    {
                      xtype: "label",
                      padding: "5 7 0 7",
                      text: "~",
                    },
                    {
                      xtype: "datefield",
                      itemId: "df_Search_ToDate",
                      width: 130,
                      value: new Date(),
                    },
                  ],
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  margin: "5 0 0 0",
                  fieldLabel: replaceLocale("품목통합검색"),
                  width: 390,
                  enableKeyEvents: true,
                },
                {
                  xtype: "checkbox",
                  itemId: "chk_zeroFlag",
                  boxLabel: '<span style="color: blue;"></span>' + replaceLocale("0재고 표시"),
                  checked: true,
                },
              ],
            },

            {
              xtype: "fieldcontainer",
              // flex: 1,
              width: 650,
              layout: {
                type: "hbox",
                align: "stretch",
              },

              items: [
                {
                  xtype: "panel",
                  title: "사업장",
                  margin: "0 5 0 0",
                  itemId: "panel_04",
                  ui: "panelCls_01",
                  width: 150,
                  height: 120,
                  layout: { type: "vbox", align: "left", pack: "start" },
                  border: true,
                  scrollable: true,
                },
                {
                  xtype: "panel",
                  title: "품목계정",
                  margin: "0 5 0 0",
                  itemId: "panel_01",
                  ui: "panelCls_01",
                  width: 150,
                  height: 120,
                  layout: { type: "vbox", align: "left", pack: "start" },
                  border: true,
                  scrollable: true,
                },
                {
                  xtype: "panel",
                  title: "창고구분",
                  margin: "0 5 0 0",
                  itemId: "panel_03",
                  ui: "panelCls_01",
                  width: 150,
                  height: 120,
                  layout: { type: "vbox", align: "left", pack: "start" },
                  border: true,
                  scrollable: true,
                },
                {
                  xtype: "panel",
                  title: "창고",
                  itemId: "panel_02",
                  ui: "panelCls_01",
                  width: 150,
                  height: 150,
                  layout: { type: "vbox", align: "left", pack: "start" },
                  border: true,
                  scrollable: true,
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
      margin: "0 10 0 10",
      activeTab: 0,
      items: [
        {
          xtype: "panel",
          title: replaceLocale("창고별 재고현황"),
          itemId: "panel_01",

          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "gridpanel",
              flex: 1,
              padding: "10 ",
              itemId: "grid_01",
              columnLines: true,
              selModel: "cellmodel",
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
                  locked: true,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return "합계";
                  },
                },
                {
                  text: "TYPE",
                  dataIndex: "TYPE_NAME",
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "SEARCH_ITEM_NAME",
                  width: 250,
                  text: replaceLocale("품목검색명칭"),
                  hidden: true,
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_FLAG_NAME",
                  text: "품목<br>계정",
                  width: 50,
                  locked: true,
                },
                {
                  dataIndex: "MATERIAL_CODE",
                  width: gColdWidth_MaterialCode,
                  text: replaceLocale("품목코드"),
                  hidden: false,
                  locked: true,
                },
                {
                  dataIndex: "MATERIAL_NAME",
                  width: gColdWidth_MaterialName,
                  text: replaceLocale("품목명"),
                  hidden: false,
                  locked: true,
                },
                {
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "MATERIAL_SPEC",
                  text: replaceLocale("규격"),
                },
                {
                  dataIndex: "PART_NO",
                  width: gColdWidth_PartNo,
                  text: "Part No",
                },

                {
                  dataIndex: "MANUFACTORY",
                  width: gColdWidth_Manufactory,
                  text: replaceLocale("제조사"),
                },
                {
                  width: gColdWidth_Unit,
                  dataIndex: "MATERIAL_UNIT",
                  text: replaceLocale("단위"),
                },
                {
                  width: 150,
                  dataIndex: "WAREHOUSE_NAME",
                  text: replaceLocale("창고"),
                },
                {
                  width: 150,
                  dataIndex: "WL_NAME",
                  text: replaceLocale("기본") + "<br>" + replaceLocale("LOCATION"),
                },
                {
                  text: "이월",
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IWOL_QTY",
                      width: 90,
                      text: replaceLocale("수량"),
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        console.log(value);
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_UPRICE",
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IWOL_AMOUNT",
                      width: 150,
                      text: "금액",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #32404E;color:#3867E8";

                          return Ext.util.Format.number(value / 1, "0,000.0");
                        }
                      },
                    },
                  ],
                },
                {
                  text: "입고",
                  columns: [
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "IN_QTY",
                      text: replaceLocale("수량"),
                      editor: null,
                      renderer: function (value, metaData) {
                        if (value > 0) {
                          metaData.style = "font-weight:bold;color:blue";
                          return value.toLocaleString();
                        } else {
                          return "";
                        }
                      },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return (value / 1).toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_UPRICE",
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IN_AMOUNT",
                      width: 150,
                      text: "금액",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return (value / 1).toLocaleString();
                        }
                      },
                    },
                  ],
                },
                {
                  text: "출고",
                  columns: [
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "OUT_QTY",
                      text: replaceLocale("수량"),
                      editor: null,
                      summaryType: "sum",
                      renderer: function (value, metaData) {
                        // metaData.style = "background-color:#ffc8c8; font-weight:bold";
                        if (value > 0) {
                          metaData.style = "font-weight:bold;color:red";
                          return value.toLocaleString();
                        } else {
                          return "";
                        }
                      },
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return (value / 1).toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_UPRICE",
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "OUT_AMOUNT",
                      width: 150,
                      text: "금액",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return (value / 1).toLocaleString();
                        }
                      },
                    },
                  ],
                },
                {
                  text: "재고",
                  columns: [
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "CUR_QTY",
                      text: replaceLocale("수량"),
                      editor: null,
                      renderer: function (value, metaData) {
                        // metaData.style = "background-color:#0047AB; font-weight:bold; color:white";
                        if (value > 0) metaData.style = "font-weight:bold";
                        return value.toLocaleString();
                      },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return (value / 1).toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_UPRICE",
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "CUR_AMOUNT",
                      width: 150,
                      text: replaceLocale("금액"),
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                          return Ext.util.Format.number(value / 1, "0,000.0");
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: "panel",
          title: "LOT별 재고현황",
          itemId: "panel_02",
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "gridpanel",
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
                    return "RowBackColor5";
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
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return "합계";
                  },
                },
                {
                  text: "TYPE",
                  dataIndex: "TYPE_NAME",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "SEARCH_ITEM_NAME",
                  width: 250,
                  text: "품목검색명칭",
                  hidden: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_FLAG_NAME",
                  text: "품목<br>계정",
                  width: 50,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_CODE",
                  width: gColdWidth_MaterialCode,
                  text: "품목코드",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_NAME",
                  width: gColdWidth_MaterialName,
                  text: "품목명",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "MATERIAL_SPEC",
                  text: "규격",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "PART_NO",
                  width: gColdWidth_PartNo,
                  text: "Part No",
                  hidden: false,
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "MANUFACTORY",
                  width: gColdWidth_Manufactory,
                  text: "제조사",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  align: "center",
                  width: gColdWidth_Unit,
                  dataIndex: "MATERIAL_UNIT",
                  text: "단위",
                },
                {
                  xtype: "gridcolumn",
                  width: 150,
                  dataIndex: "WAREHOUSE_NAME",
                  text: "창고",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "WL_NAME",
                  text: "LOCATION",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "SYSTEM_LOT_NO",
                  align: "center",
                  text: "Lot No",
                  width: 100,
                },
                {
                  xtype: "gridcolumn",
                  align: "center",
                  width: 100,
                  dataIndex: "MANUFACTURE_DATE",
                  text: "제조일자",
                  hidden: true,
                },
                {
                  xtype: "gridcolumn",
                  width: 100,
                  dataIndex: "EXPIRATION_DATE",
                  text: "유통기한",
                  hidden: true,
                },
                {
                  xtype: "numbercolumn",
                  width: 80,
                  dataIndex: "CUR_QTY",
                  text: "재고량",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                      return value.toLocaleString();
                    }
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "STOCK_UPRICE",
                  text: "단가",
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "STOCK_AMT",
                  text: "금액",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                      return value.toLocaleString();
                    }
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: "panel",
          title: "LOCATION 재고현황",
          itemId: "panel_03",
          layout: {
            type: "vbox",
            align: "stretch",
          },
          hidden: false,
          items: [
            {
              xtype: "gridpanel",
              flex: 1,
              padding: "10 ",
              itemId: "grid_03",
              bind: {
                store: "{store_03}",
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
                    return "RowBackColor5";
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
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return "합계";
                  },
                },
                {
                  text: "TYPE",
                  dataIndex: "TYPE_NAME",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "SEARCH_ITEM_NAME",
                  width: 250,
                  text: "품목검색명칭",
                  hidden: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_FLAG_NAME",
                  text: "품목<br>계정",
                  width: 50,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_CODE",
                  width: gColdWidth_MaterialCode,
                  text: "품목코드",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_NAME",
                  width: gColdWidth_MaterialName,
                  text: "품목명",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "MATERIAL_SPEC",
                  text: "규격",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "PART_NO",
                  width: gColdWidth_PartNo,
                  text: "Part No",
                  hidden: false,
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "MANUFACTORY",
                  width: gColdWidth_Manufactory,
                  text: "제조사",
                  hidden: false,
                },
                {
                  xtype: "gridcolumn",
                  width: gColdWidth_Unit,
                  dataIndex: "MATERIAL_UNIT",
                  text: "단위",
                },
                {
                  xtype: "gridcolumn",
                  width: 150,
                  dataIndex: "WAREHOUSE_NAME",
                  text: "창고",
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "WL_NAME",
                  text: "LOCATION",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "LOT_CNT",
                  align: "right",
                  text: "Lot수",
                  width: 80,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "CUR_QTY",
                  text: "현재재고량",
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                      return value.toLocaleString();
                    }
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "STOCK_UPRICE",
                  text: "단가",
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "STOCK_AMT",
                  text: "금액",
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                      return value.toLocaleString();
                    }
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: "panel",
          title: "Type별 재고현황",
          itemId: "panel_04",
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "gridpanel",
              flex: 1,
              padding: "10 ",
              itemId: "grid_04",
              columnLines: true,
              selModel: "cellmodel",
              bind: {
                store: "{store_04}",
              },
              features: [
                {
                  ftype: "summary",
                  dock: "top",
                },
              ],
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
                    return "RowBackColor5";
                  }
                },
                enableTextSelection: true,
              },

              columns: [
                {
                  xtype: "rownumberer",
                  text: "No",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return "합계";
                  },
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "TYPE_NAME",
                  text: "Type",
                  width: 100,
                },
                {
                  xtype: "gridcolumn",
                  width: 150,
                  dataIndex: "WAREHOUSE_NAME",
                  text: "창고",
                },
                {
                  text: "재고량",
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IWOL_QTY",
                      width: 110,
                      text: "이월수량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      align: "end",
                      width: 110,
                      dataIndex: "IN_QTY",
                      text: replaceLocale("당기입고량"),
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      align: "end",
                      width: 110,
                      dataIndex: "OUT_QTY",
                      text: replaceLocale("당기출고량"),
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      width: 110,
                      dataIndex: "CUR_QTY",
                      text: replaceLocale("당기재고량"),
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_UPRICE",
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "STOCK_AMT",
                      text: "금액",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                          // return Ext.util.Format.number(value, "0,000.0");
                          return value.toLocaleString();
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
