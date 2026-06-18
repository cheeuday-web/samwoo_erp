/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 자재출고처리
 * 파  일  명 : WMA528
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1. 2024.12.03
 *       - 수정자   : 김유진
 *       - 수정내역 : 검색어 조건 추가
 * 설      명 : 제품출고처리 viEW
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA500.WMA528", {
  extend: "Ext.panel.Panel",
  xtype: "WMA528",
  controller: "WMA528",
  viewModel: "WMA528_ST",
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
                  text: replaceLocale("불출요청일"),
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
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
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.DAY, -7),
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
                ///////////////////////////
                {
                  xtype: "button",
                  text: replaceLocale("검색어"),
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
                        itemId: "SearchMaterialCode",
                        emptyText: "품목코드",
                        autoEl: {
                          "data-qtip": "품목코드",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchMaterialName",
                        emptyText: "품목명",
                        autoEl: {
                          "data-qtip": "품목명",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchMaterialSpec",
                        emptyText: "규격",
                        autoEl: {
                          "data-qtip": "규격",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchReqDept",
                        emptyText: "요청부서",
                        autoEl: {
                          "data-qtip": "요청부서",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "searchReqEmpNM",
                        emptyText: "요청자",
                        autoEl: {
                          "data-qtip": "요청자",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchOrderNo",
                        emptyText: "수주번호",
                        autoEl: {
                          "data-qtip": "수주번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchOutputReqNo",
                        emptyText: "출고의뢰No",
                        autoEl: {
                          "data-qtip": "출고의뢰No",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchWarehouse",
                        emptyText: "의뢰창고",
                        autoEl: {
                          "data-qtip": "의뢰창고",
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
                /////////////////////////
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
                        xtype: "tagfield",
                        itemId: "cboPlant",
                        emptyText: replaceLocale("사업장"),
                        autoEl: {
                          "data-qtip": "사업장",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_Plant}",
                        },
                        publishes: "value",
                        forceSelection: true,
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
                  xtype: "combobox",
                  itemId: "cboFactory",
                  fieldLabel: replaceLocale("회사명"),
                  labelAlign: "right",
                  labelSeparator: " ",
                  labelWidth: 90,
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
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  defaults: {
                    flex: 1,
                    margin: "0 5 0 0",
                  },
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
                      xtype: "combo",
                      itemId: "combo_OutFlag",
                      fieldLabel: replaceLocale("출고상태"),
                      editable: false,
                      queryMode: "local",
                      displayField: "CODE_NAME",
                      valueField: "CODE_ID",
                      bind: {
                        store: "{cboStore_OutFlag}",
                      },
                      enableKeyEvents: true,
                      editable: false,
                      value: "0",
                      triggers: {
                        clear: {
                          cls: "x-form-clear-trigger",
                          hideOnReadOnly: false,
                          handler: "onClearTriggerClick",
                        },
                      },
                      hidden: true,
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
                  fieldLabel: replaceLocale("통합검색"),
                  emptyText: replaceLocale("품목코드, 품목명, 규격, 제조사, Part_No, 연관번호"),
                  flex: 2,
                  inputType: "search",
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
      xtype: "grid",
      itemId: "grid_01",
      flex: 0.7,
      bind: {
        store: "{store_01}",
      },
      columnLines: true,
      stateful: true,
      stateId: "WMA528_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),

      columns: [
        {
          xtype: "rownumberer",
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("선택"),
          dataIndex: "SELECT",
          locked: true,
          headerCheckbox: true,
          renderer: function (value, meta, record, row, col) {
            if (record.get("OUT_FLAG") == "1") {
              meta.tdCls = "x-item-disabled";
            }
            if (record.get("STOCK_QTY") == 0 || record.get("LOT_SEQ") == "") {
              meta.tdCls = "x-item-disabled";
            }
            return new Ext.ux.CheckColumn().renderer(value);
          },
        },
        {
          xtype: "datecolumn",
          dataIndex: "OUT_DATE",
          text: "불출요청일",
          editor: null,
        },
        {
          xtype: "datecolumn",
          dataIndex: "OUTPUT_DATE",
          text: "출고(요청)일",
          editor: null,
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          width: 90,
          align: "center",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_NAME",
          width: 150,
          text: "품목명",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_SPEC",
          width: 100,
          text: "규격",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          width: 100,
          text: "Part No",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          width: 100,
          text: "제조사",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          width: 50,
          dataIndex: "UNIT_NAME",
          text: "단위",
          align: "center",
        },
        {
          text: "저장시 재고(CNT)",
          columns: [
            {
              xtype: "numbercolumn",

              dataIndex: "NOW_QTY_CNT_01",
              text: "제품창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#ffffc8";
                return value.toLocaleString();
              },
            },
            {
              xtype: "numbercolumn",
              format: "0,000",
              dataIndex: "NOW_QTY_CNT_02",
              text: "자재창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#c8fff0";
                return value.toLocaleString();
              },
            },
          ],
        },
        {
          text: "저장시 재고(CAB)",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_QTY_CA_01",
              text: "제품창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#ffffc8";
                return value.toLocaleString();
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_QTY_CA_02",
              text: "자재창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#c8fff0";
                return value;
              },
            },
          ],
        },
        {
          text: "저장시 재고(EVC)",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_QTY_EVC_01",
              text: "제품창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#ffffc8";
                return value;
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "NOW_QTY_EVC_02",
              text: "자재창고",
              width: 105,
              editor: null,
              renderer: function (value, metaData) {
                metaData.style = "background-color:#c8fff0";
                return value;
              },
            },
          ],
        },

        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          width: 100,
          text: "요청수량",
          editor: null,
          renderer: function (value, metaData) {
            metaData.style = "font-weight:bold;";
            return value;
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "KI_OUTPUT_QTY",
          width: 100,
          text: replaceLocale("기출고수량"),
          editor: null,
          renderer: function (value, metaData) {
            metaData.style = "font-weight:bold;color:#FF66B2;";
            return value;
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "OUTPUT_QTY",
          width: 100,
          text: replaceLocale("출고수량"),
          editor: null,
          renderer: function (value, metaData) {
            metaData.style = "font-weight:bold;color:blue;";
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          width: 100,
          text: "사용용도",
          editor: null,
          // cls: "editColumnCls",
          // editor: {
          //   xtype: "textfield",
          //   itemId: "col_useName",
          //   editable: false,
          //   triggers: {
          //     search: {
          //       cls: "x-form-search-trigger",
          //       handler: "onOpenWindow",
          //     },
          //   },
          // },
          // filter: null,
        },
        {
          xtype: "gridcolumn",
          width: 120,
          dataIndex: "INPUT_WAREHOUSE_NAME",
          text: "의뢰창고",
        },
        {
          align: "center",
          dataIndex: "IN_WL_CODE",
          text: "IN_LOCATION_CODE",
          hidden: true,
        },
        {
          align: "left",
          dataIndex: "IN_WL_NAME",
          width: 100,
          name: "IN_LOCATION_NAME",
          text: "LOCATION<br>(입고)",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "OUTPUT_WAREHOUSE_NAME",
          text: "출고창고",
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
          text: "LOCATION<br>(출고)",
        },

        {
          xtype: "gridcolumn",
          dataIndex: "OUTPUT_DEPTNM",
          width: 100,
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고부서',
          cls: "editColumnCls",
          editor: {
            xtype: "textfield",
            itemId: "col_OutputDept",
            editable: false,
            triggers: {
              search: {
                cls: "x-form-search-trigger",
                handler: "onOpenWindow",
              },
            },
          },
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          width: 80,
          dataIndex: "OUTPUT_EMPNM",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고담당자',
          cls: "editColumnCls",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          width: 80,
          align: "center",
          dataIndex: "OUTPUT_DEPTNM",
          text: "요청부서",
        },
        {
          xtype: "gridcolumn",
          width: 80,
          align: "center",
          dataIndex: "ORDER_CHARGE_NAME",
          text: "요청자",
        },
        {
          text: "연관번호",
          columns: [
            {
              xtype: "gridcolumn",
              dataIndex: "OUTPUT_REQ_NO",
              width: 120,
              text: replaceLocale("자재출고") + "<br>" + replaceLocale("의뢰번호"),
            },
            // {
            //   xtype: 'gridcolumn',
            //   dataIndex: 'T_ORDER_NO_01',
            //   width: 120,
            //   text: '발주번호',
            // },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ORDER_NO",
              width: 120,
              text: "수주번호",
            },
          ],
        },
        {
          xtype: "gridcolumn",
          dataIndex: "T_ITEM_CODE",
          text: "제품코드",
          width: 100
        },
        {
          xtype: "gridcolumn",
          dataIndex: "T_ITEM_NAME",
          text: "제품명"
        },
        {
          xtype: "gridcolumn",
          width: 250,
          dataIndex: "REMARK",
          text: "비고"
        },
        {
          text: 'LOT정보',
          columns: [
            {
              dataIndex: "LOT_SEQ",
              text: "LOT번호"
            },
            {
              xtype: "numbercolumn",
              dataIndex: "STOCK_QTY",
              text: "수량"
            },
          ]
        }
      ],
      bbar: [
        {
          xtype: "displayfield",
          itemId: "dpf_Summary",
          fieldLabel: "",
          labelWidth: 0,
          value: "",
          flex: 1,
        },
      ],
    },
    {
      xtype: "splitter",
      style: "background-color:#ccc; border-color:#ccc;",
    },
    {
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      items: [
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
                  text: '<span style="font-size:14px;">출고처리대상 적용</span>',
                  ui: "btnCls_other2",
                  padding: 7,
                  iconCls: "x-fa fa-angle-double-down fa-2x",
                },
              ],
            },
          ],
        },
        {
          xtype: "grid",
          itemId: "grid_03",
          flex: 1,
          bind: {
            store: "{store_03}",
          },
          selModel: "cellmodel",
          columnLines: true,
          stateful: true,
          stateId: "WMA528_grid_03_v1" + window.sessionStorage.getItem("loginFlagUser"),
          columnSortable: true,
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
                      fieldDefaults: {
                        labelWidth: 90,
                      },
                      margin: "0 0 5 0",
                      items: [
                        {
                          xtype: "textfield",
                          fieldLabel: replaceLocale("출고처리번호"),
                          name: "OUTPUT_NO",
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
                          xtype: "datefield",
                          itemId: "dtOutputFrdate",
                          fieldLabel: replaceLocale("출고일"),
                          value: new Date(),
                          beforeLabelTextTpl: [
                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                          ],
                        },
                        {
                          xtype: "textfield",
                          fieldLabel: "구매처",
                          name: "CUSTOMER_NAME",
                          readOnly: true,
                          readOnlyCls: "fieldReadOnlyCls",
                          hidden: false,
                        },
                        {
                          xtype: "textfield",
                          name: "CUSTOMER_CODE",
                          hidden: false,
                        },
                      ],
                    },
                    {
                      xtype: "textfield",
                      labelAlign: "right",
                      name: "INPUT_DATE_ORIGIN",
                      itemId: "tf_InputDate_Origin",
                      maxWidth: 80,
                      flex: 1,
                      fieldLabel: "",
                      labelSeparator: " ",
                      labelWidth: 90,
                      hidden: true,
                    },
                    {
                      xtype: "textfield",
                      labelAlign: "right",
                      itemId: "tf_ClosingDate",
                      maxWidth: 80,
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
                      headerCheckbox: true,
                    },
                    {
                      xtype: "component",
                      hidden: true,
                      html: '<form id="print_Label_TMA528">' + '<input name="EMPLOYEE_NO">' + "</form>",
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
              text: "바코드<br>출력",
              locked: true,
              headerCheckbox: true,
            },
            {
              xtype: "checkcolumn",
              text: '대기' + '<br>' + '창고',
              dataIndex: 'WAIT_OUT_FLAG',
              locked: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "OUTPUT_NO",
              text: "출고처리번호",
              width: 100,
              hidden: true,
            },
            {
              xtype: "datecolumn",
              dataIndex: "OUT_DATE",
              text: "불출요청일",
              editor: null,
              locked: true,
            },
            {
              xtype: "datecolumn",
              dataIndex: "OUTPUT_DATE",
              text: "출고(요청)일",
              editor: null,
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_CODE",
              text: "품목코드",
              width: 90,
              align: "center",
              locked: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_NAME",
              width: 150,
              text: "품목명",
              locked: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MATERIAL_SPEC",
              width: 100,
              text: "규격",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PART_NO",
              width: 100,
              text: "Part No",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "MANUFACTORY",
              width: 100,
              text: "제조사",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              width: 50,
              dataIndex: "UNIT_NAME",
              text: "단위",
            },
            {
              text: "현재고(CNT)",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_CNT_01",
                  text: "제품창고",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#ffffc8";
                    return value.toLocaleString();
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_CNT_02",
                  text: "자재창고",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#c8fff0";
                    return value.toLocaleString();
                  },
                },
              ],
            },
            {
              text: "현재고(CAB)",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_CA_01",
                  text: "제품고량",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#ffffc8";
                    return value.toLocaleString();
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_CA_02",
                  text: "자재창고",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#c8fff0";
                    return value.toLocaleString();
                  },
                },
              ],
            },
            {
              text: "현재고(EVC)",
              columns: [
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_EVC_01",
                  text: "제품창고",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#ffffc8";
                    return value.toLocaleString();
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NOW_QTY_EVC_02",
                  text: "자재창고",
                  width: 105,
                  editor: null,
                  renderer: function (value, metaData) {
                    metaData.style = "background-color:#c8fff0";
                    return value.toLocaleString();
                  },
                },
              ],
            },
            {
              xtype: "numbercolumn",
              dataIndex: "ORDER_QTY",
              width: 100,
              text: "요청수량",
              editor: null,
            },
            {
              xtype: "numbercolumn",
              dataIndex: "OUTPUT_QTY",
              width: 100,
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + "출고수량",
              cls: "editColumnCls",
              editor: {
                xtype: 'numberfield',
              },
            },

            {
              xtype: "gridcolumn",
              dataIndex: "USE_NAME",
              width: 100,
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 사용용도',
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                itemId: "col_useName",
                editable: false,
                // fieldStyle: "background-color:#eee;",
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
              filter: null,
            },
            {
              text: "입고",
              columns: [
                {
                  dataIndex: "INPUT_WAREHOUSE_CODE",
                  text: "창고코드",
                },
                {
                  xtype: "gridcolumn",
                  width: 120,
                  dataIndex: "INPUT_WAREHOUSE_NAME",
                  text: "입고창고",
                },
                {
                  align: "center",
                  dataIndex: "IN_WL_CODE",
                  text: "IN_LOCATION_CODE",
                  hidden: true,
                },
                {
                  align: "left",
                  dataIndex: "IN_WL_NAME",
                  width: 100,
                  name: "IN_LOCATION_NAME",
                  text: "LOCATION<br>(입고)",
                },
              ],
            },
            {
              text: "출고",
              columns: [
                {
                  dataIndex: "OUTPUT_WAREHOUSE_CODE",
                  text: "창고코드",
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "OUTPUT_WAREHOUSE_NAME",
                  text: "출고창고",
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
                  text: "LOCATION<br>(출고)",
                },
                {
                  xtype: "numbercolumn",
                  width: 80,
                  dataIndex: "STOCK_QTY",
                  name: "STOCK_QTY",
                  text: "Lot 수량",
                  editor: null,
                  hidden: true,
                },
                {
                  xtype: "gridcolumn",
                  dataIndex: "LOT_SEQ",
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
              xtype: "gridcolumn",
              dataIndex: "OUTPUT_DEPTNM",
              width: 100,
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고부서',
              cls: "editColumnCls",
              editor: {
                xtype: "textfield",
                itemId: "col_OutputDept",
                editable: false,
                triggers: {
                  search: {
                    cls: "x-form-search-trigger",
                    handler: "onOpenWindow",
                  },
                },
              },
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              width: 80,
              dataIndex: "OUTPUT_EMPNM",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고담당자',
              cls: "editColumnCls",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              width: 80,
              align: "center",
              dataIndex: "OUTPUT_DEPTNM",
              text: "요청부서",
            },
            {
              xtype: "gridcolumn",
              width: 80,
              align: "center",
              dataIndex: "ORDER_CHARGE_NAME",
              text: "요청자",
            },
            {
              text: "연관번호",
              columns: [
                {
                  xtype: "gridcolumn",
                  dataIndex: "OUTPUT_REQ_NO",
                  width: 120,
                  text: replaceLocale("자재출고") + "<br>" + replaceLocale("의뢰번호"),
                  align: "center",
                },
                // {
                //   xtype: "gridcolumn",
                //   dataIndex: "T_ORDER_NO_01",
                //   text: "발주번호",
                //   width: 120,
                //   align: "center",
                // },
                {
                  xtype: "gridcolumn",
                  dataIndex: "T_ORDER_NO",
                  text: "수주번호",
                  width: 120,
                  align: "center",
                },
              ],
            },

            {
              xtype: "gridcolumn",
              dataIndex: "LOT_INFO",
              width: 120,
              text: "제조Lot",
              editor: {
                xtype: "textfield",
                selectOnFocus: true,
              },
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ITEM_CODE",
              text: "제품코드",
              width: 100,
              editor: null,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "T_ITEM_NAME",
              text: "제품명",
              editor: null,
            },
            {
              xtype: "gridcolumn",
              width: 250,
              dataIndex: "REMARK",
              text: "비고",
              editor: {
                xtype: "textfield",
                selectOnFocus: true,
              },
            },
            {
              xtype: "gridcolumn",
              align: "center",
              width: 70,
              dataIndex: "LAST_SAVE_CHARGE",
              text: "최종<br>수정자",
            },
            {
              xtype: "datecolumn",
              align: "center",
              format: "Y/m/d H:i:s",
              dataIndex: "LAST_SAVE_TIME",
              text: "최종<br>수정일",
              editor: null,
            },
            {
              xtype: "checkcolumn",
              width: 40,
              dataIndex: "DELETE_FLAG",
              align: "center",
              headerCheckbox: true,
              text: replaceLocale("삭제"),
              renderer: function (value, meta, record, row, col) {
                if (record.get("OUT_FLAG") == "0") {
                  meta.tdCls = "x-item-disabled";
                }
                if (record.get("CNFR_FLAG") == "1") {
                  meta.tdCls = "x-item-disabled";
                }
                return new Ext.ux.CheckColumn().renderer(value);
              },
            },
          ],
        },
      ],
    },
  ],
});
