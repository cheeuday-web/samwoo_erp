Ext.define("iPlusERP.view.MA.WMA600.WMA601_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA601_VW",

  controller: "WMA601_CT",
  viewModel: {
    type: "WMA601_ST",
  },
  layout: "fit",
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
                  xtype: "datefield",
                  itemId: "dfIoFromDate",
                  labelAlign: "right",
                  flex: 1,
                  margin: "0",
                  maxWidth: 250,
                  fieldLabel: "입출고일",
                  labelSeparator: " ",
                  labelWidth: 90,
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
                  labelAlign: "right",
                  margin: 0,
                  labelSeparator: " ",
                  labelWidth: 90,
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
                {
                  xtype: "combobox",
                  margin: "0 25 1 0",
                  itemId: "cbo_IoFlag",
                  fieldLabel: "입출구분",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
                  queryMode: "local",
                  displayField: "CODE_NAME",
                  valueField: "CODE_ID",
                  bind: {
                    store: "{storeCombo_01}",
                  },
                  editable: false,
                  triggers: {
                    clear: {
                      cls: "x-form-clear-trigger",
                      hideOnReadOnly: false,
                      handler: "onClearTriggerClick",
                    },
                  },
                },
                {
                  xtype: "combobox",
                  margin: "0 25 1 0",
                  itemId: "cbo_AccFlag",
                  fieldLabel: "계정대체구분",
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
                  queryMode: "local",
                  displayField: "CODE_NAME_FULL",
                  valueField: "CODE_ID2",
                  bind: {
                    store: "{storeCombo_02}",
                  },
                  editable: false,
                  triggers: {
                    clear: {
                      cls: "x-form-search-trigger",
                      hidden: false,
                      handler: "onClearTriggerClick",
                    },
                  },
                },
              ],
            },
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                flex: 1,
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "textfield",
                  labelAlign: "right",
                  itemId: "tf_Search",
                  margin: "0 25 1 0",
                  maxWidth: 420,
                  flex: 1,
                  fieldLabel: "픔목통합검색",
                  labelSeparator: " ",
                  labelWidth: 90,
                },
                {
                  xtype: "textfield",
                  labelAlign: "right",
                  itemId: "tf_ClosingDate",
                  margin: "0 25 1 0",
                  maxWidth: 100,
                  flex: 1,
                  fieldLabel: "",
                  labelSeparator: " ",
                  labelWidth: 90,
                  hidden: true,
                },
                {
                  xtype: "displayfield",
                  itemId: "tf_Info",
                  fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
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
      xtype: "gridpanel",
      itemId: "grid_01",
      flex: 1,
      title: replaceLocale("기타입출등록"),
      region: "center",
      bind: {
        store: "{store_01}",
      },
      viewConfig: {
        emptyText: "<center>내역이 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
        // getRowClass: function (record) {
        //   return "boldText";
        // },
      },
      plugins: [
        {
          ptype: "cellediting",
          clicksToEdit: 1,
        },
        {
          ptype: "gridexporter",
        },
      ],
      tools: [
        {
          xtype: "button",
          itemId: "btn_AddMaterial",
          margin: "0 3 5 0",
          ui: "btnCls_other2",
          iconCls: "x-fa fa-plus",
          text: "품목추가",
        },
        {
          xtype: "fieldcontainer",
          fieldLabel: "",
          labelSeparator: " ",
          hidden: true,
          items: [
            {
              xtype: "button",
              itemId: "btn_LabelPrint",
              margin: "0 0 5 0",
              text: "라벨출력",
              ui: "btnCls_other2",
              hidden: false,
            },
            {
              xtype: "component",
              hidden: true,
              html:
                '<form id="printForm_WMA601">' +
                '<input name="FACTORY_CODE">' +
                '<input name="SYSTEM_LOT_NO">' +
                '<input name="OPMAN_CODE">' +
                "</form>",
            },
          ],
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          // locked: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "center",
          dataIndex: "CHECK_FLAG",
          text: "선택",
          // locked: true,
          hidden: true,
        },
        {
          xtype: "datecolumn",
          align: "center",
          dataIndex: "IO_DATE",
          text: "입출고일",
          editor: {
            xtype: "datefield",
            format: "Ymd",
            selectOnFocus: true,
            enableKeyEvents: true,
          },

          // locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "IO_NO",
          text: replaceLocale("입출고") + "<br>" + replaceLocale("번호"),
          width: 105,
          // locked: true,
        },
        {
          xtype: "gridcolumn",
          align: "center",
          dataIndex: "IO_FLAG",
          text: replaceLocale("입출") + "<br>" + replaceLocale("구분"),
          width: 60,
          editor: {
            xtype: "combo",
            displayField: "CODE_NAME",
            valueField: "CODE_ID",
            bind: {
              store: "{storeCombo_01}",
            },
            enableKeyEvents: true,
            allowBlank: false,
            forceSelection: true,
            queryMode: "local",
          },
          renderer: "onRenderer_IoFlag",
          // locked: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ACC_FLAG_NAME",
          text: replaceLocale("계정대체구분"),
          editor: {
            xtype: "textfield",
            reference: "columns_tf02",
            editable: false,
            triggers: {
              search: {
                cls: "x-form-search-trigger",
                handler: "onOpenWindow",
              },
            },
          },
          // locked: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "left",
          dataIndex: "UP_LEVEL_CODE",
          text: "UP_LEVEL_CODE",
          hidden: true,
          // locked: true,
        },
        {
          xtype: "gridcolumn",
          text: "품목정보",
          hidden: true,
          columns: [
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "S_MATERIAL_CODE",
              text: "품목코드",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "S_MATERIAL_NAME",
              text: "품목명",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "S_MATERIAL_SPEC",
              text: replaceLocale("품목규격"),
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "S_PART_NO",
              text: "Part No",
            },
          ],
        },
        {
          xtype: "gridcolumn",
          flex: 1,
          style: "text-align:center;",
          text: "출고",
          sortable: false,
          columns: [
            {
              xtype: "gridcolumn",
              dataIndex: "SYSTEM_LOT_NO",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + "Lot No",
              editor: {
                xtype: "textfield",
                reference: "columns_tf02",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
              renderer: "onRenderer_GridColumn01",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "MATERIAL_CODE",
              text: "품목코드",
              renderer: "onRenderer_GridColumn01",
              hidden: false,
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "MATERIAL_NAME",
              text: "품목명",
              editor: {
                xtype: "textfield",
                reference: "columns_tf01_INPUT",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
              renderer: "onRenderer_GridColumn01",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "MATERIAL_SPEC",
              text: "품목규격",
              renderer: "onRenderer_GridColumn01",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "PART_NO",
              text: "Part No",
              renderer: "onRenderer_GridColumn01",
            },

            {
              style: "text-align:center;",
              sortable: false,
              align: "center",
              dataIndex: "OUT_WAREHOUSE_CODE",
              text: "OUT_WAREHOUSE_CODE",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
              renderer: "onRenderer_GridColumn01",
            },
            {
              xtype: "gridcolumn",
              align: "center",
              dataIndex: "OUT_WAREHOUSE_NAME",
              text: replaceLocale("출고창고"),
              menuDisabled: "false",
              sortable: false,
              renderer: "onRenderer_GridColumn01",
            },
            {
              style: "text-align:center;",
              sortable: false,
              align: "left",
              dataIndex: "OUT_LOCATION_CODE",
              text: "OUT_LOCATION_CODE",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
              renderer: "onRenderer_GridColumn01",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              align: "center",
              style: "text-align:center;",
              dataIndex: "OUT_LOCATION_NAME",
              text: "출고위치",
              renderer: "onRenderer_GridColumn01",
            },
          ],
        },

        {
          xtype: "gridcolumn",
          flex: 1,
          style: "text-align:center;",
          text: "입고",
          columns: [
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "ALTER_SYSTEM_LOT_NO",
              text: "Lot No.",
              renderer: "onRenderer_GridColumn02",
              editor: {
                xtype: "textfield",
                reference: "columns_tf02",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "ALTER_MATERIAL_CODE",
              text: "품목코드",
              hidden: false,
              renderer: "onRenderer_GridColumn02",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "ALTER_MATERIAL_NAME",
              text: "품목명",
              editor: {
                xtype: "textfield",
                reference: "columns_tf01_OUTPUT",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
              renderer: "onRenderer_GridColumn02",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "ALTER_MATERIAL_SPEC",
              text: "규격",
              renderer: "onRenderer_GridColumn02",
            },

            {
              xtype: "gridcolumn",
              sortable: false,
              style: "text-align:center;",
              align: "left",
              dataIndex: "ALTER_PART_NO",
              text: "Part No",
              renderer: "onRenderer_GridColumn02",
            },

            {
              style: "text-align:center;",
              sortable: false,
              align: "left",
              dataIndex: "IN_WAREHOUSE_CODE",
              text: "IN_WAREHOUSE_CODE",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
              renderer: "onRenderer_GridColumn02",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              align: "center",
              dataIndex: "IN_WAREHOUSE_NAME",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>입고창고',
              menuDisabled: "false",
              sortable: false,
              editor: {
                xtype: "textfield",
                itemId: "col_InWarehouseName",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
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
              renderer: "onRenderer_GridColumn02",
            },
            {
              style: "text-align:center;",
              sortable: false,
              align: "left",
              dataIndex: "IN_LOCATION_CODE",
              text: "IN_LOCATION_CODE",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
              renderer: "onRenderer_GridColumn02",
            },
            {
              xtype: "gridcolumn",
              sortable: false,
              align: "center",
              style: "text-align:center;",
              dataIndex: "IN_LOCATION_NAME",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>입고위치',
              editor: {
                xtype: "textfield",
                itemId: "col_InLocationName",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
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
              renderer: "onRenderer_GridColumn02",
            },
          ],
        },
        {
          xtype: "numbercolumn",
          dataIndex: "IO_QTY",
          text: "입출수량",
          editor: {
            xtype: "numberfield",
            hideTrigger: true,
            fieldStyle: "text-align:right;",
            selectOnFocus: true,
          },
          renderer: function (value, meta, rec) {
            //						meta.tdCls = 'dbCell';
            return Ext.util.Format.number(value, "0,000.0");
          },
        },
        {
          xtype: "datecolumn",
          sortable: false,
          format: "Y-m-d",
          style: "text-align:center;",
          align: "center",
          dataIndex: "EXPIRE_DATE",
          text: "유통기한",

          editor: {
            xtype: "datefield",
            format: "Ymd",
            selectOnFocus: true,
            enableKeyEvents: true,
          },
          hidden: true,
        },
        {
          xtype: "datecolumn",
          sortable: false,
          style: "text-align:center;",
          align: "center",
          dataIndex: "MANUFACTURE_DATE",
          format: "Y-m-d",
          menuDisabled: true,
          sortable: false,
          text: "제조일자",
          editor: {
            xtype: "datefield",
            format: "Ymd",
            selectOnFocus: true,
            allowBlank: false,
          },
          hidden: true,
        },

        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "center",
          dataIndex: "OPTIME",
          text: "입력일",
          renderer: function (value) {
            if (value.replace(/\s/g, "") != "") {
              value = value.substring(0, 4) + "-" + value.substring(4, 6) + "-" + value.substring(6, 8);
            }
            return value;
          },
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          align: "center",
          dataIndex: "OPMAN_CODE",
          text: "입력자",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          dataIndex: "IRU",
          text: "삭제유무",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "left",
          dataIndex: "REMARK",
          text: "비고",
          editor: {
            xtype: "textfield",
            selectOnFocus: true,
          },
          renderer: function (value, meta, rec) {
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          dataIndex: "TMA922_SYSTEM_LOT_NO",
          text: "TMA922_SYSTEM_LOT_NO",
          hidden: true,
        },
        {
          xtype: "checkcolumn",
          sortable: false,
          style: "text-align:center;",
          dataIndex: "LABEL_FLAG",
          text: "라벨",
          align: "center",
          headerCheckbox: true,
          menuDisabled: "false",
          sortable: false,
          renderer: function (value, meta, record) {
            if (record.get("TMA922_SYSTEM_LOT_NO")) {
              var cssPrefix = Ext.baseCSSPrefix,
                cls = cssPrefix + "grid-checkcolumn";
              if (value) {
                cls += " " + cssPrefix + "grid-checkcolumn-checked";
              }
              return '<div class="' + cls + '"></div>';
            }
          },
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "left",
          dataIndex: "IO_DEPT_NAME",
          text: "입출부서",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "center",
          dataIndex: "IO_CHARGE_NAME",
          text: "입출담당자",
        },
        {
          xtype: "actioncolumn",
          sortable: false,
          text: "삭<br>제",
          style: "text-align:center;",
          align: "center",
          autoSizeColumn: true,
          menuDisabled: true,
          sortable: true,
          items: [
            {
              iconCls: "x-fas fa-minus-square",
              tooltip: "삭제",
              style: "margin:0 5px 0 0;",
              handler: "onDelete_Row",
            },
          ],
        },
        {
          xtype: "gridcolumn",
          sortable: false,
          style: "text-align:center;",
          align: "left",
          dataIndex: "IO_DATE_ORIGIN",
          text: "마감제한일자",
          hidden: true,
        },
      ],
    },
  ],
});
