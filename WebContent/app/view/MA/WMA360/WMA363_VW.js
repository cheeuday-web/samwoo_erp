/***************************************************************************
 * 프로그램명 : 구매관리 > 자재입고관리 > 매입마감처리
 * 파  일  명 : WMA363_VW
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
Ext.define("iPlusERP.view.MA.WMA360.WMA363_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA363_VW",

  controller: "WMA363_CT",
  viewModel: {
    type: "WMA363_ST",
  },

  layout: {
    type: "border",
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
                  text: replaceLocale("입고일"),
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
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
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
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "combobox",
                        itemId: "cboFactory",
                        emptyText: "회사명",
                        autoEl: {
                          "data-qtip": "회사명",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStore_Factory}",
                        },
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cboInputRegType",
                        emptyText: "조회구분",
                        autoEl: {
                          "data-qtip": "조회구분",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStore_InputRegType}",
                        },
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
                  defaults: {
                    flex: 1,
                    margin: "0 5 0 0",
                  },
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
                          xtype: "textfield",
                          margin: "0 25 0 0",
                          fieldLabel: "구매처코드",
                          name: "CUSTOMER_CODE",
                          itemId: "tfSallerCode",
                          labelAlign: "right",
                          labelSeparator: " ",
                          labelWidth: 90,
                          hidden: true,
                        },

                        {
                          xtype: "textfield",
                          itemId: "tfSallerName",
                          name: "CUSTOMER_NAME",
                          emptyText: "구매처",
                          // fieldLabel: replaceLocale('구매처'),
                          autoEl: {
                            "data-qtip": "구매처",
                          },
                          inputType: "search",
                          enableKeyEvents: true,
                          triggers: {
                            search: {
                              cls: "x-form-search-trigger",
                              hideOnReadOnly: false,
                              handler: "onOpenWindow",
                            },
                          },
                        },
                      ],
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
                      xtype: "fieldcontainer",
                      layout: "hbox",
                      defaults: {
                        flex: 1,
                        margin: "0 5 0 0",
                      },
                      items: [
                        {
                          xtype: "fieldcontainer",
                          layout: {
                            type: "hbox",
                            align: "stertch",
                          },
                          fieldLabel: "마감월",
                          items: [
                            {
                              xtype: "button",
                              itemId: "btn_ArrowLeft",
                              iconCls: "x-fa fa-angle-left fa-2x",
                            },
                            {
                              xtype: "datefield",
                              itemId: "df_Search_Month",
                              width: 120,
                              format: "Y/m",
                              fieldStyle: "text-align:center;",
                              value: new Date(),
                              readOnlyCls: "fieldReadOnlyCls",
                              readOnly: true,
                              editable: false,
                            },
                            {
                              xtype: "button",
                              itemId: "btn_ArrowRight",
                              iconCls: "x-fa fa-angle-right fa-2x",
                            },
                          ],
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
                  fieldLabel: "품목통합검색",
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
      xtype: "gridpanel",
      itemId: "grid_02",
      region: "west",
      split: true,
      width: 540,
      maxWidth: 540,
      columnLines: true,
      bind: {
        store: "{store_02}",
      },
      viewConfig: {
        enableTextSelection: true,
        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
        // overItemCls: 'row-over-color-none',
      },
      features: [
        {
          ftype: "summary",
          dock: "bottom",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
            return "합계";
          },
        },
        {
          align: "center",
          width: 100,
          dataIndex: "CUSTOMER_CODE",
          text: "고객사코드",
          hidden: true,
        },
        {
          dataIndex: "CUSTOMER_NAME",
          text: "매입처",
          width: 100,
          // renderer: function (value, meta, record) {
          //   if (Number(value) != 0) {
          //     meta.tdStyle = "font-weight:bold;";
          //     return value;
          //   }
          // },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_CNT",
          width: 60,
          format: "0,000",
          text: "입고건",
          renderer: function (value, meta, record) {
            if (Number(value) != 0) {
              meta.tdStyle = "font-weight:bold;";
              return value;
            }
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_AMOUNT",
          text: "입고금액",
          // renderer: function (value, meta, record) {
          //   if (Number(value) != 0) {
          //     meta.tdStyle = "font-weight:bold;";
          //     return value;
          //   }
          // },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SETTLE_CNT",
          width: 60,
          format: "0,000",
          text: "해당월<br>마감건",
          renderer: function (value, meta, record) {
            if (Number(value) != 0) {
              meta.tdStyle = "color:blue;font-weight:bold;";
              return value;
            }
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "SETTLE_AMOUNT",
          text: "해당월<br>마감금액",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          text: "미<br>마감건",
          dataIndex: "STATUS",
          width: 60,
          renderer: function (value, meta, record) {
            if (value == 0) {
              value = "";
            } else if (value != 0) {
              meta.tdStyle = "color:red;font-weight:bold";
            }
            return value;
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
            }
          },
        },
      ],
    },
    {
      xtype: "gridpanel",
      itemId: "grid_01",
      flex: 3,
      region: "center",
      columnLines: true,
      bind: {
        store: "{store_01}",
      },
      plugins: [
        {
          ptype: "cellediting",
          clicksToEdit: 1,
        },
        {
          ptype: "gridexporter",
        },
        {
          ptype: "gridfilters",
        },
      ],

      viewConfig: {
        emptyText: "<center>조회내역이 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
      },
      features: [
        {
          ftype: "summary",
          dock: "bottom",
        },
      ],
      columns: [
        {
          xtype: "rownumberer",
          // locked: true,
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex) {
            return "합계";
          },
        },

        {
          xtype: "checkcolumn",
          width: 40,
          dataIndex: "CHECK_FLAG",
          headerCheckbox: true,
          text: "선택",
          locked: true,
        },

        // {
        //   xtype: "checkcolumn",
        //   width: 50,
        //   dataIndex: "INPUT_CLOSING_FLAG",
        //   text: "매입<br>마감<br>여부",
        //   locked: true,
        //   listeners: {
        //     beforeedit: function (editor, context) {
        //       return false;
        //     },
        //   },
        // },
        {
          xtype: "gridcolumn",
          width: 50,
          dataIndex: "INPUT_CLOSING_FLAG",
          text: "매입<br>마감<br>여부",
          align: "center",
          locked: true,
          renderer: function (value, meta, record) {
            if (value == "0") {
              // meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
              meta.tdStyle = "background-color:red;color:#fff;";
              value = "X";
            } else if (value == "1") {
              // meta.tdStyle = "border:1px solid #81c147;color:#81c147;font-weight: bold;";
              meta.tdStyle = "background-color:#81c147;color:white;font-weight:bold;";
              // value = "✔";
              value = "✓";
            }
            return value;
          },
        },
        {
          xtype: "checkcolumn",
          width: 50,
          dataIndex: "INPUT_VC_FLAG",
          align: "center",
          text: "매입<br>전표<br>처리",
          // locked: true,
          hidden: true,
        },
        {
          xtype: "datecolumn",
          dataIndex: "VC_REQ_MONTH",
          text: "매입<br>마감월",
          format: "Y/m",
          width: 80,
          editor: {
            xtype: "datefield",
            format: "Y/m",
            editable: false, // 키보드 입력 방지 (달력만 사용 가능)
          },
          hidden: true,
        },
        {
          xtype: "datecolumn",
          dataIndex: "VC_REQ_DATE",
          text: "매입<br>마감일",
          cls: "editColumnCls",
          width: 85,
          editor: {
            xtype: "datefield",
            editable: false, // 키보드 입력 방지 (달력만 사용 가능)
          },
          locked: true,
        },
        {
          xtype: "datecolumn",
          dataIndex: "INPUT_DATE",
          text: "입고일자",
          editor: null,
          locked: true,
        },
        {
          align: "center",
          dataIndex: "INPUT_NO",
          text: "입고번호",
          width: 100,
          locked: true,
        },
        {
          align: "center",
          dataIndex: "SYSTEM_LOT_NO",
          text: "시스템<br>LOT번호",
          hidden: true,
        },
        {
          dataIndex: "ORDER_GBN_CODE",
          width: 65,
          cls: "editColumnCls",
          text:
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
            replaceLocale("발주") +
            "<br>" +
            replaceLocale("구분"),
          editor: {
            xtype: "combo",
            queryMode: "local",
            displayField: "GBN_NAME",
            valueField: "GBN_CODE",
            allowBlank: false,
            editable: false,
            bind: {
              store: "{GridCboStore_OrderGBN}",
            },
          },
          filter: null,
          renderer: "onRenderer_OrderGBN",
          locked: true,
        },
        //                {
        //                	xtype: 'gridcolumn',
        //                    style: 'text-align:center;',
        //                    dataIndex: 'ORDER_GBN_NAME',
        //                    width: 60,
        //                    align: 'center',
        //                    text: '발주<br>구분',
        //                    renderer: 'onRenderer',
        //                },
        {
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 65,
          renderer: "onRenderer",
          locked: true,
        },
        {
          align: "center",
          dataIndex: "MATERIAL_CODE",
          text: "품목코드",
          width: 75,
          renderer: "onRenderer",
          locked: true,
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: "품목명",
          width: 150,
          renderer: "onRenderer",
          locked: true,
        },
        {
          dataIndex: "MATERIAL_SPEC",
          text: "규격",
          width: 150,
          renderer: "onRenderer",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
          renderer: "onRenderer",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: "제조사",
        },
        {
          align: "center",
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_QTY",
          text: "입고수량",
          width: 120,
          editor: null,
          renderer: function (value, meta, record) {
            if (Number(value) != 0) {
              return value != 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              // metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              metaData.style = "color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },

        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_UPRICE",
          text: "입고단가",
          width: 120,
          cls: "editColumnCls",
          editor: {
            xtype: "numberfield",
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_AMOUNT",
          text: "입고금액",
          editor: null,
          width: 120,
          style: "font-weight: bold;",
          summaryType: "sum",
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = "color:#32404E";
              // metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
            }
          },
        },
        {
          align: "center",
          width: 90,
          dataIndex: "WAREHOUSE_CODE",
          text: "창고",
          hidden: true,
        },
        {
          dataIndex: "WAREHOUSE_NAME",
          text: "창고",
          width: 90,
        },

        {
          dataIndex: "WL_CODE",
          text: "LOCATION_CODE",
          hidden: true,
        },
        {
          width: 120,
          dataIndex: "WL_NAME",
          name: "LOCATION_NAME",
          text: "LOCATION",
          hidden: false,
        },
        {
          dataIndex: "REQ_EMP_NAME",
          text: "요청자",
          width: 90,
          align: "center",
        },
        {
          dataIndex: "REQ_DEPT_NAME",
          text: "요청부서",
        },
        {
          width: 50,
          dataIndex: "USE_NAME",
          text: "사용</br>용도",
        },
        {
          xtype: "gridcolumn",
          align: "center",
          dataIndex: "VIEW_LOT_NO",
          text: "LOT번호",
          editor: {
            xtype: "textfield",
            editable: true,
            minLength: 0,
            maxLength: 50,
            selectOnFocus: true,
          },
          filter: null,
          hidden: true,
        },
        {
          align: "center",
          dataIndex: "INSPECT_NO",
          text: "INSPECT_NO",
          hidden: true,
        },
        {
          text: "비고",
          align: "center",
          columns: [
            {
              width: 200,
              dataIndex: "BIGO_TMA104",
              text: "구매요청",
            },
            {
              width: 200,
              dataIndex: "BIGO_TMA103A",
              text: "구매확정",
            },
            {
              width: 200,
              dataIndex: "BIGO_TMA108",
              text: "발주",
            },
          ],
        },
      ],
    },
  ],
});
