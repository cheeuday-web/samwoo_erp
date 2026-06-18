Ext.define("iPlusERP.view.MA.WMA510.WMA512", {
  extend: "Ext.panel.Panel",
  xtype: "WMA512",
  controller: "WMA512",
  viewModel: {
    type: "WMA512",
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
                  xtype: "button",
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: "작성일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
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
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: "5 0",
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_ToDate",
                        emptyText: "To",
                        width: 130,
                        value: new Date(),
                        editable: false,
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
                  text: "검색어",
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
                        xtype: "textfield",
                        itemId: "txtOutputNo",
                        emptyText: replaceLocale("기타입고번호"),
                        autoEl: {
                          "data-qtip": "기타입고번호검색",
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtOutputReqNo",
                        emptyText: replaceLocale("기타입고의뢰번호"),
                        autoEl: {
                          "data-qtip": replaceLocale("기타입고의뢰번호검색"),
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                      },

                      {
                        xtype: "textfield",
                        itemId: "txtTOrderNo",
                        emptyText: replaceLocale("수주/생산번호"),
                        autoEl: {
                          "data-qtip": replaceLocale("수주/생산번호검색"),
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtInWareHouse",
                        emptyText: replaceLocale("입고창고"),
                        autoEl: {
                          "data-qtip": replaceLocale("입고창고"),
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "txtCustomerName",
                        emptyText: replaceLocale("거래처"),
                        autoEl: {
                          "data-qtip": replaceLocale("거래처"),
                        },
                        inputType: "search",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchReqName",
                        emptyText: replaceLocale("요청자"),
                        autoEl: {
                          "data-qtip": replaceLocale("요청자"),
                        },
                        inputType: "search",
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
                            text: replaceLocale("검색"),
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_SearchReset",
                            ui: "btnCls_other3",
                            text: replaceLocale("초기화"),
                          },
                        ],
                      },
                    ],
                  },
                },
              ],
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
          margin: "0 0 5 0",
          fieldLabel: replaceLocale("통합검색"),
          emptyText: replaceLocale("품목코드, 품목명, 규격"),
          flex: 2,
          checkChangeBuffer: 300,
          enableKeyEvents: true,
        },
      ],
    },
  ],
  layout: {
    type: "vbox",
    align: "stretch",
  },
  items: [
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      title: "",
      flex: 1,
      bind: {
        store: "{store_01}",
      },
      selModel: "cellmodel",
      columnLines: true,
      viewConfig: {
        enableTextSelection: true,
        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
        overItemCls: "row-over-color-none",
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
      columns: [
        {
          xtype: "rownumberer",
          locked: true,
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("선택"),
          dataIndex: "SELECT",
          locked: true,
          renderer: function (value, meta, record) {
            if (Number(record.get("LOT_CNT")) > 1 || Number(record.get("LOT_CNT")) == 0) {
              meta.tdCls = "x-item-disabled";
            }
            return new Ext.ux.CheckColumn().renderer(value);
          },
        },
        {
          text: replaceLocale("기타입고의뢰No"),
          dataIndex: "OUTPUT_REQ_NO",
          width: 110,
          align: "left",
        },
        // {
        //   dataIndex: 'MAT_SEQ'
        // },
        {
          xtype: "datecolumn",
          text: replaceLocale("작성일"),
          dataIndex: "REG_DATE",
        },
        {
          text: replaceLocale("요청자"),
          dataIndex: "ORDER_CHARGE_NAME",
        },
        {
          text: replaceLocale("사업장"),
          dataIndex: "PLANT_NAME",
        },
        {
          text: replaceLocale("품목코드"),
          dataIndex: "MATERIAL_CODE",
          width: 80,
          align: "left",
        },
        {
          text: replaceLocale("품목명"),
          dataIndex: "MATERIAL_NAME",
          width: 200,
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:black;font-weight:bold;";
            return value;
          },
        },
        {
          text: replaceLocale("규격"),
          dataIndex: "MATERIAL_SPEC",
        },
        {
          text: replaceLocale("제조사"),
          dataIndex: "MANUFACTORY",
        },
        {
          text: replaceLocale("Part No"),
          dataIndex: "PART_NO",
          editor: null,
          hidden: true,
        },
        {
          text: replaceLocale("도면번호"),
          dataIndex: "DRAWING_NO",
        },
        {
          text: replaceLocale("단위"),
          dataIndex: "UNIT_NAME",
          width: 70,
          align: "center",
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("현재고량"),
          dataIndex: "NOW_QTY",
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:black;font-weight:bold;";
            return Ext.util.Format.number(value, "0,000");
          },
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("입고중량") + "(kg)",
          dataIndex: "ORDER_UNIT_QTY",
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("입고의뢰량"),
          dataIndex: "ORDER_QTY",
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:black;font-weight:bold;";
            return Ext.util.Format.number(value, "0,000");
          },
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("포장수량"),
          dataIndex: "IN_BOX_QTY",
          editor: null,
        },
        {
          text: replaceLocale("거래처"),
          dataIndex: "CUSTOMER_NAME",
          renderer: function (value, meta) {
            meta.tdStyle = "background-color:#FFF44F;color:black;";
            return value;
          },
        },
        {
          text: "출고",
          columns: [
            {
              text: replaceLocale("Lot No"),
              dataIndex: "LOT_INFO",
            },
            {
              text: replaceLocale("출고창고"),
              dataIndex: "OUT_WAREHOUSE_NAME",
            },
            {
              text: replaceLocale("위치"),
              dataIndex: "OUT_WL_NAME",
            },
          ],
        },

        {
          text: replaceLocale("입고창고"),
          dataIndex: "IN_WAREHOUSE_NAME",
          renderer: function (value, meta) {
            meta.tdStyle = "background-color:#FFF44F;color:black;";
            return value;
          },
        },

        {
          text: replaceLocale("사용용도"),
          dataIndex: "USE_NAME",
          renderer: function (value, meta) {
            meta.tdStyle = "background-color:#FFF44F;color:black;";
            return value;
          },
        },
        {
          text: "연관번호",
          columns: [
            {
              text: replaceLocale("수주/생산No"),
              dataIndex: "T_ORDER_NO",
            },
            {
              text: replaceLocale("제품코드"),
              dataIndex: "T_ITEM_CODE",
            },
            {
              text: replaceLocale("제품명"),
              dataIndex: "T_ITEM_NAME",
            },
          ],
        },
        {
          text: replaceLocale("제조Lot"),
          dataIndex: "SERIAL_NO",
        },
        {
          text: replaceLocale("비고"),
          dataIndex: "REFE",
        },

        {
          xtype: "numbercolumn",
          text: replaceLocale("현재고량") + "<br>" + replaceLocale("(출고창고)"),
          dataIndex: "OUTPUT_QTY",
          editor: null,
        },
      ],
    },
    {
      xtype: "splitter",
      style: "background-color:#ccc; border-color:#ccc;",
    },
    {
      xtype: "container",
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      items: [
        {
          xtype: "toolbar",
          style: "border-bottom:1px solid #eee;",
          padding: "5 0",
          layout: {
            type: "hbox",
            pack: "center",
          },
          items: [
            {
              xtype: "button",
              itemId: "btn_MoveOutPlan",
              text: '<span style="font-size:14px;">입고대상 적용[LOT 선택]</span>',
              ui: "btnCls_other2",
              padding: 7,
              iconCls: "x-fa fa-angle-double-down fa-2x",
            },
          ],
        },
        {
          xtype: "gridpanel",
          itemId: "grid_02",
          title: "",
          flex: 1,
          bind: {
            store: "{store_02}",
          },
          selModel: "cellmodel",
          columnLines: true,
          columnSortable: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
            overItemCls: "row-over-color-none",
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
          tbar: [
            {
              xtype: "form",
              itemId: "form_Main",
              trackResetOnLoad: true,
              flex: 1,
              hideLabel: true,
              layout: {
                type: "vbox",
                align: "stretch",
              },

              items: [
                {
                  xtype: "fieldset",
                  flex: 1,
                  collapsible: true,
                  title: "",
                  layout: {
                    type: "hbox",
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
                          xtype: "textfield",
                          fieldLabel: "기타입고번호",
                          itemId: "tfOutputNo",
                          name: "M_OUTPUT_NO",
                          editable: false,
                          enableKeyEvents: true,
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
                          xtype: "datefield",
                          fieldLabel: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'] + "입고일",
                          format: "Y-m-d",
                          name: "M_OUTPUT_DATE",
                          itemId: "dfOutputDate",
                          // afterLabelTextTpl: "입고일",
                          editable: false,
                          allowBlank: false,
                          readOnlyCls: "fieldReadOnlyCls",
                          value: new Date(),
                        },
                      ],
                    },
                    {
                      xtype: "tbspacer",
                      flex: 1,
                    },
                    {
                      xtype: "button",
                      itemId: "btn_PrtBarcode",
                      text: replaceLocale("바코드출력"),
                      ui: "btnCls_other2",
                      iconCls: "fas fa-barcode",
                      margin: "0 0 5 0",
                    },
                    {
                      xtype: "component",
                      hidden: true,
                      html: '<form id="print_Label_TMA512">' + '<input name="EMPLOYEE_NO">' + "</form>",
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
            },
            {
              xtype: "checkcolumn",
              width: 60,
              dataIndex: "PRINT_FLAG",
              text: replaceLocale("바코드") + "<br>" + replaceLocale("출력"),
            },
            {
              text: replaceLocale("기타입고") + "<br>" + replaceLocale("의뢰번호"),
              dataIndex: "OUTPUT_REQ_NO",
              width: 110,
            },
            {
              text: replaceLocale("요청자"),
              dataIndex: "ORDER_CHARGE_NAME",
              width: 65,
            },
            {
              text: replaceLocale("품목코드"),
              dataIndex: "MATERIAL_CODE",
              width: 75,
            },
            {
              text: replaceLocale("품목명"),
              dataIndex: "MATERIAL_NAME",
              width: 200,
            },
            {
              text: replaceLocale("규격"),
              dataIndex: "MATERIAL_SPEC",
            },
            {
              text: replaceLocale("제조사"),
              dataIndex: "MANUFACTORY",
            },
            {
              text: replaceLocale("도면번호"),
              dataIndex: "DRAWING_NO",
            },
            {
              text: replaceLocale("단위"),
              dataIndex: "UNIT_NAME",
              width: 70,
              align: "center",
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("현재고량") + "<br>" + "(" + replaceLocale("입고전") + ")",
              dataIndex: "SAVE_TIME_STOCK_QTY",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("현재고량"),
              dataIndex: "NOW_QTY",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("의뢰량"),
              dataIndex: "ORDER_QTY",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("입고중량") + "(kg)",
              dataIndex: "OUTPUT_UNIT_QTY",
              cls: "editColumnCls",
              editor: {
                xtype: "numberfield",
                allowBlank: false, // 빈 값 허용 안 함
                minValue: 0, // 0 이상의 값만 입력 가능
                enforceMaxLength: true,
                nanText: "숫자만 입력 가능합니다.",
                listeners: {
                  blur: function (field) {
                    if (field.getValue() === null || field.getValue() === "") {
                      field.setValue(0); // 빈 값이면 0으로 자동 설정
                    }
                  },
                },
              },
              listeners: {
                beforeedit: function (editor, context) {
                  if (context.value === null || context.value === "") {
                    return false; // 빈 값 입력 방지
                  }
                },
              },
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>입고수량'),
              dataIndex: "OUTPUT_QTY",
              cls: "editColumnCls",
              editor: {
                xtype: "numberfield",
                allowBlank: false, // 빈 값 허용 안 함
                minValue: 0, // 0 이상의 값만 입력 가능
                enforceMaxLength: true,
                nanText: "숫자만 입력 가능합니다.",
                listeners: {
                  blur: function (field) {
                    if (field.getValue() === null || field.getValue() === "") {
                      field.setValue(0); // 빈 값이면 0으로 자동 설정
                    }
                  },
                },
              },
              listeners: {
                beforeedit: function (editor, context) {
                  if (context.value === null || context.value === "") {
                    return false; // 빈 값 입력 방지
                  }
                },
              },
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("단가"),
              dataIndex: "INPUT_UPRICE",
              cls: "editColumnCls",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              text: replaceLocale("금액"),
              dataIndex: "INPUT_AMOUNT",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale("포장수량"),
              dataIndex: "IN_BOX_QTY",
              cls: "editColumnCls",
              editor: {
                xtype: "numberfield",
                allowBlank: false, // 빈 값 허용 안 함
                minValue: 0, // 0 이상의 값만 입력 가능
                enforceMaxLength: true,
                nanText: "숫자만 입력 가능합니다.",
                listeners: {
                  blur: function (field) {
                    if (field.getValue() === null || field.getValue() === "") {
                      field.setValue(0); // 빈 값이면 0으로 자동 설정
                    }
                  },
                },
              },
              listeners: {
                beforeedit: function (editor, context) {
                  if (context.value === null || context.value === "") {
                    return false; // 빈 값 입력 방지
                  }
                },
              },
            },
            {
              xtype: "checkcolumn",
              text: replaceLocale("매입") + "<br>" + replaceLocale("전표") + "<br>" + replaceLocale("대상"),
              dataIndex: "TAGET_VC_FLAG",
            },

            {
              text: replaceLocale("거래처"),
              dataIndex: "CUSTOMER_NAME",
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                itemId: "col_customerName",
                editable: false,
                enableKeyEvents: true,
                allowBlank: true,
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
              renderer: function (value, meta) {
                meta.tdStyle = "background-color:#FFF44F;color:black;";
                return value;
              },
            },
            {
              text: "입고",
              columns: [
                {
                  dataIndex: "IN_WAREHOUSE_CODE",
                  hidden: true,
                },
                {
                  text: replaceLocale("입고창고"),
                  dataIndex: "IN_WAREHOUSE_NAME",
                  // editor: null,
                  cls: "editColumnCls",
                  editor: {
                    xtype: "textfield",
                    itemId: "col_WareHouse_In",
                    editable: true,
                    enableKeyEvents: true,
                    allowBlank: true,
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
                  renderer: function (value, meta) {
                    meta.tdStyle = "background-color:#FFF44F;color:black;";
                    return value;
                  },
                },
                {
                  dataIndex: "IN_WL_CODE",
                  hidden: true,
                },
                {
                  width: 80,
                  dataIndex: "IN_WL_NAME",
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>저장위치',
                  cls: "editColumnCls",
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
                  text: replaceLocale("Lot No"),
                  dataIndex: "LOT_INFO",
                  editor: null,
                },
              ],
            },

            {
              text: replaceLocale("사용용도"),
              dataIndex: "USE_NAME",
              cls: "editColumnCls",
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
              renderer: function (value, meta) {
                meta.tdStyle = "background-color:#FFF44F;color:black;";
                return value;
              },
            },
            {
              text: replaceLocale("제조") + "Lot",
              dataIndex: "SERIAL_NO",
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                selectOnFocus: true,
                allowBlank: true,
              },
            },
            {
              text: replaceLocale("비고"),
              dataIndex: "REFE",
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                selectOnFocus: true,
                allowBlank: true,
              },
            },
            {
              text: "출고",
              columns: [
                {
                  text: replaceLocale("출고창고"),
                  dataIndex: "OUT_WAREHOUSE_NAME",
                  editor: null,
                },
                {
                  dataIndex: "OUT_WL_CODE",
                  text: "OUT_WL_CODE",
                  hidden: true,
                },
                {
                  dataIndex: "OUT_WL_NAME",
                  text: "위치",
                  hidden: false,
                },
              ],
            },

            {
              text: "연관번호",
              columns: [
                {
                  text: replaceLocale("수주/생산No"),
                  dataIndex: "T_ORDER_NO",
                  cls: "editColumnCls",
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
                  text: replaceLocale("제품코드"),
                  dataIndex: "T_ITEM_CODE",
                },
                {
                  text: replaceLocale("제품명"),
                  dataIndex: "T_ITEM_NAME",
                },
              ],
            },

            {
              text: replaceLocale("사업장"),
              dataIndex: "PLANT_NAME",
            },
            {
              xtype: "checkcolumn",
              text: replaceLocale("삭제"),
              dataIndex: "DELETE",
            },

          ],
        },
      ],
    },
  ]
},
  // {
  //   layout: "center",
  //   style: "border-bottom:1px solid #eee;",
  //   bodyPadding: "5 0",
  //   items: [
  //     {
  //       xtype: "fieldcontainer",
  //       layout: "hbox",
  //       items: [
  //         {
  //           xtype: "button",
  //           itemId: "btn_MoveOutPlan",
  //           text: '<span style="font-size:14px;">입고대상 적용[LOT 선택]</span>',
  //           ui: "btnCls_other2",
  //           padding: 7,
  //           iconCls: "x-fa fa-angle-double-down fa-2x",
  //         },
  //       ],
  //     },
  //   ],
  // },

  // {
  //   xtype: "gridpanel",
  //   itemId: "grid_02",
  //   title: "",
  //   flex: 1,
  //   bind: {
  //     store: "{store_02}",
  //   },
  //   selModel: "cellmodel",
  //   columnLines: true,
  //   viewConfig: {
  //     enableTextSelection: true,
  //     emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
  //     overItemCls: "row-over-color-none",
  //   },

  //   plugins: [
  //     {
  //       ptype: "cellediting",
  //       clicksToEdit: 1,
  //     },
  //     {
  //       ptype: "gridexporter",
  //     },
  //   ],
  //   tbar: [
  //     {
  //       xtype: "form",
  //       itemId: "form_Main",
  //       trackResetOnLoad: true,
  //       flex: 1,
  //       hideLabel: true,
  //       layout: {
  //         type: "vbox",
  //         align: "stretch",
  //       },

  //       items: [
  //         {
  //           xtype: "fieldset",
  //           flex: 1,
  //           collapsible: true,
  //           title: "",
  //           layout: {
  //             type: "hbox",
  //             align: "stretch",
  //           },
  //           items: [
  //             {
  //               xtype: "fieldcontainer",
  //               layout: "hbox",
  //               defaults: {
  //                 margin: "0 5 5 0",
  //               },
  //               items: [
  //                 {
  //                   xtype: "textfield",
  //                   fieldLabel: "기타입고번호",
  //                   itemId: "tfOutputNo",
  //                   name: "M_OUTPUT_NO",
  //                   editable: false,
  //                   enableKeyEvents: true,
  //                   inputType: "search",
  //                   triggers: {
  //                     search: {
  //                       cls: "x-form-search-trigger",
  //                       hideOnReadOnly: false,
  //                       handler: "onOpenWindow",
  //                     },
  //                   },
  //                 },
  //                 {
  //                   xtype: "datefield",
  //                   fieldLabel: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'] + "입고일",
  //                   format: "Y-m-d",
  //                   name: "M_OUTPUT_DATE",
  //                   itemId: "dfOutputDate",
  //                   // afterLabelTextTpl: "입고일",
  //                   editable: false,
  //                   allowBlank: false,
  //                   readOnlyCls: "fieldReadOnlyCls",
  //                   value: new Date(),
  //                 },
  //               ],
  //             },
  //             {
  //               xtype: "tbspacer",
  //               flex: 1,
  //             },
  //             {
  //               xtype: "button",
  //               itemId: "btn_PrtBarcode",
  //               text: replaceLocale("바코드출력"),
  //               ui: "btnCls_other2",
  //               iconCls: "fas fa-barcode",
  //               margin: "0 0 5 0",
  //             },
  //             {
  //               xtype: "component",
  //               hidden: true,
  //               html: '<form id="print_Label_TMA512">' + '<input name="EMPLOYEE_NO">' + "</form>",
  //             },
  //           ],
  //         },
  //       ],
  //     },
  //   ],
  //   columns: [
  //     {
  //       xtype: "rownumberer",
  //     },
  //     {
  //       xtype: "checkcolumn",
  //       width: 60,
  //       dataIndex: "PRINT_FLAG",
  //       text: replaceLocale("바코드") + "<br>" + replaceLocale("출력"),
  //     },
  //     {
  //       text: replaceLocale("기타입고") + "<br>" + replaceLocale("의뢰번호"),
  //       dataIndex: "OUTPUT_REQ_NO",
  //       width: 110,
  //     },
  //     // {
  //     //   dataIndex: 'MAT_SEQ'
  //     // },
  //     {
  //       text: replaceLocale("요청자"),
  //       dataIndex: "ORDER_CHARGE_NAME",
  //       width: 65,
  //     },
  //     {
  //       text: replaceLocale("품목코드"),
  //       dataIndex: "MATERIAL_CODE",
  //       width: 75,
  //     },
  //     {
  //       text: replaceLocale("품목명"),
  //       dataIndex: "MATERIAL_NAME",
  //       width: 200,
  //     },
  //     {
  //       text: replaceLocale("규격"),
  //       dataIndex: "MATERIAL_SPEC",
  //     },
  //     {
  //       text: replaceLocale("제조사"),
  //       dataIndex: "MANUFACTORY",
  //     },
  //     {
  //       text: replaceLocale("도면번호"),
  //       dataIndex: "DRAWING_NO",
  //     },
  //     {
  //       text: replaceLocale("단위"),
  //       dataIndex: "UNIT_NAME",
  //       width: 70,
  //       align: "center",
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("현재고량") + "<br>" + "(" + replaceLocale("입고전") + ")",
  //       dataIndex: "SAVE_TIME_STOCK_QTY",
  //       editor: null,
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("현재고량"),
  //       dataIndex: "NOW_QTY",
  //       editor: null,
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("의뢰량"),
  //       dataIndex: "ORDER_QTY",
  //       editor: null,
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("입고중량") + "(kg)",
  //       dataIndex: "OUTPUT_UNIT_QTY",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "numberfield",
  //         allowBlank: false, // 빈 값 허용 안 함
  //         minValue: 0, // 0 이상의 값만 입력 가능
  //         enforceMaxLength: true,
  //         nanText: "숫자만 입력 가능합니다.",
  //         listeners: {
  //           blur: function (field) {
  //             if (field.getValue() === null || field.getValue() === "") {
  //               field.setValue(0); // 빈 값이면 0으로 자동 설정
  //             }
  //           },
  //         },
  //       },
  //       listeners: {
  //         beforeedit: function (editor, context) {
  //           if (context.value === null || context.value === "") {
  //             return false; // 빈 값 입력 방지
  //           }
  //         },
  //       },
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>입고수량'),
  //       dataIndex: "OUTPUT_QTY",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "numberfield",
  //         allowBlank: false, // 빈 값 허용 안 함
  //         minValue: 0, // 0 이상의 값만 입력 가능
  //         enforceMaxLength: true,
  //         nanText: "숫자만 입력 가능합니다.",
  //         listeners: {
  //           blur: function (field) {
  //             if (field.getValue() === null || field.getValue() === "") {
  //               field.setValue(0); // 빈 값이면 0으로 자동 설정
  //             }
  //           },
  //         },
  //       },
  //       listeners: {
  //         beforeedit: function (editor, context) {
  //           if (context.value === null || context.value === "") {
  //             return false; // 빈 값 입력 방지
  //           }
  //         },
  //       },
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("단가"),
  //       dataIndex: "INPUT_UPRICE",
  //       cls: "editColumnCls",
  //       editor: null,
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: replaceLocale("금액"),
  //       dataIndex: "INPUT_AMOUNT",
  //       editor: null,
  //     },
  //     {
  //       xtype: "numbercolumn",
  //       text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale("포장수량"),
  //       dataIndex: "IN_BOX_QTY",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "numberfield",
  //         allowBlank: false, // 빈 값 허용 안 함
  //         minValue: 0, // 0 이상의 값만 입력 가능
  //         enforceMaxLength: true,
  //         nanText: "숫자만 입력 가능합니다.",
  //         listeners: {
  //           blur: function (field) {
  //             if (field.getValue() === null || field.getValue() === "") {
  //               field.setValue(0); // 빈 값이면 0으로 자동 설정
  //             }
  //           },
  //         },
  //       },
  //       listeners: {
  //         beforeedit: function (editor, context) {
  //           if (context.value === null || context.value === "") {
  //             return false; // 빈 값 입력 방지
  //           }
  //         },
  //       },
  //     },
  //     {
  //       xtype: "checkcolumn",
  //       text: replaceLocale("매입") + "<br>" + replaceLocale("전표") + "<br>" + replaceLocale("대상"),
  //       dataIndex: "TAGET_VC_FLAG",
  //     },

  //     {
  //       text: replaceLocale("거래처"),
  //       dataIndex: "CUSTOMER_NAME",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "textfield",
  //         itemId: "col_customerName",
  //         editable: false,
  //         enableKeyEvents: true,
  //         allowBlank: true,
  //         triggers: {
  //           search: {
  //             cls: "x-form-search-trigger",
  //             handler: "onOpenWindow",
  //           },
  //           clear: {
  //             cls: "x-form-clear-trigger",
  //             hidden: true,
  //             hideOnReadOnly: false,
  //             handler: "onClearTrigger",
  //           },
  //         },
  //       },
  //       renderer: function (value, meta) {
  //         meta.tdStyle = "background-color:#FFF44F;color:black;";
  //         return value;
  //       },
  //     },
  //     {
  //       text: "입고",
  //       columns: [
  //         {
  //           dataIndex: "IN_WAREHOUSE_CODE",
  //           hidden: true,
  //         },
  //         {
  //           text: replaceLocale("입고창고"),
  //           dataIndex: "IN_WAREHOUSE_NAME",
  //           // editor: null,
  //           cls: "editColumnCls",
  //           editor: {
  //             xtype: "textfield",
  //             itemId: "col_WareHouse_In",
  //             editable: true,
  //             enableKeyEvents: true,
  //             allowBlank: true,
  //             triggers: {
  //               search: {
  //                 cls: "x-form-search-trigger",
  //                 handler: "onOpenWindow",
  //               },
  //               clear: {
  //                 cls: "x-form-clear-trigger",
  //                 hidden: true,
  //                 hideOnReadOnly: false,
  //                 handler: "onClearTrigger",
  //               },
  //             },
  //           },
  //           renderer: function (value, meta) {
  //             meta.tdStyle = "background-color:#FFF44F;color:black;";
  //             return value;
  //           },
  //         },
  //         {
  //           dataIndex: "IN_WL_CODE",
  //           hidden: true,
  //         },
  //         {
  //           width: 80,
  //           dataIndex: "IN_WL_NAME",
  //           text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>저장위치',
  //           cls: "editColumnCls",
  //           editor: {
  //             xtype: "textfield",
  //             itemId: "col_LocationName",
  //             editable: false,
  //             triggers: {
  //               search: {
  //                 cls: "x-form-search-trigger",
  //                 handler: "onOpenWindow",
  //               },
  //               clear: {
  //                 cls: "x-form-clear-trigger",
  //                 hidden: true,
  //                 hideOnReadOnly: false,
  //                 handler: "onClearTrigger",
  //               },
  //             },
  //           },
  //         },
  //         {
  //           text: replaceLocale("Lot No"),
  //           dataIndex: "LOT_INFO",
  //           editor: null,
  //         },
  //       ],
  //     },

  //     {
  //       text: replaceLocale("사용용도"),
  //       dataIndex: "USE_NAME",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "textfield",
  //         itemId: "col_useName",
  //         editable: false,
  //         triggers: {
  //           search: {
  //             cls: "x-form-search-trigger",
  //             handler: "onOpenWindow",
  //           },
  //         },
  //       },
  //       renderer: function (value, meta) {
  //         meta.tdStyle = "background-color:#FFF44F;color:black;";
  //         return value;
  //       },
  //     },
  //     {
  //       text: replaceLocale("제조") + "Lot",
  //       dataIndex: "SERIAL_NO",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "textfield",
  //         selectOnFocus: true,
  //         allowBlank: true,
  //       },
  //     },
  //     {
  //       text: replaceLocale("비고"),
  //       dataIndex: "REFE",
  //       cls: "editColumnCls",
  //       editor: {
  //         xtype: "textfield",
  //         selectOnFocus: true,
  //         allowBlank: true,
  //       },
  //     },
  //     {
  //       text: "출고",
  //       columns: [
  //         {
  //           text: replaceLocale("출고창고"),
  //           dataIndex: "OUT_WAREHOUSE_NAME",
  //           editor: null,
  //           // cls: "editColumnCls",
  //           // editor: {
  //           //   xtype: "textfield",
  //           //   itemId: "col_WareHouse_Out",
  //           //   editable: false,
  //           //   enableKeyEvents: true,
  //           //   allowBlank: false,
  //           //   triggers: {
  //           //     search: {
  //           //       cls: "x-form-search-trigger",
  //           //       handler: "onOpenWindow",
  //           //     },
  //           //     clear: {
  //           //       cls: "x-form-clear-trigger",
  //           //       hidden: true,
  //           //       hideOnReadOnly: false,
  //           //       handler: "onClearTrigger",
  //           //     },
  //           //   },
  //           // },
  //         },
  //         {
  //           dataIndex: "OUT_WL_CODE",
  //           text: "OUT_WL_CODE",
  //           hidden: true,
  //         },
  //         {
  //           dataIndex: "OUT_WL_NAME",
  //           text: "위치",
  //           hidden: false,
  //         },
  //       ],
  //     },

  //     {
  //       text: "연관번호",
  //       columns: [
  //         {
  //           text: replaceLocale("수주/생산No"),
  //           dataIndex: "T_ORDER_NO",
  //           cls: "editColumnCls",
  //           editor: {
  //             xtype: "textfield",
  //             itemId: "col_tOderNo",
  //             editable: false,
  //             triggers: {
  //               search: {
  //                 cls: "x-form-search-trigger",
  //                 handler: "onOpenWindow",
  //               },
  //             },
  //           },
  //         },
  //         {
  //           text: replaceLocale("제품코드"),
  //           dataIndex: "T_ITEM_CODE",
  //         },
  //         {
  //           text: replaceLocale("제품명"),
  //           dataIndex: "T_ITEM_NAME",
  //         },
  //       ],
  //     },

  //     {
  //       text: replaceLocale("사업장"),
  //       dataIndex: "PLANT_NAME",
  //     },
  //     {
  //       xtype: "checkcolumn",
  //       text: replaceLocale("삭제"),
  //       dataIndex: "DELETE",
  //     },
  //     // {
  //     //   xtype: "numbercolumn",
  //     //   text: replaceLocale("처리량"),
  //     //   dataIndex: "",
  //     //   editor: null,
  //     // },
  //     // {
  //     //   xtype: "numbercolumn",
  //     //   text: replaceLocale("재고량<br>(출고창고)"),
  //     //   dataIndex: "",
  //     //   editor: null,
  //     // },
  //   ],
  // },

);
