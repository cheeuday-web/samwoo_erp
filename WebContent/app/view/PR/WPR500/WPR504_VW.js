/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고현황
 * 파  일  명 : WPR504_VW.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.01.02
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 생산입고현황
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR504_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR504_VW',

  controller: 'WPR504',
  viewModel: {
    type: 'WPR504',
  },

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  tbar: [
    {
      xtype: 'fieldset',
      title: replaceLocale('상세검색'),
      flex: 1,
      collapsible: true,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      items: [
        {
          xtype: 'fieldcontainer',
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: replaceLocale('생산일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: replaceLocale('기본'),
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1일'),
                        gubun: '01',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1주'),
                        gubun: '02',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1개월'),
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1년'),
                        gubun: '04',
                        handler: 'onBtn_Menu_Click',
                      },
                      { xtype: 'menuseparator' },
                      { text: replaceLocale('직접입력') },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'From',
                        // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
                        //value: new Date(),
                        width: 130,
                      },
                      {
                        xtype: 'button',
                        itemId: 'btn_Apply',
                        margin: 5,
                        gubun: '05',
                        ui: 'btnCls_other2',
                        text: replaceLocale('적용하기'),
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  itemId: 'btn_SearchDate02',
                  dfLink: 'df_Search02',
                  text: replaceLocale('입고일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: replaceLocale('기본'),
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1일'),
                        gubun: '01',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1주'),
                        gubun: '02',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1개월'),
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1년'),
                        gubun: '04',
                        handler: 'onBtn_Menu_Click',
                      },
                      { xtype: 'menuseparator' },
                      { text: replaceLocale('직접입력') },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'From',
                        width: 130,
                        padding: '5 0',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'To',
                        width: 130,
                        value: new Date(),
                      },
                      {
                        xtype: 'button',
                        itemId: 'btn_Apply',
                        margin: 5,
                        gubun: '05',
                        ui: 'btnCls_other2',
                        text: replaceLocale('적용하기'),
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  ytype: true,
                  text: replaceLocale('검색어'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'textfield',
                        itemId: 'serchCustName',
                        emptyText: replaceLocale('거래처통합검색'),
                        autoEl: {
                          'data-qtip': '거래처통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchSaleCustName',
                        emptyText: replaceLocale('품목통합검색'),
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      // { xtype: 'menuseparator' },
                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: replaceLocale('수주번호'),
                        autoEl: {
                          'data-qtip': '수주번호',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'toolbar',
                        padding: '5 0',
                        items: [
                          {
                            xtype: 'button',
                            itemId: 'btn_Search',
                            ui: 'btnCls_other2',
                            text: replaceLocale('검색'),
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_SearchReset',
                            ui: 'btnCls_other3',
                            text: replaceLocale('초기화'),
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  text: replaceLocale('선택사항'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'tagfield',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업부'),
                        inputAttrTpl: '사업부',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        editable: true,
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboStateGbn',
                        emptyText: '상태구분',
                        autoEl: {
                          'data-qtip': '상태구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_StateGbn}',
                        },
                        forceSelection: true,
                        value: '2',
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboProdGbn',
                        emptyText: '자사/외주구분',
                        autoEl: {
                          'data-qtip': '자사/외주구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_ProdGbn}',
                        },
                        forceSelection: true
                      },
                      //                                            {
                      //                                                xtype: 'tagfield',
                      //                                                itemId: 'cboOrderGbn2',
                      //                                                emptyText: replaceLocale('회계구분'),
                      //                                                autoEl: {
                      //                                                    'data-qtip': "회계구분"
                      //                                                },
                      //                                                queryMode: 'local',
                      //                                                displayField: 'CODE_NAME',
                      //                                                valueField: 'CODE_ID',
                      //                                                 bind: {
                      //                                                     store: '{storeCombo_OrderGbn}'
                      //                                                 },
                      //                                                publishes: 'value',
                      //                                                editable: true,
                      //                                                forceSelection: true,
                      //                                                filterPickList: true
                      //                                            },
                      {
                        xtype: 'toolbar',
                        padding: '5 0',
                        items: [
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionApply',
                            ui: 'btnCls_other2',
                            text: replaceLocale('적용하기'),
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionReset',
                            ui: 'btnCls_other3',
                            text: replaceLocale('초기화'),
                          },
                        ],
                      },
                    ],
                  },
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
                  flex: 1,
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
  ],

  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{gridStore_01}',
      },
      selModel: {
        type: 'spreadsheet',
        columnSelect: true,
        extensible: false,
      },
      plugins: [
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'clipboard',
        },
      ],
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columnLines: true,
      viewConfig: {
        enableTextSelection: false, // 텍스트 선택 비활성화
        preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
      },
      stateful: true,
      stateId: 'WPR504_grid_01_V1_' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
          width: 120,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('거래처'),
          width: 200,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          width: 90,
          align: 'center',
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_NAME',
          text: replaceLocale('품목명'),
          width: 150,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: 100,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('수주량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          editor: null,
          renderer: 'onRenderer_number',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('공정생산품'),
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_CODE',
              text: replaceLocale('품목코드'),
              align: 'center',
              width: 75,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_NAME',
              text: replaceLocale('품목명'),
              renderer: function (value, meta) {
                meta.tdStyle = 'font-weight:bold;';
                return value;
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_SPEC',
              text: replaceLocale('규격'),
              renderer: function (value, meta) {
                meta.tdStyle = 'font-weight:bold;';
                return value;
              },
            }
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'WORK_QTY',
          text: replaceLocale('생산계획량'),
          editor: null,
          renderer: 'onRenderer_number',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'LOT_CNT',
          text: replaceLocale('생산량'),
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },

        {
          xtype: 'numbercolumn',
          dataIndex: 'INPUT_QTY',
          text: replaceLocale('입고량'),
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INPUT_AMT',
          text: replaceLocale('입고금액'),
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SYSTEM_LOT_NO',
          text: replaceLocale('Lot No'),

        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INPUT_DATE',
          text: replaceLocale('입고일'),
          editor: null,
        },
        {
          dataIndex: 'INPUT_WAREHOUSE_NAME',
          text: replaceLocale('입고창고'),
        },
        {
          dataIndex: 'INPUT_CHARGE_NAME',
          text: replaceLocale('입고자'),
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('검사정보'),
          columns: [
            {
              xtype: 'datecolumn',
              dataIndex: 'INSPECT_REQ_DATE',
              text: replaceLocale('검사의뢰일'),
              width: 90,
              editor: null,
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'INSPECT_DATE',
              text: replaceLocale('검사일'),
              width: 90,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INSPECT_QTY',
              text: replaceLocale('검사수량'),
              editor: null,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INSPECT_GD_QTY',
              text: replaceLocale('양품수량'),
              width: 80,
              format: '0,000.0',
              editor: null,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INSPECT_NGD_QTY',
              text: replaceLocale('불량수량'),
              width: 80,
              format: '0,000.0',
              editor: null,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                if (value > 0) {
                  metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                }
              },
            },

            {
              xtype: 'gridcolumn',
              dataIndex: 'INSPECT_CHARGE_NAME',
              text: replaceLocale('검사자'),
              align: 'center',
              width: 80,
            },

          ],
        },

        {
          xtype: 'actioncolumn',
          text: replaceLocale('화면') + '<br>' + replaceLocale('이동'),
          width: 50,
          items: [
            {
              iconCls: 'fas fa-sign-in-alt',
              handler: 'onMoveWPR506',
            },
          ],
        },
      ],
    },
  ],
});
