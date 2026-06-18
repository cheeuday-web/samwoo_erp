Ext.define("iPlusERP.view.MA.WMA620.WMA624", {
  extend: "Ext.panel.Panel",
  xtype: "WMA624",
  controller: "WMA624",
  viewModel: "WMA624",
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
      xtype: "container",
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      margin: "0 5",
      items: [
        {
          xtype: "fieldset",
          flex: 1,
          title: replaceLocale("상세검색"),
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
                type: "vbox",
                align: "stretch",
              },
              items: [
                {
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  defaults: {
                    margin: "0 5 5 0",
                  },
                  items: [
                    {
                      xtype: "datefield",
                      name: "INTER_LOCK_APPLY_DATE",
                      itemId: "df_Search_Month",
                      margin: "0 5 0 0",
                      fieldLabel: "기준일자",
                      labelAlign: "right",
                      labelSeparator: " ",
                      labelWidth: 60,
                      format: "Y-m-d",
                      editable: false,
                      allowBlank: false,
                      value: new Date(),
                    },
                    {
                      xtype: "button",
                      text: replaceLocale("선택사항"),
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
                            xtype: "combobox",
                            itemId: "cboPlant",
                            emptyText: "회사명",
                            autoEl: {
                              "data-qtip": "회사명",
                            },
                            bind: {
                              store: "{storeCombo_Plant}",
                            },
                            queryMode: "local",
                            displayField: "CODE_NAME_FULL",
                            valueField: "CODE_ID2",
                            forceSelection: true,
                          },
                          {
                            xtype: "combobox",
                            itemId: "cbo_MaterialFlag",
                            emptyText: "품목계정",
                            autoEl: {
                              "data-qtip": "품목계정",
                            },
                            bind: {
                              store: "{cboStore_MaterialFlag}",
                            },
                            queryMode: "local",
                            displayField: "CODE_NAME",
                            valueField: "CODE_ID",
                            forceSelection: true,
                            value: "",
                          },
                          {
                            xtype: "combobox",
                            itemId: "chk_ZERO_FLAG",
                            emptyText: "재고수량 0 제외여부",
                            autoEl: {
                              "data-qtip": "재고수량 0 제외여부",
                            },
                            bind: {
                              store: "{cboStore_ZeroFlag}",
                            },
                            queryMode: "local",
                            displayField: "CODE_NAME",
                            valueField: "CODE_ID",
                            forceSelection: true,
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
                      // xtype: "combobox",
                      xtype: "tagfield",
                      itemId: "cbo_Warehouse",
                      emptyText: "창고",
                      autoEl: {
                        "data-qtip": "창고",
                      },
                      bind: {
                        store: "{cboStore_Warehouse}",
                      },
                      queryMode: "local",
                      displayField: "WAREHOUSE_NAME",
                      valueField: "WAREHOUSE_CODE",
                      publishes: "value",
                      forceSelection: true,
                      filterPickList: true,
                      editable: true,
                    },
                    {
                      xtype: "tbspacer",
                      flex: 1,
                    },
                    {
                      xtype: "checkboxfield",
                      margin: "0 5 0 5",
                      itemId: "tf_REF_FLAG",
                      boxLabel: "반영재고기준",
                      value: true,
                    },
                    {
                      xtype: "checkboxfield",
                      margin: "0 5 0 5",
                      itemId: "tf_IN_OUT_FLAG",
                      boxLabel: "입출수량기준",
                    },
                    {
                      xtype: "textfield",
                      itemId: "tf_Search",
                      fieldLabel: "품목통합검색",
                      labelAlign: "right",
                      labelSeparator: " ",
                      labelWidth: 90,
                      flex: 2,
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                      emptyText: "품목코드, 품목명, 규격",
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
        },
        {
          xtype: "displayfield",
          itemId: "tf_Info",
          margin: "0 0 0 0",
          flex: 1,
          fieldStyle: "font-weight:bold; font-size:14px; color:#0098f7",
          value:
            "조회 후, 하단의 엑셀버튼으로 다운로드 받으신 후  입출고수량을 선택하신후에는 입출고수량을 조정하시고,<br> 반영수량을 선택시에는 반영수량만 입력하여 업로드 하세요." +
            "<br>" +
            "* " +
            replaceLocale("(필수항목 : 품목코드, 창고코드, 입출고수량 또는 반영수량)") +
            "<br>" +
            "* " +
            replaceLocale("대량의 데이터 처리는 사용량이 적은 시간대를 사용하시기 바랍니다.") +
            "<br>",
        },
      ],
    },
  ],
  items: [
    {
      xtype: "gridpanel",
      title: replaceLocale("재고조정"),
      itemId: "grid_01",
      stateId: "",
      flex: 1,
      plugins: [
        {
          ptype: "gridexporter",
        },
        {
          ptype: "cellediting",
          clicksToEdit: 1,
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
      tools: [
        {
          xtype: "button",
          itemId: "btn_ExcelUpload",
          text: replaceLocale("엑셀 업로드"),
          ui: "btnCls_other2",
          hidden: true,
        },
      ],
      bind: {
        store: "{store_01}",
      },
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("선택"),
          align: "center",
          dataIndex: "SELECT",
        },
        {
          xtype: "actioncolumn",
          text: "추가",
          align: "center",
          items: [
            {
              handler: "onRowCopy",
              iconCls: "far fa-plus-square",
            },
          ],
        },

        {
          dataIndex: "MATERIAL_FLAG_NAME",
          text: replaceLocale("품목<br>계정"),
          width: 50,
        },
        {
          dataIndex: "MATERIAL_CODE",
          text: replaceLocale("품목코드"),
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale("품목명"),
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale("규격"),
        },

        {
          dataIndex: "UNIT",
          text: replaceLocale("단위"),
        },
        {
          dataIndex: "WAREHOUSE_CODE",
          text: replaceLocale("창고코드"),
        },
        {
          dataIndex: "WAREHOUSE_NAME",
          text: replaceLocale("창고"),
        },
        {
          dataIndex: "LOTCATION",
          text: replaceLocale("LOCATION"),
        },
        {
          dataIndex: "SYSTEM_LOT_NO",
          text: replaceLocale("Lot No"),
        },
        {
          xtype: "datecolumn",
          align: "center",
          style: "text-align:center;",
          dataIndex: "EXPIRE_DATE",
          format: "Y-m-d",
          menuDisabled: true,
          sortable: false,
          text: "소비기한",
          width: gColdWidth_Date,
          editor: {
            xtype: "datefield",
            format: "Ymd",
          },
          exportRenderer: function (value) {
            return Ext.util.Format.date(value, "Ymd");
          },
        },
        {
          xtype: "datecolumn",
          align: "center",
          style: "text-align:center;",
          dataIndex: "MANUFACTURE_DATE",
          format: "Y-m-d",
          menuDisabled: true,
          sortable: false,
          text: "제조일자",
          width: gColdWidth_Date,
          editor: {
            xtype: "datefield",
            format: "Ymd",
          },
          exportRenderer: function (value) {
            return Ext.util.Format.date(value, "Ymd");
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "CUR_QTY",
          width: 80,
          text: replaceLocale("기준일자재고"),
          renderer: "onRenderer_GridColumn03",
          editable: false,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_QTY",
          width: 80,
          text: replaceLocale("입고수량"),
          editor: {
            xtype: "numberfield",
            reference: "columns_tf02",
            xtype: "numberfield",
          },
          renderer: "onRenderer_GridColumn01",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "OUTPUT_QTY",
          width: 80,
          text: replaceLocale("출고수량"),
          editor: {
            xtype: "numberfield",

          },
          renderer: "onRenderer_GridColumn01",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "REF_QTY",
          width: 80,
          text: replaceLocale("반영재고"),
          editor: {
            xtype: "numberfield",
          },
          renderer: "onRenderer_GridColumn02",
        },
        // {
        //   dataIndex: "REMARK",
        //   text: "비고",
        //   cls: "editColumnCls",
        //   flex: 1,
        //   editor: {
        //     xtype: "textfield",
        //     editable: true,
        //   },
        // },
      ],
    },
  ],
});
