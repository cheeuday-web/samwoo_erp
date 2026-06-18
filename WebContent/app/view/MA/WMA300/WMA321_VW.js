Ext.util.CSS.createStyleSheet(
  '.wma321-red-icon { color: red !important; }',
  'WMA321_STYLE'
);
Ext.define( "iPlusERP.view.MA.WMA300.WMA321_VW", {
  extend: "Ext.panel.Panel",
  xtype: "WMA321_VW",
  controller: "WMA321_CT",
  viewModel: {
    type: "WMA321_ST",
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
      title: replaceLocale( "상세검색" ),
      collapsible: true,
      layout: {
        type: "hbox",
        align: "stretch",
      },
      items: [
        {
          xtype: "fieldcontainer",
          flex: 1,
          layout: {
            type: "hbox",
            align: "stretch",
          },
          margin: "0 0 5 0",
          items: [
            {
              xtype: "button",
              itemId: "btn_SearchDate01",
              dfLink: "df_Search01",
              text: "가입고일",
              iconAlign: "right",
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
                    value: Ext.Date.add( new Date(), Ext.Date.MONTH, -1 ),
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
                    itemId: "searchProjectName",
                    emptyText: "프로젝트명",
                    autoEl: {
                      "data-qtip": "프로젝트명",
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
              xtype: "combobox",
              margin: "0 25 0 0",
              itemId: "cboFactory",
              fieldLabel: "회사명",
              displayField: "CODE_NAME",
              valueField: "CODE_ID",
              bind: {
                store: "{cboStore_Factory}",
              },
              editable: true,
              hidden: true,
            },

            {
              xtype: "textfield",
              // itemId: "tfCustName",
              name: "CUSTOMER_NAME",
              itemId: "tfSearchSallerName",
              fieldLabel: "구매처",
              emptyText: "구매처",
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
              margin: "0 25 0 0",
              fieldLabel: "구매처코드",
              itemId: "tfSearchSallerCode",
              labelAlign: "right",
              hidden: true,
            },

            {
              xtype: "textfield",
              margin: "0 25 1 0",
              fieldLabel: "담당자",
              name: "CUST_CHARGE_NAME",
              itemId: "tfCustChargeName",
              labelAlign: "right",
              labelSeparator: " ",
              labelWidth: 90,
              hidden: true,
            },
          ],
        },
        // {
        //   xtype: "tbspacer",
        //   flex: 1,
        // },
        {
          xtype: "textfield",
          itemId: "tf_Search",
          margin: "0 0 5 0",
          fieldLabel: "통합검색",
          emptyText: "프로젝트, 발주처, 구매처, 품목정보, 등록자",
          flex: 1,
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
  layout: {
    type: "vbox",
    align: "stretch",
  },
  items: [
    {
      xtype: "grid",
      itemId: "grid_OutExe1",
      flex: 0.8,
      columnLines: true,
      stateful: true,
      stateId: "WMA321_VW_grid_OutExe1_v1" + window.sessionStorage.getItem( "loginFlagUser" ),
      bind: {
        store: "{gridStore_OutExe1}",
      },
      features: [],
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
          summaryType: "sum",
          summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
            return "합계";
          },
        },

        {
          xtype: "checkcolumn",
          style: "text-align:center;",
          width: 40,
          dataIndex: "CHECK_FLAG",
          align: "center",
          headerCheckbox: true,
          text: replaceLocale( "선택" ),
          locked: true,
          listeners: {
            headercheckchange: function ( column, checked, e, eOpts ) {
              var grid = column.up( "grid" );
              var store = grid.getStore();
              var controller = grid.lookupController();

              if ( checked ) {
                var custCodeList = [];
                var firstRec = null;
                store.each( function ( record ) {
                  // 이미 입고된 항목(INPUT_VC_FLAG)은 제외하고 고유 구매처 수 카운트
                  if ( record.get( "INPUT_VC_FLAG" ) != true ) {
                    var custCode = record.get( "CUSTOMER_CODE" );
                    if ( custCodeList.indexOf( custCode ) === -1 ) {
                      custCodeList.push( custCode );
                      firstRec = record;
                    }
                  }
                } );
                // 구매처가 2개 이상인 경우
                if ( custCodeList.length > 1 ) {
                  Ext.Msg.alert( replaceLocale( "알림" ), replaceLocale( "여러 구매처를 동시에 선택할 수 없습니다." ) );

                  // 1. 헤더 체크 해제
                  column.setHeaderStatus( false );

                  // 2. 모든 레코드의 체크 해제 (이미 체크된 상태를 되돌림)
                  store.each( function ( record ) {
                    record.set( "CHECK_FLAG", false );
                  } );

                  return; // 아래 로직 실행 방지
                }

                // 구매처가 1개인 경우 세팅
                if ( custCodeList.length === 1 && firstRec ) {
                  controller.rCustCode = firstRec.get( "CUSTOMER_CODE" );
                  controller.rCustName = firstRec.get( "CUSTOMER_NAME" );
                  controller.rCustKey = firstRec.get( "CUSTOMER_KEY" );
                  controller.getView().down( "#tf_SelectCustCode" ).setValue( controller.rCustCode );
                  controller.getView().down( "#tf_SelectCustName" ).setValue( controller.rCustName );
                }
              } else {
                // 체크 해제 시 초기화 (하단 그리드에 데이터가 없을 때만)
                var outGrid = controller.getView().down( "#grid_OutExe2" );
                if ( outGrid && outGrid.getStore().getCount() === 0 ) {
                  controller.rCustCode = "";
                  controller.rCustName = "";
                  controller.rCustKey = "";
                  controller.getView().down( "#tf_SelectCustCode" ).setValue( "" );
                  controller.getView().down( "#tf_SelectCustName" ).setValue( "" );
                }
              }

              store.each( function ( record ) {
                if ( record.get( "INPUT_VC_FLAG" ) == true ) {
                  record.set( "CHECK_FLAG", false );
                } else {
                  record.set( "CHECK_FLAG", checked );
                }
              } );
            },
          },
          renderer: function ( value, meta, record, row, col ) {
            if ( record.get( "INPUT_VC_FLAG" ) == true ) {
              meta.tdCls = "x-item-disabled";
            }
            return new Ext.ux.CheckColumn().renderer( value );
          },
        },
        {
          width: 40,
          dataIndex: "INSPECTFLAG_NAME",
          text: "검<br>사",
          renderer: function ( value, meta, record ) {
            if ( record.get( "INSPECTFLAG" ) == "1" ) {
              meta.tdStyle = "background-color:#3867E8;color:white;";
              value = "유";
            } else {
              meta.tdStyle = "background-color:red;color:white;";
              value = "무";
            }
            return value;
          },
        },
        {
          dataIndex: "ORDER_NO",
          text: "발주번호",
          width: 110,
        },
        {
          xtype: "datecolumn",
          dataIndex: "ORDER_DATE",
          text: "발주일",
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: "center" },
            width: 140,
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ORDER_EMP_NAME",
          text: "발주작성자",
          exportStyle: {
            width: 140,
          },
        },

        {
          xtype: "gridcolumn",
          dataIndex: "CUSTOMER_NAME",
          text: "구매처",

          editor: {
            xtype: "textfield",
            editable: true,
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
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 50,
        },
        {
          xtype: "gridcolumn",
          align: "left",
          dataIndex: "ITEM_KIND_NAME2",
          text: "발주<br>구분",
          hidden: true,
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
          hidden: true,
        },
        {
          align: "left",
          dataIndex: "MANUFACTORY_CUSTOMER_NAME",
          text: "제조업체",
        },
        {
          dataIndex: "MANUFACTORY",
          text: "제조사",
        },
        {
          style: "text-align:center;",
          align: "center",
          dataIndex: "UNIT_NAME",
          text: "단위",
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: "발주량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "FAKE_UNIT_QTY",
          text: "가입고량(KG)",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "FAKE_INPUT_QTY",
          text: "가입고량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "GD_QTY",
          text: "합격량",
          editor: null,
          renderer: function ( value, meta, record ) {
            if ( Number( value ) > 0 ) {
              meta.tdStyle = "color : blue;font-weight: bold";
              return Ext.util.Format.number( value, "0,000.0" );
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "NGD_QTY",
          text: "불함격량",
          editor: null,
          renderer: function ( value, meta, record ) {
            if ( Number( value ) > 0 ) {
              meta.tdStyle = "color : red;font-weight: bold";
              return Ext.util.Format.number( value, "0,000.0" );
            }
          },
        },
        {
          text: "특채",
          columns: [
            {
              style: "text-align:center;",
              align: "center",
              dataIndex: "REUSE_SPECIAL_CONDITION_FLAG_NAME",
              text: replaceLocale( "구분" ),
              menuDisabled: "false",
              sortable: false,
            },
            {
              style: "text-align:center;",
              align: "center",
              dataIndex: "REUSE_SPECIAL_CONDITION_CONTENT_NAME",
              text: replaceLocale( "사유" ),
              menuDisabled: "false",
              sortable: false,
            },
          ],
        },

        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_QTY",
          text: "기입고량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ENABLE_QTY",
          text: "입고<br>가능량",
          editor: null,
          renderer: function ( value, meta, record ) {
            meta.tdStyle = "color : blue;font-weight: bold";
            return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
          },
        },
        {
          xtype: "gridcolumn",
          width: 90,
          dataIndex: "WAREHOUSE_CODE",
          text: "창고",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "WAREHOUSE_NAME",
          text: "창고",
          width: 100,
        },

        {
          dataIndex: "WL_CODE",
          text: "LOCATION_CODE",
          hidden: true,
        },
        {
          width: 80,
          dataIndex: "WL_NAME",
          name: "LOCATION_NAME",
          text: "저장위치",
          hidden: false,
        },
        {
          xtype: "gridcolumn",
          width: 50,
          dataIndex: "USE_NAME",
          text: "사용</br>용도"
        },

        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "REMARK",
          text: "비고",
        },

        {
          xtype: "gridcolumn",
          dataIndex: "INSPECT_NO",
          text: "INSPECT_NO",
          hidden: true,
        },
        {
          xtype: "datecolumn",
          width: 100,
          dataIndex: "FAKE_INPUT_DATE",
          format: "Ymd",
          text: "FAKE_INPUT_DATE",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "VIEW_LOT_NO",
          text: "제조Lot",
        },

        // {
        //   width: 80,
        //   dataIndex: "SYSTEM_LOT_NO",
        //   text: "LOT번호",
        // },
        {
          xtype: "gridcolumn",
          text: "프로젝트",
          align: "center",
          columns: [
            {
              xtype: "gridcolumn",
              dataIndex: "PROJECT_NO",
              text: "프로젝트코드",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "PROJECT_NAME",
              text: "프로젝트명",
            },
            {
              xtype: "gridcolumn",
              dataIndex: "ORDER_CUSTOMER_CODE",
              text: "발주처",
              hidden: true,
            },
            {
              xtype: "gridcolumn",
              dataIndex: "ORDER_CUSTOMER",
              align: "left",
              text: "발주처명",
            },
          ],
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
              text: '<span style="font-size:14px;">입고대상 적용</span>',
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
      itemId: "grid_OutExe2",
      title: "",
      columnLines: true,
      stateful: true,
      stateId: "WMA321_VW_grid_OutExe2_v1" + window.sessionStorage.getItem( "loginFlagUser" ),
      selModel: "cellmodel",
      bind: {
        store: "{gridStore_OutExe2}",
      },
      flex: 1,
      viewConfig: {
        emptyText: "<center>데이터가 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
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
      features: [
        {
          ftype: "summary",
          dock: "bottom",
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
                type: "vbox",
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
                      fieldLabel: "입고번호",
                      itemId: "tfInputNo",
                      name: "INPUT_NO",
                      margin: "0 5 0 0",
                      // labelWidth: 70,
                      labelWidth: 45,
                      readOnlyCls: "fieldReadOnlyCls",
                      editable: false,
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
                      itemId: "df_INPUT_DATE",
                      name: "INPUT_DATE",
                      fieldLabel: "입고일",
                      labelWidth: 45,
                      margin: "0 5 0 0",
                      value: new Date(),
                      beforeLabelTextTpl: [ '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' ],
                      altFormats: "Ymd",
                      editable: false,
                      // minValue: new Date(),
                    },
                    {
                      xtype: "textfield",
                      margin: "0 5 0 0",
                      fieldLabel: "구매처",
                      name: "CUSTOMER_NAME",
                      // itemId: "tf_CustName",
                      labelWidth: 40,
                      readOnlyCls: "fieldReadOnlyCls",
                      readOnly: true,
                    },
                    {
                      xtype: "textfield",
                      name: "CUSTOMER_CODE",
                      // itemId: "tf_CustCode",
                      // hidden: true,
                    },
                    {
                      xtype: "textfield",
                      name: "REG_MAN_NAME",

                      margin: "0 5 0 0",
                      fieldLabel: "등록자",
                      labelAlign: "right",
                      labelWidth: 35,
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                    },
                    {
                      xtype: "combobox",
                      fieldLabel: "외화통화",
                      labelWidth: 45,
                      margin: "0 5 0 0",
                      itemId: "cboCurrency",
                      name: "CURRENCY_CODE",
                      editable: false,
                      queryMode: "local",
                      displayField: "CURRENCY_NAME",
                      valueField: "CURRENCY_CODE",
                      bind: {
                        store: "{storeCombo_Currency}",
                      },
                      readOnlyCls: "fieldReadOnlyCls",
                      triggers: {
                        clear: {
                          cls: "x-form-clear-trigger",
                          hidden: true,
                          hideOnReadOnly: false,
                          handler: "onClearTrigger",
                        },
                      },
                    },
                    {
                      xtype: "numberfield",
                      fieldLabel: "환율",
                      labelWidth: 30,
                      // margin: "0 0 0 0",
                      itemId: "nf_CURRENCY_RATE",
                      name: "CURRENCY_RATE",
                      value: 0,
                      decimalPrecision: 2,
                      fieldStyle: "text-align:right;",
                      selectOnFocus: true,
                      hideTrigger: true,
                      keyNavEnabled: false,
                      mouseWheelEnabled: false,
                      readOnlyCls: "fieldReadOnlyCls",
                    },
                    {
                      xtype: "displayfield",
                      itemId: "df_Currency",
                      value:
                        '<font color="#FF696A"><i class="fa fa-info-circle" aria-hidden="true"></i> 발주일의 한국수출입은행 고시 환율을 실시간으로 취득한 결과입니다.</font>',
                      margin: "0 0 -8 25",
                      hidden: true,
                    },
                    {
                      xtype: "button",
                      itemId: "btn_CurrencyApply",
                      margin: "0 1 0 0",
                      ui: "default-small",
                      text: "적용",
                    },
                    {
                      xtype: "button",
                      itemId: "btn_CurrencyClear",
                      margin: "0 1 0 3",
                      ui: "default-small",
                      text: "초기화",
                      hidden: true,
                    },
                  ],
                },
                {
                  xtype: "fieldcontainer",
                  layout: "hbox",
                  fieldDefaults: {
                    labelWidth: 90,
                  },
                  margin: "0 0 5 0",
                  hidden: true,
                  items: [
                    // {
                    //   xtype: "textfield",
                    //   fieldLabel: "선택된 구매처",
                    //   name: "SELECT_CUSTOMER_NAME",
                    //   itemId: "tf_SelectCustName",
                    //   labelAlign: "left",
                    //   labelSeparator: " ",
                    //   labelWidth: 70,
                    //   readOnly: true,
                    //   readOnlyCls: "fieldReadOnlyCls",
                    // },
                    // {
                    //   xtype: "textfield",
                    //   fieldLabel: "&nbsp;",
                    //   labelWidth: 1,
                    //   labelSeparator: " ",
                    //   name: "SELECT_CUSTOMER_CODE",
                    //   itemId: "tf_SelectCustCode",
                    //   labelAlign: "left",
                    //   readOnly: true,
                    //   readOnlyCls: "fieldReadOnlyCls",
                    //   hidden: false,
                    // },
                    {
                      xtype: "textfield",
                      name: "INPUT_DATE_ORIGIN",
                      itemId: "tf_InputDate_Origin",
                      maxWidth: 80,
                      fieldLabel: "",
                      labelSeparator: " ",
                      labelWidth: 90,
                      // hidden: true,
                    },
                    {
                      xtype: "textfield",
                      itemId: "tf_ClosingDate",
                      maxWidth: 80,
                      fieldLabel: "",
                      labelSeparator: " ",
                      labelWidth: 90,
                      // hidden: true,
                    },
                    {
                      xtype: "displayfield",
                      itemId: "tf_Info",
                      fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
                    },
                  ]
                },
              ],
            },
            // {
            //   xtype: "fieldcontainer",
            //   layout: "hbox",
            //   fieldDefaults: {
            //     labelWidth: 90,
            //   },
            //   hidden: false,
            //   items: [
            //     {
            //       xtype: "textfield",
            //       fieldLabel: "선택된 구매처",
            //       name: "SELECT_CUSTOMER_NAME",
            //       itemId: "tf_SelectCustName",
            //       labelAlign: "right",
            //       labelSeparator: " ",
            //       readOnly: true,
            //       readOnlyCls: "fieldReadOnlyCls",
            //     },
            //     {
            //       xtype: "textfield",
            //       name: "SELECT_CUSTOMER_CODE",
            //       itemId: "tf_SelectCustCode",
            //       readOnly: true,
            //       readOnlyCls: "fieldReadOnlyCls",
            //       hidden: false,
            //     },
            //   ],
            // },
          ],
        },
      ],
      plugins: [
        {
          ptype: "cellediting",
          clicksToEdit: 1,
        },
      ],
      viewConfig: {
        emptyText: "<center>조회내역이 없습니다.</center>",
        stripeRows: false,
        enableTextSelection: true,
      },
      columns: [
        {
          xtype: "rownumberer",
          text: "No",
        },
        {
          xtype: "actioncolumn",
          text: "사급자재<br>소모처리1",
          width: 75,
          items: [
            {
              iconCls: "x-fas fa-share-square",
              getClass: function ( v, meta, record ) {
                return record.data.ACTION_VIEW_FLAG == "1" ? "x-fas fa-share-square" : "x-fas fa-share-square wma321-red-icon";
              },
              handler: "onMove_WMA321_WIN01",
              isActionDisabled: function ( view, rowIndex, colIndex, item, record ) {
                return record.data.ACTION_VIEW_FLAG == "1" ? false : true;
              },
            },
          ],
        },
        {
          xtype: "checkcolumn",
          width: 50,
          dataIndex: "INPUT_VC_FLAG",
          headerCheckbox: false,
          text: "매입<br>마감",
          disabled: true,
          hidden: true,
        },
        {
          dataIndex: "INPUT_NO",
          text: replaceLocale( "입고번호" ),
          menuDisabled: "false",
          sortable: false,
          hidden: true,
        },

        {
          xtype: "gridcolumn",
          width: 40,
          // dataIndex: "INSPECTFLAG_NAME",
          text: "검<br>사",
          align: "center",
          renderer: function ( value, meta, record ) {
            if ( record.get( "INSPECTFLAG" ) == "1" ) {
              meta.tdStyle = "background-color:#3867E8;color:white;";
              value = "유";
            } else {
              meta.tdStyle = "background-color:red;color:white;";
              value = "무";
            }
            return value;
          },
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MATERIAL_FLAG_NAME",
          text: "품목<br>계정",
          width: 50,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "ITEM_KIND_NAME2",
          text: "발주<br>구분",
          hidden: true,
          width: 50,
        },
        {
          dataIndex: "MATERIAL_CODE",
          text: replaceLocale( "품목코드" ),
        },
        {
          dataIndex: "MATERIAL_NAME",
          text: replaceLocale( "품목명" ),
        },
        // {
        //   xtype: "gridcolumn",
        //   align: "right",
        //   dataIndex: "EPOXY_THICK",
        //   text: "에폭시<br>두께",
        //   width: 60,
        //   hidden: true,
        // },
        // {
        //   xtype: "gridcolumn",
        //   align: "right",
        //   dataIndex: "DB_THICK",
        //   text: "동박<br>두께",
        //   width: 60,
        //   hidden: true,
        // },
        {
          style: "text-align:center;",
          align: "left",
          dataIndex: "MATERIAL_SPEC",
          text: replaceLocale( "규격" ),
          menuDisabled: "false",
          sortable: false,
        },
        // {
        //   xtype: "gridcolumn",
        //   dataIndex: "CUSTOMER_NAME",
        //   text: replaceLocale("구매처"),
        // },
        {
          xtype: "gridcolumn",
          dataIndex: "PART_NO",
          text: "Part No",
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY_CUSTOMER_CODE",
          text: replaceLocale( "제조업체코드" ),
          hidden: true,
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY",
          text: replaceLocale( "제조사" ),
        },
        {
          xtype: "gridcolumn",
          dataIndex: "MANUFACTORY_CUSTOMER_NAME",
          text: replaceLocale( "제조업체" ),
        },

        {
          dataIndex: "UNIT_NAME",
          text: replaceLocale( "단위" ),
          width: 50,
        },
        {
          dataIndex: "VAT_DFLAG",
          text: replaceLocale( "과세구분" ),
          hidden: true,
        },
        {
          dataIndex: "VAT_DGBN",
          text: replaceLocale( "포함여부" ),
          hidden: true,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_UNIT_QTY",
          text: "발주중량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "ORDER_QTY",
          text: "발주수량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "FAKE_INPUT_QTY",
          text: "가입고량",
          editor: null
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_UNIT_QTY",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale( "입고량(KG)" ),
          cls: "editColumnCls",
          summaryType: "sum",
          summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
            if ( value > 0 ) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
            }
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INPUT_QTY",
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale( "입고량" ),
          cls: "editColumnCls",
          summaryType: "sum",
          summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
            if ( value > 0 ) {
              metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
              return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
            }
          },
        },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "OLD_INPUT_QTY",
        //   text: "(기)입고수량",
        //   hidden: true,
        // },
        // {
        //   xtype: "numbercolumn",
        //   dataIndex: "CHA_QTY",
        //   text: "차이량",
        //   hidden: true,
        // },
        {
          xtype: "gridcolumn",
          text: "원화",
          align: "center",
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_UPRICE",
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>입고단가',
              cls: "editColumnCls",
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_AMOUNT",
              text: "입고금액",
              editor: null,
              summaryType: "sum",
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                if ( value > 0 ) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
                }
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "VALUE_ADDED_TAX",
              text: "부가세",
              editor: null,
              summaryType: "sum",
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                if ( value > 0 ) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
                }
              },
            },
          ],
        },
        {
          xtype: "gridcolumn",
          text: "외화",
          align: "center",
          hidden: false,
          columns: [
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_FUPRICE",
              text: "외화단가",
              cls: "editColumnCls",
              editor: {
                xtype: "numberfield",
                fieldStyle: "text-align:right;",
                decimalPrecision: 1,
                selectOnFocus: true,
                hideTrigger: true,
                keyNavEnabled: false,
                mouseWheelEnabled: false,
              },
            },
            {
              xtype: "numbercolumn",
              dataIndex: "INPUT_FAMT",
              text: "외화금액",
              editor: null,
              summaryType: "sum",
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                if ( value > 0 ) {
                  metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                  return value > 0 ? Ext.util.Format.number( value, "0,000.0" ) : "";
                }
              },
            },
          ],
        },
        // {
        //   xtype: "gridcolumn",
        //   style: "text-align:center;",
        //   align: "left",
        //   width: 90,
        //   dataIndex: "WAREHOUSE_CODE",
        //   text: "창고",
        //   menuDisabled: "false",
        //   sortable: false,
        //   hidden: true,
        // },
        {
          xtype: "gridcolumn",
          dataIndex: "WAREHOUSE_NAME",
          text: "창고",
          cls: "editColumnCls",
          editor: {
            xtype: "textfield",
            itemId: "col_warehouseName",
            editable: true,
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
        // {
        //   style: "text-align:center;",
        //   align: "left",
        //   dataIndex: "WL_CODE",
        //   text: "LOCATION_CODE",
        //   menuDisabled: "false",
        //   sortable: false,
        //   hidden: true,
        // },
        {
          width: 80,
          dataIndex: "WL_NAME",
          name: "LOCATION_NAME",
          // text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>저장위치',
          text: replaceLocale( '저장위치' ),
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
          xtype: "gridcolumn",
          dataIndex: "USE_NAME",
          text: "사용</br>용도",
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
        },

        {
          dataIndex: "REMARK",
          text: "비고",
          cls: "editColumnCls",
          editor: {
            xtype: "textfield",
            editable: true,
            minLength: 0,
            maxLength: 100,
            selectOnFocus: true,
          },
        },
        {
          xtype: "numbercolumn",
          dataIndex: "INSPECT_QTY",
          text: "검사수량",
          editor: null,
        },
        {
          xtype: "numbercolumn",
          dataIndex: "GD_QTY",
          text: "합격량",
          editor: null,
        },
        {
          width: 80,
          dataIndex: "VIEW_LOT_NO",
          text: "제조 LOT",
        },
        {
          xtype: "gridcolumn",
          dataIndex: "OUTPUT_REQ_NO",
          text: "후가공<br>자재출고의뢰",
        },
        {
          xtype: "checkcolumn",
          width: 40,
          dataIndex: "DELETE",
          align: "center",
          headerCheckbox: true,
          text: "삭제",
          listeners: {
            headercheckchange: function ( column, checked, e, eOpts ) {
              var grid = column.up( "grid" );
              var store = grid.getStore();

              store.each( function ( record ) {
                record.set( "DELETE", checked );
              } );
            },
          },
          renderer: function ( value, meta, record ) {

            if ( record.get( "INPUT_VC_FLAG" ) ) {
              meta.tdCls = "x-item-disabled";
            }
            // if (record.get("IMPORT_FLAG")) {
            //   meta.tdCls = "x-item-disabled";
            // }
            // meta.tdCls = "x-item-disabled";
            return new Ext.ux.CheckColumn().renderer( value );
          },
        },
      ],
    },
  ],
} );
