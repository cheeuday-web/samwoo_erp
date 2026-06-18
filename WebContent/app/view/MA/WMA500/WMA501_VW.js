Ext.define("iPlusERP.view.MA.WMA500.WMA501_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA501_VW",
  controller: "WMA501_CT",
  viewModel: "WMA501_ST",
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
      xtype: "form",
      itemId: "form_Main",
      flex: 1,
      trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
      layout: {
        type: "vbox",
        align: "stretch",
      },
      items: [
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
                type: "vbox",
                align: "stretch",
              },
              items: [
                {
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  defaults: {
                    margin: "0 5 0 0",
                  },
                  items: [
                    {
                      xtype: "textfield",
                      fieldLabel: "출고의뢰번호",
                      name: "OUTPUT_REQ_NO",
                      itemId: "tf_MainNo",
                      editable: false,
                      inputType: "search",
                      triggers: {
                        search: {
                          cls: "x-form-search-trigger",
                          hideOnReadOnly: false,
                          handler: "onOpenWindow",
                        },
                      },
                    },
                    {
                      xtype: "combo",
                      itemId: "combo_Plant",
                      name: "PLANT_CODE",
                      fieldLabel: "사업장",
                      editable: false,
                      queryMode: "local",
                      displayField: "CODE_NAME",
                      valueField: "CODE_ID",
                      bind: {
                        store: "{storeCombo_Plant}",
                      },
                      hidden: false,
                    },
                  ],
                },
                {
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  defaults: {
                    margin: "0 5 0 0",
                  },
                  items: [
                    {
                      xtype: "datefield",
                      name: "REG_DATE",
                      itemId: "dfRegDate",
                      fieldLabel: "작성일",
                      value: new Date(),
                      beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                      editable: false,
                    },
                    {
                      xtype: "textfield",
                      name: "M_CUSTOMER_CODE",
                      hidden: true,
                    },
                    {
                      xtype: "textfield",
                      fieldLabel: "요청자",
                      name: "ORDER_CHARGE",
                      itemId: "tf_ChargeName",
                      readOnly: true,
                      readOnlyCls: "fieldReadOnlyCls",
                    },
                    {
                      xtype: "textfield",
                      name: "ORDER_CHARGE_CODE",
                      itemId: "tf_ChargeCode",
                      hidden: true,
                    },
                    {
                      xtype: "textfield",
                      name: "OPTIME",
                      itemId: "tf_Optime",
                      readOnly: true,
                      readOnlyCls: "fieldReadOnlyCls",
                    },

                    {
                      xtype: "textfield",
                      fieldLabel: "변경자",
                      name: "OPMAN_CODE2",
                      itemId: "tf_OpmanCode",
                      readOnly: true,
                      readOnlyCls: "fieldReadOnlyCls",
                    },
                    {
                      xtype: "textfield",
                      name: "OPTIME2",
                      itemId: "tf_Optime2",
                      readOnly: true,
                      readOnlyCls: "fieldReadOnlyCls",
                    },
                    {
                      xtype: "textfield",
                      itemId: "tf_searchString",
                      fieldLabel: "품목코드",
                      enableKeyEvents: true,
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                      emptyText: "Enter로 검색하세요.",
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
      ],
    },
  ],
  items: [
    {
      xtype: "grid",
      itemId: "grid_Req",
      title: replaceLocale("자재출고의뢰"),
      flex: 1,
      bind: {
        store: "{gridStore_Req}",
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
      // viewConfig: {
      //   emptyText: "<center>데이터가 없습니다.</center>",
      //   stripeRows: false,
      //   enableTextSelection: true,
      //   listeners: {
      //     refresh: function (dataview) {
      //       Ext.each(dataview.panel.columns, function (column) {
      //         if (column.autoSizeColumn === true) column.autoSize();
      //       });
      //     },
      //   },
      // },

      tools: [
        {
          xtype: "displayfield",
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale(
              // '"안전재고 미달시 팝업 보이기" 체크한 창고는 전체 재고량이 안전재고에 미달되는 품목정보를 자동으로 알려줍니다.'
              "[발주등록]-[후가공 자재출고]로 등록된 의뢰건은 삭제할 수 없습니다."
            ),
          fieldStyle: "color:red",
        },
      ],
      tbar: [
        {
          xtype: "datefield",
          itemId: "df_OutDate",
          fieldLabel: replaceLocale("불츨요청일"),
          labelAlign: "right",
          labelWidth: 70,
          value: new Date(),
          // beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
        },
        {
          xtype: "button",
          itemId: "btn_Apply_OutDate",
          margin: "0 3 0 0",
          ui: "btnCls_other2",
          text: "적용",
          tooltip: "불출요청일을 일괄세팅합니다.",
        },
        {
          xtype: "textfield",
          itemId: "txtUseCode",
          value: "001",
          hidden: true,
        },
        {
          xtype: "textfield",
          fieldLabel: replaceLocale("사용용도"),
          itemId: "txtUseName",
          labelAlign: "right",
          labelWidth: 70,
          enableKeyEvents: true,
          value: "생산",
          // inputType: "search",
          fieldStyle: "background-color:#eee;",
          triggers: {
            search: {
              cls: "x-form-search-trigger",
              hideOnReadOnly: false,
              handler: "onOpenWindow",
            },
          },
        },
        {
          xtype: "button",
          itemId: "btn_Apply_UseCode",
          ui: "btnCls_other2",
          margin: "0 25 0 0",
          text: "적용",
          tooltip: "사용용도를 일괄세팅합니다.",
        },
        {
          xtype: "combobox",
          itemId: "cbo_WareHouse_Req",
          margin: "0 3 0 0",
          emptyText: "의뢰창고",
          fieldLabel: replaceLocale("의뢰창고"),
          labelWidth: 70,
          labelAlign: "right",
          autoEl: {
            "data-qtip": "의뢰창고",
          },
          queryMode: "local",
          displayField: "WAREHOUSE_NAME",
          valueField: "WAREHOUSE_CODE",
          bind: {
            store: "{cboStore_Warehouse}",
          },
          forceSelection: true,
        },
        {
          xtype: "button",
          itemId: "btn_Apply_01",
          margin: "0 3 0 0",
          ui: "btnCls_other2",
          text: "적용",
          tooltip: "의뢰창고를 일괄세팅합니다.",
        },

        // {
        //   xtype: "combobox",
        //   itemId: "cbo_UseCode",
        //   margin: "0 3 0 0",
        //   emptyText: "",
        //   autoEl: {
        //     "data-qtip": "용도",
        //   },
        //   queryMode: "local",
        //   displayField: "",
        //   valueField: "",
        //   bind: {
        //     store: "{cboStore_Warehouse}",
        //   },
        //   forceSelection: true,
        // },

        {
          xtype: "component",
          flex: 1,
        },
        {
          xtype: "button",
          itemId: "btn_OrderNo",
          text: replaceLocale("수주/생산No 적용"),
          ui: "btnCls_other2",
          margin: "0 5 0 0",
          tooltip: "수주번호를 일괄세팅합니다.",
        },
        {
          xtype: "button",
          itemId: "btn_AddMaterial",
          name: "btn_AddMaterial",
          ui: "btnCls_other2",
          text: "품목추가",
        },
        {
          xtype: "component",
          hidden: true,
          html:
            '<form id="printForm_WMA501">' +
            '<input name="FACTORY_CODE">' +
            '<input name="OUTPUT_REQ_NO">' +
            '<input name="OPMAN_CODE">' +
            "</form>",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
          width: gColdWidth_RowNumber3,
        },
        {
          xtype: "gridcolumn",
          text: replaceLocale("후가공") + "<br>" + replaceLocale("자재출고"),
          align: "center",
          width: 75,
          renderer: function (value, meta, rec) {
            // console.log("rec.get(TMA108F_OUTPUT_REQ_NO):", rec.get("TMA108F_OUTPUT_REQ_NO"));
            if (rec.get("TMA108F_OUTPUT_REQ_NO") != "") {
              meta.tdStyle = "background-color:blue;color:#fff;font-weight:bold;";
              value = "O";
            } else {
              meta.tdStyle = "background-color:red;color:#fff;font-weight:bold;";
              value = "X";
            }
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          width: gColdWidth_MaterialCode,
          dataIndex: "MATERIAL_CODE",
          align: "center",
          text: "품목코드",
          renderer: "onRenderer_Search2",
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
          width: gColdWidth_Unit,
          dataIndex: "UNIT_NAME",
          text: "단위",
          align: "center",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "LOC_NAME",
          align: "center",
          text: "보관위치(Loc)",
          hidden: true,
        },
        {
          xtype: "numbercolumn",
          width: gColdWidth_Qty,
          align: "end",
          dataIndex: "SAVE_TIME_STOCK_QTY",
          text: "재고량<br>(의뢰시)",
          editor: null,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          align: "end",
          width: gColdWidth_Qty,
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>요청량',
          cls: "editColumnCls",
          editor: {
            xtype: "numberfield",
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "OUT_DATE",
          align: "center",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>불출요청일',
          cls: "editColumnCls",
          editor: {
            xtype: "datefield",
            format: "Ymd",
            selectOnFocus: true,
            allowBlank: false,
          },
          width: gColdWidth_Date,
        },
        {
          xtype: "gridcolumn",
          align: "center",
          dataIndex: "WAREHOUSE_CODE",
          text: "창고",
          menuDisabled: "false",
          sortable: false,
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "WAREHOUSE_NAME",
          width: 100,
          align: "left",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>의뢰창고',
          cls: "editColumnCls",
          editor: {
            xtype: "textfield",
            itemId: "col_warehouseName",
            editable: false,
            enableKeyEvents: true,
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
        },
        {
          text: "LOCATION_CODE",
          dataIndex: "WL_CODE",
          menuDisabled: "false",
          sortable: false,
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "WL_NAME",
          width: 80,
          align: "left",
          cls: "editColumnCls",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>LOCATION<br>(입고)',
          editor: {
            xtype: "textfield",
            itemId: "col_LocationName",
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
        },
        {
          dataIndex: "USE_CODE",
          text: "USE_CODE",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          width: 55,
          align: "left",
          cls: "editColumnCls",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사용<br>용도',
          editor: {
            xtype: "textfield",
            itemId: "col_useName",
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
          dataIndex: "T_ORDER_NO",
          text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수주/생산No '),
          cls: "editColumnCls",
          width: 110,
          editor: {
            xtype: "textfield",
            itemId: "col_tOderNo",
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
          width: 250,
          dataIndex: "REFERENCE",
          text: "비고",
          editor: {
            xtype: "textfield",
            selectOnFocus: true,
          },
        },
        // {
        //   xtype: "numbercolumn",
        //   width: gColdWidth_Qty,
        //   dataIndex: "OUTPUT_QTY",
        //   text: "출고량",
        //   editor: null,
        //   hidden: false,
        // },
        {
          xtype: "checkcolumn",
          width: 50,
          dataIndex: "DELETE",
          text: "삭제",
          listeners: {
            headercheckchange: function (column, checked, e, eOpts) {
              var grid = column.up("grid");
              var store = grid.getStore();

              store.each(function (record) {
                if (record.get("OUTPUT_QTY") > 0) {
                  record.set("DELETE", false);
                } else {
                  record.set("DELETE", checked);
                }
              });
            },
            beforecheckchange: function (column, rowIndex, checked, record, e, eOpts) {
              // 체크 불가능 조건: OUTPUT_QTY > 0 또는 TMA108F_OUTPUT_REQ_NO 가 빈값이 아닌 경우
              if (record.get("OUTPUT_QTY") > 0 || record.get("TMA108F_OUTPUT_REQ_NO") != "") {
                return false; // 체크 막기
              }
            },
          },

          renderer: function (value, meta, record, row, col) {
            if (record.get("OUTPUT_QTY") > 0) {
              return;
            }
            if (record.get("TMA108F_OUTPUT_REQ_NO") != "") {
              return;
            }
            return new Ext.ux.CheckColumn().renderer(value);
          },
        },
      ],
    },
  ],
});
