Ext.define("iPlusERP.view.MA.WMA600.WMA622_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA622_VW",

  controller: "WMA622_CT",
  viewModel: {
    type: "WMA622_ST",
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

  /*상세검색 변경후 */
  tbar: [
    {
      xtype: "fieldcontainer",
      flex: 1,
      layout: {
        type: "vbox",
        align: "stretch",
      },
      items: [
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
              layout: {
                type: "hbox",
                align: "stretch",
              },
              items: [
                {
                  xtype: "fieldcontainer",
                  width: 340,
                  layout: {
                    type: "vbox",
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
                      hidden: true,
                      ui: "btnCls_other3",
                      menu: {
                        plain: true,
                        defaults: {
                          padding: "5 0 0 0",
                        },
                        items: [
                          {
                            xtype: "textfield",
                            itemId: "searchItemCode",
                            emptyText: "품목코드",
                            autoEl: {
                              "data-qtip": "품목코드",
                            },
                            enableKeyEvents: true,
                          },
                          {
                            xtype: "textfield",
                            itemId: "searchItemName",
                            emptyText: "품목명",
                            autoEl: {
                              "data-qtip": "품목명",
                            },
                            enableKeyEvents: true,
                          },
                          {
                            xtype: "textfield",
                            itemId: "searchItemSpec",
                            emptyText: "규격",
                            autoEl: {
                              "data-qtip": "규격",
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
                      ui: "btnCls_other3",
                      hidden: true,
                      ytype: true,
                      menu: {
                        plain: true,
                        defaults: {
                          padding: "5 0 0 0",
                        },
                        items: [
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
                          // width: 70,
                          width: 180,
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
                      xtype: "textfield",
                      itemId: "searchItemSpec_01",
                      fieldLabel: replaceLocale("규격"),
                      width: "98%",
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                    },
                    {
                      xtype: "textfield",
                      itemId: "tf_Search",
                      fieldLabel: replaceLocale("품목통합검색"),
                      width: "98%",
                      checkChangeBuffer: 300,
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
                      height: 150,
                      header: { height: 35 },
                      layout: { type: "vbox", align: "stretch", pack: "start" },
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
                      height: 150,
                      header: { height: 35 },
                      layout: { type: "vbox", align: "stretch", pack: "start" },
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
                      height: 150,
                      header: { height: 35 },
                      layout: { type: "vbox", align: "stretch", pack: "start" },
                      border: true,
                      scrollable: true,
                    },
                    {
                      xtype: "panel",
                      title: "창고",
                      itemId: "panel_02",
                      ui: "panelCls_01",
                      width: 150,
                      height: 120,
                      layout: { type: "vbox", align: "stretch", pack: "start" },
                      border: true,
                      scrollable: true,
                      header: {
                        height: 35,
                        items: [
                          {
                            xtype: "textfield",
                            itemId: "tf_WarehouseSearch",
                            width: 60,
                            height: 22,
                            emptyText: "검색",
                            enableKeyEvents: true,
                            listeners: {
                              keyup: "onWarehouseSearch",
                            },
                          },
                          {
                            xtype: "button",
                            iconCls: 'fas fa-sync',
                            ui: 'btnCls_other3',
                            itemId: "btn_WarehouseReset",
                            tooltip: "선택 초기화",
                            width: 25,
                            height: 22,
                            margin: "0 0 0 2",
                            handler: "onWarehouseReset",
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: "displayfield",
          itemId: "tf_Info",
          margin: "0 0 0 0",
          flex: 1,
          fieldStyle: "font-weight:bold; font-size:14px; color:#0098f7",
          value:
            "☞ " +
            replaceLocale("참고사항") +
            "<br>" +
            replaceLocale("1. 제품, 조립품 : BOM 구성품의 단가 합(후가공 포함)") +
            "<br>" +
            replaceLocale("2. 상품, 원자재 : 기본구매단가") +
            "<br>" +
            replaceLocale("3. 부자재 : 후가공금액 포함 구매단가") +
            "<br>",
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
          title: "창고별 재고현황",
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
              bind: {
                store: "{store_01}",
              },
              columnLines: true,
              stateful: true,
              stateId: "WMA622_VW_grid_01_" + window.sessionStorage.getItem("loginFlagUser"),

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
                    return "backgroundChange-smallsum";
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
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    return "합계";
                  },
                },
                {
                  text: "TYPE",
                  dataIndex: "TYPE_NAME",
                  width: 60,
                  // locked: true,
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
                  // locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_CODE",
                  width: gColdWidth_MaterialCode,
                  text: "품목코드",
                  width: 80,
                  // locked: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_NAME",
                  width: gColdWidth_MaterialName,
                  text: "품목명",
                  width: 120,
                  // locked: true,
                },
                {
                  xtype: "gridcolumn",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "MATERIAL_SPEC",
                  text: "규격",
                  width: 120,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "PART_NO",
                  width: gColdWidth_PartNo,
                  text: "Part No",
                  hidden: false,
                  width: 120,
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "MANUFACTORY",
                  width: gColdWidth_Manufactory,
                  text: "제조사",
                  hidden: false,
                  width: 120,
                },
                {
                  xtype: "gridcolumn",
                  width: gColdWidth_Unit,
                  dataIndex: "MATERIAL_UNIT",
                  text: "단위",
                },
                {
                  xtype: "gridcolumn",
                  width: 120,
                  dataIndex: "WAREHOUSE_NAME",
                  text: "창고",
                },
                {
                  xtype: "gridcolumn",
                  width: 80,
                  dataIndex: "WL_NAME",
                  text: replaceLocale("기본") + "<br>" + replaceLocale("LOCATION"),
                },
                {
                  text: "이월",
                  menuDisabled: true,
                  sortable: false,
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IWOL_QTY",
                      text: "수량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:1px solid #32404E;color:#3867E8";
                        }
                        // return (value / 2).toLocaleString();
                        return value.toLocaleString();
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "UPRICE",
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
                        }
                        // return Ext.util.Format.number((value / 2).toLocaleString, "0,000.0");
                        return value.toLocaleString();
                      },
                    },
                  ],
                },

                {
                  text: "입고",
                  menuDisabled: true,
                  sortable: false,
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IN_QTY",
                      width: 90,
                      text: "수량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                        }
                        return value.toLocaleString();
                      },
                      renderer: function (value, metaData) {
                        if (value > 0) {
                          metaData.style = "font-weight:bold;color:blue";
                        }
                        return value.toLocaleString();
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "UPRICE",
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
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                        }
                        // return Ext.util.Format.number(value, "0,000.0");
                        return value.toLocaleString();
                      },
                    },
                  ],
                },
                {
                  text: "출고",
                  menuDisabled: true,
                  sortable: false,
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "OUT_QTY",
                      width: 90,
                      text: "수량",
                      editor: null,
                      renderer: function (value, metaData) {
                        // metaData.style = "background-color:#ffc8c8; font-weight:bold";
                        if (value > 0) {
                          metaData.style = "font-weight:bold;color:red";
                        }
                        return value.toLocaleString();
                      },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                        }
                        // return (value / 2).toLocaleString();
                        return value.toLocaleString();
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "UPRICE",
                      width: 90,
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
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                          // return Ext.util.Format.number((value / 2).toLocaleString, "0,000.0");
                          return value.toLocaleString();
                        }
                      },
                    },
                  ],
                },
                {
                  text: "재고",
                  menuDisabled: true,
                  sortable: false,
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "CUR_QTY",
                      width: 90,
                      text: "수량",
                      editor: null,
                      renderer: function (value, metaData) {
                        // metaData.style = "background-color:#0047AB; font-weight:bold; color:white";
                        if (value > 0) metaData.style = "font-weight:bold";
                        return value.toLocaleString();
                      },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value / 2 > 0) {
                          metaData.style = "border-bottom:1px solid #3867E8;color:#3867E8";
                          return value.toLocaleString();
                        }
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "UPRICE",
                      width: 90,
                      text: "단가",
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      dataIndex: "CUR_AMOUNT",
                      text: " 금액",
                      width: 150,
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #32404E;color:#3867E8";
                          // return Ext.util.Format.number(value.toLocaleString, "0,000.0");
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
              columnLines: true,
              stateful: true,
              stateId: "WMA622_VW_grid_02_" + window.sessionStorage.getItem("loginFlagUser"),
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
                    return "backgroudChange-smallsum";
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
                  dataIndex: 'INPUT_DATE',
                  text: '입고경과월',
                  width: 85,
                  renderer: function (value, meta, record) {
                    if (record.get('SYSTEM_LOT_NO').charAt(0) == 'X') {
                      meta.style = 'border:1px solid #FFFFFF;color:#FFFFFF;';
                      value = ''
                    }
                    if (record.get('SYSTEM_LOT_NO').charAt(0) != 'X') {
                      if (value < 3) {
                        meta.style = 'border:1px solid black;color:black;';
                        value = '3개월 미만'
                      } else if (value >= 3 && value < 6) {
                        meta.style = 'border:1px solid #4B8A08;color:#4B8A08;';
                        value = '6개월 미만'
                      } else if (value >= 6 && value < 9) {
                        meta.style = 'border:1px solid #DF7401;color:#DF7401;';
                        value = '9개월 미만'
                      } else if (value >= 9 && value < 12) {
                        meta.style = 'border:1px solid #ff0000ff;color:#FF0000;';
                        value = '12개월 미만'
                      } else if (value >= 12 && value < 24) {
                        meta.style = 'border:1px solid #ff0000af;color:#FF0000;';
                        value = '2년 미만'
                      } else if (value >= 24 && value < 36) {
                        meta.style = 'border:1px solid #ff000070;color:#FF0000;';
                        value = '3년 미만'
                      } else if (value >= 36 && record.get('SYSTEM_LOT_NO').charAt(0) != 'X') {
                        meta.style = 'border:1px solid #ff000042;color:#FF0000;';
                        value = '3년 이상'
                      }
                    }
                    // return record.get('SYSTEM_LOT_NO').charAt(0) == 'X' ? '' : value + '개월';
                    return value;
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
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                    }
                    return value.toLocaleString();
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
                  width: 150,
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                    }
                    return Ext.util.Format.number(value, "0,000.0");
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
              columnLines: true,
              stateful: true,
              stateId: "WMA622_VW_grid_03_" + window.sessionStorage.getItem("loginFlagUser"),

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
                    return "backgroudChange-smallsum";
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
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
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
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "MATERIAL_NAME",
                  width: gColdWidth_MaterialName,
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
                  dataIndex: "PART_NO",
                  width: gColdWidth_PartNo,
                  text: "Part No",
                },

                {
                  xtype: "gridcolumn",
                  dataIndex: "MANUFACTORY",
                  width: gColdWidth_Manufactory,
                  text: "제조사",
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
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "CUR_QTY",
                  text: "현재고량",
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                    }
                    return value.toLocaleString();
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
                  width: 150,
                  editor: null,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                    }
                    return Ext.util.Format.number(value, "0,000.0");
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
              stateful: true,
              stateId: "WMA622_VW_grid_04_" + window.sessionStorage.getItem("loginFlagUser"),

              bind: {
                store: "{store_04}",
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
                    return "backgroudChange-smallsum";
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
                  xtype: "gridcolumn",
                  dataIndex: "TYPE_NAME",
                  text: "Type",
                  width: 80,
                  exportStyle: {
                    width: 100,
                  },
                },
                {
                  xtype: "gridcolumn",
                  style: "text-align:center;",
                  width: 150,
                  dataIndex: "WAREHOUSE_NAME",
                  text: "창고",
                  exportStyle: {
                    width: 200,
                  },
                },
                {
                  xtype: "gridcolumn",
                  style: "text-align:center;",
                  width: 150,
                  dataIndex: "WL_NAME",
                  text: "기본LOCATION",
                  exportStyle: {
                    width: 200,
                  },
                },
                {
                  text: "재고량",
                  menuDisabled: true,
                  sortable: false,
                  columns: [
                    {
                      xtype: "numbercolumn",
                      dataIndex: "IWOL_QTY",
                      width: 90,
                      text: "이월수량",
                      exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                      },
                      exportRenderer: true,
                      editor: null,
                    },
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "IN_QTY",
                      text: "당기입고량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                        }
                        return value;
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "OUT_QTY",
                      text: "당기출고량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                        }
                        return value.toLocaleString();
                      },
                    },
                    {
                      xtype: "numbercolumn",
                      width: 90,
                      dataIndex: "CUR_QTY",
                      text: "당기재고량",
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                        }
                        return value.toLocaleString();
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
                      width: 150,
                      editor: null,
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          metaData.style = "border-bottom:2px solid #3867E8;color:#3867E8";
                        }
                        // return Ext.util.Format.number(value, "0,000.0");
                        return value.toLocaleString();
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
