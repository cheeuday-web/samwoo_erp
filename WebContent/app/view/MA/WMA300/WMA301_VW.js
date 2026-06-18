Ext.define("iPlusERP.view.MA.WMA300.WMA301_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA301_VW",
  controller: "WMA301_CT",
  viewModel: "WMA301_ST",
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
      title: replaceLocale("상세검색"),
      flex: 1,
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
                  xtype: "button",
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: "발주일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: "기본",
                        gubun: "00",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      {
                        text: "1개월",
                        gubun: "03",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptyText: "From",
                        format: "Y-m-d",
                        width: 120,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_ToDate",
                        emptyText: "To",
                        format: "Y-m-d",
                        width: 120,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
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
                  itemId: "btn_SearchDate02",
                  dfLink: "df_Search02",
                  text: "납기일",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: "기본",
                        gubun: "00",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      {
                        text: "1개월",
                        gubun: "03",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptyText: "From",
                        format: "Y-m-d",
                        width: 120,
                        editable: false,
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_ToDate",
                        emptyText: "To",
                        format: "Y-m-d",
                        width: 120,
                        editable: false,
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply2",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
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
                        itemId: "serchCustName",
                        emptyText: "구매처통합검색",
                        autoEl: {
                          "data-qtip": "구매처통합검색",
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },

                      {
                        xtype: "textfield",
                        itemId: "serchPurchaseReqNo",
                        emptyText: "구매요청번호",
                        autoEl: {
                          "data-qtip": "구매요청번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchPurchaseReqName",
                        emptyText: "구매요청자",
                        autoEl: {
                          "data-qtip": "구매요청자",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOrderNo",
                        emptyText: "발주번호",
                        autoEl: {
                          "data-qtip": "발주번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOrderReqName",
                        emptyText: "발주작성자",
                        autoEl: {
                          "data-qtip": "발주작성자",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchDeliforeNo",
                        emptyText: "납품예정번호",
                        autoEl: {
                          "data-qtip": "납품예정번호",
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
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  hidden: true,
                  menu: [
                    {
                      xtype: "combobox",
                      itemId: "cboPlant",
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
                {
                  xtype: "textfield",
                  margin: "0 25 0 0",
                  fieldLabel: "구매처코드",
                  itemId: "tfCustCode",
                  labelAlign: "right",
                  hidden: true,
                },
                {
                  xtype: "textfield",
                  itemId: "tfCustName",
                  fieldLabel: "구매처",
                  labelWidth: 40,
                  autoEl: {
                    "data-qtip": "구매처",
                  },
                  inputType: "search",
                  enableKeyEvents: true,
                  triggers: {
                    search: {
                      cls: "x-form-search-trigger",
                      handler: "onOpenWindow",
                    },
                  },
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Barcode",
                  flex: 1,
                  emptyText: "바코드 검색 [Scan 또는 직접입력 후 Enter를 누르세요]",
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  labelWidth: 70,
                  flex: 2,
                  emptyText: "계정, 품목코드, 품목명, 규격, 제조사",
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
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
      xtype: "fieldcontainer",
      fieldLabel: "",
      labelSeparator: " ",
      items: [
        {
          xtype: "button",
          itemId: "btn_LabelPrint",
          text: "라벨출력",
          ui: "btnCls_other2",
          hidden: true,
        },
        {
          xtype: "component",
          hidden: true,
          html:
            '<form id="printForm_WMA301">' +
            '<input name="FACTORY_CODE">' +
            '<input name="FAKE_INPUT_NO">' +
            '<input name="OPMAN_CODE">' +
            "</form>",
        },
      ],
    },
  ],

  items: [
    {
      xtype: "grid",
      itemId: "grid_OutExe1",
      flex: 1,
      columnLines: true,
      bind: {
        store: "{gridStore_OutExe1}",
      },
      stateful: true,
      stateId: "WMA301_VW_grid_OutExe1_v1_" + window.sessionStorage.getItem("loginFlagUser"),
      plugins: [
        {
          ptype: "gridexporter",
        },
        {
          ptype: "clipboard",
        },
      ],
      tbar: [
        {
          xtype: "textfield",
          fieldLabel: "선택된 구매처",
          name: "SELECT_CUSTOMER_NAME",
          itemId: "tf_SelectCustName",
          labelAlign: "left",
          labelSeparator: " ",
          labelWidth: 70,
          readOnly: true,
          readOnlyCls: "fieldReadOnlyCls",
          width: 220,
        },
        {
          xtype: "textfield",
          hideLabel: true,
          name: "SELECT_CUSTOMER_CODE",
          itemId: "tf_SelectCustCode",
          margin: "0 0 0 -5",
          width: 100,
          readOnly: true,
          readOnlyCls: "fieldReadOnlyCls",
          hidden: false,
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
        },
        {
          xtype: "checkcolumn",
          width: 50,
          dataIndex: "SELECT",
          text: "선택",
        },
        {
          xtype: "gridcolumn",
          text: "긴급",
          align: "center",
          dataIndex: "EMERGENCY_FLAG",
          width: 50,
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
          exportRenderer: function (value, meta, record) {
            if (value == "1") {
              value = "긴급";
            } else if (value == "0") {
              value = "";
            }
            return value;
          },
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 100,
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "DELI_FORECAST_FLAG",
          align: "center",
          width: 60,
          text: replaceLocale("납품") + "<br>" + replaceLocale("예정"),
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color:#B19CD9;border:1px solid #B19CD9;color:white;";
              value = "등록";
            } else if (value == "0") {
              // meta.tdStyle = "background-color:red;border:1px solid red;color:white;";
              value = "";
            }
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_NO",
          width: 110,
          text: "발주번호",
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          width: gColdWidth_Date,
          text: "발주일",
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "ORDER_EMP_NAME",
          width: 80,
          text: "발주<br>작성자",
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "ORDER_GBN_NAME",
          width: 60,
          text: "발주<br>구분",
        },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          align: "left",
          dataIndex: "PURCHASE_REQ_NAME",
          text: "요청자",
          hidden: false,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "CUSTOMER_CODE",
          text: "구매처코드",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ADV_PAY",
          text: "선급금",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 60,
        },
        {
          style: "text-align:center;",
          align: "center",
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
        },
        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
        },
        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
        },
        {
          dataIndex: "UNIT_NAME",
          text: "단위",
          width: 60,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
        },
        {
          width: 35,
          dataIndex: "INSPECTFLAG",
          align: "center",
          text: "검<br>사",
          renderer: function (value, meta, record) {
            if (value == "1") {
              meta.tdStyle = "background-color: #3867E8;color:#fff;";
              value = "유";
            } else if (value == "0") {
              meta.tdStyle = "background-color:red;color:#fff;";
              value = "무";
            }
            return value;
          },
        },
        {
          xtype: "datecolumn",
          style: "text-align:center;",
          align: "center",
          dataIndex: "DELIVERY_DATE",
          text: "납기일",
          format: "Y-m-d",
        },
        {
          text: "발주",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_UNIT_QTY",
              text: replaceLocale("중량") + "(kg)",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_QTY",
              text: replaceLocale("수량"),
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, "0,000.0");
              },
            },
          ],
        },
        {
          text: replaceLocale("기가입고량"),
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "FAKE_UNIT_QTY",
              text: replaceLocale("중량") + "(kg)",
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, "0,000.0");
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "FAKE_INPUT_QTY",
              text: replaceLocale("수량") + "(EA)",
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, "0,000.0");
                //                    	return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              },
            },
          ],
        },
        {
          text: replaceLocale("가입고 가능량"),
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "ENABLE_UNIT_QTY",
              text: replaceLocale("중량") + "(kg)",
              renderer: function (value, meta, record) {
                meta.tdStyle = "color:#3867E8;";
                return Ext.util.Format.number(value, "0,000.0");
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ENABLE_QTY",
              text: replaceLocale("수량") + "(EA)",
              renderer: function (value, meta, record) {
                meta.tdStyle = "color:#3867E8;";
                return Ext.util.Format.number(value, "0,000.0");
              },
            },
          ],
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NGD_QTY",
          text: "부적<br>합수량",
          hidden: true,
        },

        {
          xtype: "gridcolumn",
          dataIndex: "USE_CODE",
          text: "사용용도<br>코드",
          width: 60,
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          text: "사용<br>용도",
          width: 50,
        },
        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "WAREHOUSE_NAME",
          name: "WAREHOUSE_NAME",
          width: 90,
          text: "창고명",
        },
        {
          dataIndex: "LOT_INFO", //제조 lot 번호
          text: "제조Lot",
        },
        // {
        //   dataIndex: "LOT_SEQ",
        //   text: "LOT_SEQ", //실제로 사용하게 될 system_lot_no
        //   hidden: false,
        // },
        {
          xtype: "gridcolumn",
          style: "text-align:center;",
          dataIndex: "REMARK",
          width: 250,
          text: "비고",
        },
        {
          dataIndex: "DELI_FORECAST_NO",
          text: "납품예정번호",
          width: 120
        },
      ],
    },
    {
      layout: "center",
      style: "border-bottom:1px solid #eee;",
      bodyPadding: "5 0",
      items: [
        {
          xtype: "fieldcontainer",
          layout: "hbox",
          items: [
            {
              xtype: "button",
              itemId: "btn_MoveOutPlan",
              text: '<span style="font-size:14px;">가입고대상 적용</span>',
              ui: "btnCls_other2",
              padding: 7,
              iconCls: "x-fa fa-angle-double-down fa-2x",
            },
          ],
        },
      ],
    },

    {
      xtype: "form",
      itemId: "form_Main",
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      trackResetOnLoad: true,
      items: [
        {
          xtype: "grid",
          itemId: "grid_OutExe2",
          title: '<span style="font-weight:bold;color:#3892D4;">|</span> 가입고등록',
          columnLines: true,
          stateful: true,
          stateId: "WMA301_VW_grid_OutExe2_v1_" + window.sessionStorage.getItem("loginFlagUser"),
          flex: 1,
          bind: {
            store: "{gridStore_OutExe2}",
          },
          // viewConfig: {
          //   listeners: {
          //     refresh: function (dataview) {
          //       Ext.each(dataview.panel.columns, function (column) {
          //         column.sortable = false;
          //       });
          //     },
          //   },
          // },
          tools: [
            {
              xtype: "button",
              itemId: "btn_PrtBarcode",
              text: replaceLocale("바코드출력"),
              ui: "btnCls_other2",
              iconCls: "fas fa-barcode",
              hidden: false,
            },
            {
              xtype: "component",
              hidden: true,
              html:
                '<form id="printForm_Label_TMA301">' +
                '<input name="EMPLOYEE_NO">' +
                '<input name="CUSTOMER_NAME">' +
                "</form>",
            },
          ],
          tbar: [
            {
              xtype: "textfield",
              fieldLabel: "가입고번호",
              itemId: "tfFakeInputNo",
              name: "FAKE_INPUT_NO",
              inputType: "search",
              labelWidth: 60,
              enableKeyEvents: true,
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
              itemId: "df_FAKE_INPUT_DATE",
              name: "FAKE_INPUT_DATE",
              fieldLabel: "가입고일",
              value: new Date(),
              beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
              labelWidth: 50,
              altFormats: "Ymd",
              format: "Y-m-d",
              editable: false,
            },
            {
              xtype: "textfield",
              fieldLabel: "구매처코드_01",
              name: "CUSTOMER_CODE",
              itemId: "tfCustCode_01",
              hidden: true,
            },

            {
              xtype: "textfield",
              margin: "0 5 0 0",
              fieldLabel: "구매처",
              name: "CUSTOMER_NAME",
              itemId: "tfCustName_01",
              labelWidth: 35,
              readOnlyCls: "fieldReadOnlyCls",
              readOnly: true,

            },
            {
              xtype: "textfield",
              labelAlign: "right",
              name: "FAKE_INPUT_DATE_ORIGIN",
              itemId: "tf_FakeInputDate_Origin",
              maxWidth: 80,
              flex: 1,
              fieldLabel: "",
              labelSeparator: " ",
              labelWidth: 90,
              hidden: true,
            },
            {
              xtype: "textfield",
              name: "REG_MAN_NAME",
              margin: "0 5 0 0",
              fieldLabel: "등록자",
              labelAlign: "right",
              labelWidth: 35,
              readOnlyCls: "fieldReadOnlyCls",
              readOnly: true,
            },
            {
              xtype: "textfield",
              itemId: "tf_ClosingDate",
              maxWidth: 80,
              flex: 1,
              labelWidth: 90,
              hidden: true,
            },
            {
              xtype: "displayfield",
              itemId: "tf_Info",
              fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
            },
            {
              xtype: "tbspacer",
              flex: 1,
            },
            {
              xtype: "button",
              itemId: "btn_Manufacture",
              text: "제조업체",
              ui: "btnCls_other2",
              margin: "0 0 0 0",
              style: "float:right;",
            },
          ],
          plugins: [
            {
              ptype: "cellediting",
              clicksToEdit: 1,
            },
            {
              ptype: "gridexporter",
            },
            {
              ptype: "clipboard",
            },
          ],
          // viewConfig: {
          //   emptyText: "<center>조회내역이 없습니다.</center>",
          //   stripeRows: false,
          //   enableTextSelection: true,
          // },
          columns: [
            {
              xtype: "rownumberer",
              text: "No",
            },
            {
              xtype: "checkcolumn",
              width: 60,
              dataIndex: "PRINT_FLAG",
              text: replaceLocale("바코드") + "<br>" + replaceLocale("출력"),
            },
            {
              align: "center",
              dataIndex: "ORDER_NO",
              text: "발주번호",
              width: 100,
            },
            {
              style: "text-align:center;",
              align: "center",
              dataIndex: "ORDER_SEQNO",
              text: "발주순번",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
            },
            {
              xtype: "datecolumn",
              dataIndex: "ORDER_DATE",
              text: "발주일",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "REQ_EMP_CODE",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              style: "text-align:center;",
              align: "left",
              dataIndex: "REQ_EMP_NAME",
              text: "요청자",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_FLAG_NAME",
              text: "품목<br>계정",
              width: 50,
            },
            {
              style: "text-align:center;",
              align: "center",
              dataIndex: "MATERIAL_CODE",
              text: "품목코드",
            },
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "MATERIAL_NAME",
              text: "품목명",
            },
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "MATERIAL_SPEC",
              text: "규격",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PART_NO",
              text: "Part No",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MANUFACTORY_CUSTOMER_NAME",
              text: replaceLocale("제조업체"),

              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                itemId: "col_ManufactoryCust",
                enableKeyEvents: true,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    hideOnReadOnly: false,
                    handler: "onOpenWindow",
                  },
                },
              },
              hidden: false,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MANUFACTORY",
              text: "제조사",
            },
            {
              dataIndex: "UNIT_NAME",
              text: "단위",
              width: 60,
            },
            {
              xtype: "checkcolumn",
              style: "text-align:center;",
              width: 40,
              dataIndex: "INSPECTFLAG",
              align: "center",
              headerCheckbox: false,
              text: "검사<br>대상",
              disabled: true,
              hidden: true,
            },
            {
              text: "발주",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "ORDER_UNIT_QTY",
                  text: replaceLocale("중량") + "(kg)",
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  style: "text-align:center;",
                  align: "end",
                  dataIndex: "ORDER_QTY",
                  text: replaceLocale("수량"),
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "ORDER_UPRICE",
                  text: "발주단가",
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "ORDER_AMOUNT",
                  text: "발주액",
                  editor: null,
                },
              ],
            },
            {
              text: "가입고",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "FAKE_UNIT_QTY",
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale("중량") +
                    "(kg)",
                  cls: "editColumnCls",
                  editor: {
                    xtype: "numberfield",
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "FAKE_INPUT_QTY",
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale("가입고량"),
                  editor: {
                    xtype: "numberfield",
                  },
                  // },
                  cls: "editColumnCls",
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "FAKE_INPUT_UPRICE",
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale("가입고단가"),
                  editor: {
                    xtype: "numberfield",
                  },
                  cls: "editColumnCls",
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "FAKE_INPUT_AMOUNT",
                  text: "가입고액",
                  editor: null,
                },
              ],
            },

            {
              style: "text-align:center;",
              align: "center",
              dataIndex: "WAREHOUSE_CODE",
              text: "창고",
              width: 60,
              hidden: true,
            },
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "WAREHOUSE_NAME",
              name: "WAREHOUSE_NAME",
              width: 90,
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고명',
              editor: {
                xtype: "textfield",
                itemId: "col_warehouseName",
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
              style: "text-align:center;",
              align: "center",
              dataIndex: "WL_CODE",
              text: "LOCATION_CODE",
              menuDisabled: "false",
              sortable: false,
              hidden: true,
            },
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "WL_NAME",
              name: "LOCATION_NAME",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>저장위치',
              menuDisabled: "false",
              sortable: false,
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
              hidden: false,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "LOT_INFO",
              text: replaceLocale("제조") + "Lot",
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "IN_BOX_QTY",
              text: replaceLocale("단위포장") + "<br>" + replaceLocale("(갯수)"),
              cls: "editColumnCls",
              format: "0,000",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "OUT_BOX_QTY",
              text: replaceLocale("박스포장") + "<br>" + replaceLocale("(갯수)"),
              cls: "editColumnCls",
              format: "0,000",
            },
            {
              dataIndex: "SYSTEM_LOT_NO",
              text: "Lot No",
              hidden: true,
            },
            {
              xtype: "checkcolumn",
              width: 35,
              dataIndex: "INSPECTFLAG",
              text: replaceLocale("검") + "<br>" + replaceLocale("사"),
              hidden: true,
            },

            {
              width: 35,
              text: replaceLocale("검") + "<br>" + replaceLocale("사"),
              renderer: function (value, meta, record) {
                if (record.get("INSPECTFLAG") == "1") {
                  meta.tdStyle = "background-color: #3867E8;color:#fff;";
                  value = "유";
                } else if (record.get("INSPECTFLAG") == "0") {
                  meta.tdStyle = "background-color:red;color:#fff;";
                  value = "무";
                }
                return value;
              },
            },
            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "REMARK",
              text: "비고",
              width: 250,
              editor: {
                xtype: "textfield",
                editable: true,
                minLength: 0,
                maxLength: 100,
                selectOnfocus: true,
              },
            },

            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "CUSTOMER_NAME",
              text: "구매처",
            },

            {
              xtype: "datecolumn",
              style: "text-align:center;",
              align: "center",
              dataIndex: "DELIVERY_DATE",
              text: "납기일",
              format: "Y-m-d",
            },

            {
              style: "text-align:center;",
              align: "left",
              dataIndex: "ORDER_EMP_NAME",
              text: "발주자"
            },

            {
              xtype: "numbercolumn",
              dataIndex: "INSPECT_QTY",
              text: replaceLocale("검사량"),
            },
            {
              xtype: "numbercolumn",
              style: "text-align:center;",
              align: "end",
              dataIndex: "INPUT_QTY",
              text: replaceLocale("입고량"),
              format: "0,000.0",
            },
            {
              xtype: "checkcolumn",
              width: 40,
              dataIndex: "DELETE",
              align: "center",
              headerCheckbox: true,
              text: replaceLocale("삭제"),
              listeners: {
                headercheckchange: function (column, checked, e, eOpts) {
                  var grid = column.up("grid");
                  var store = grid.getStore();

                  store.each(function (record) {
                    if (Number(record.get("INPUT_QTY")) > 0 || Number(record.get("INSPECT_QTY")) > 0) {
                      record.set("DELETE", false);
                    } else {
                      record.set("DELETE", checked);
                    }
                  });
                },
              },
              renderer: function (value, meta, record) {
                if (Number(record.get("INPUT_QTY")) > 0 || Number(record.get("INSPECT_QTY")) > 0) {
                  meta.tdCls = "x-item-disabled";
                }
                return new Ext.ux.CheckColumn().renderer(value);
              },
            },

            {
              xtype: "gridcolumn",
              dataIndex: "PLANT_CODE",
              text: "사업장",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ORDER_NO",
              text: "T_ORDER_NO",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ORDER_HISTNO",
              text: "T_ORDER_HISTNO",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ORDER_SEQNO",
              text: "T_ORDER_SEQNO",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ITEM_CODE",
              text: "T_ITEM_CODE",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "USE_CODE",
              text: "USE_CODE",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              align: "left",
              dataIndex: "EXPIRE_DATE",
              text: "EXPIRE_DATE",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              style: "text-align:center;",
              align: "left",
              dataIndex: "MANUFACTURE_DATE",
              text: "MANUFACTURE_DATE",
              hidden: true,
            },
          ],
        },
      ],
    },
  ],
});
