/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적등록  
 * 파  일  명 : WPR501_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.02
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산실적등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR503_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR503_VW',

  controller: 'WPR503',
  viewModel: {
    type: 'WPR503',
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
      width: '100%',
      title: replaceLocale('상세검색'),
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
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: replaceLocale('작업지시일'),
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
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
                        value: new Date(),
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
                  text: replaceLocale('생산실적일'),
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
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'To',
                        value: new Date(),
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
                      { xtype: 'menuseparator' },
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
                        value: ['001', '002', '003'],
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'searchWorkName',
                        emptyText: replaceLocale('공정'),
                        autoEl: {
                          'data-qtip': '공정',
                        },
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        //readOnly: true,
                        //editable: false,
                        //readOnlyCls: 'fieldReadOnlyCls',
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            hideOnReadOnly: false,
                            handler: 'onOpenWindow',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hidden: true,
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'searchWorkCode',
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        // allowBlank: false,
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboStateGbn',
                        emptyText: replaceLocale('상태구분'),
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
                        value: '3',
                      },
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
      padding: '0 10 0 10',
      title: replaceLocale('생산실적현황'),
      columnLines: true,
      bind: {
        store: '{gridStore_01}',
      },
      columnLines: true,
      stateful: true,
      stateId:
        'WPR503_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      enableLocking: true,
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
          width: 110,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PROD_END_FLAG_NAME',
          text: replaceLocale('생산') + '<br>' + replaceLocale('상태'),
          align: 'center',
          width: 50,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GEN_GBN',
          text: replaceLocale('구분1'),
          align: 'center',
          width: 50,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GBN_NAME',
          text: replaceLocale('구분2'),
          align: 'center',
          width: 50,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'STATUS_GBN_NAME',
          text: replaceLocale('상태'),
          align: 'center',
          width: 50,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('수주일'),
          width: 90,
          format: 'Y-m-d',
          editor: null,
          renderer: 'onRenderer_date_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SALE_OVERSEA_NAME',
          text: replaceLocale('국내') + '<br>' + replaceLocale('수출'),
          align: 'center',
          width: 50,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('거래처'),
          width: 120,
          renderer: 'onRenderer_merge',
        },
        {
          xtype: 'gridcolumn',
          text: '완제품정보',
          align: 'center',
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              text: replaceLocale('품목코드'),
              width: 80,
              align: 'center',
              renderer: 'onRenderer_merge',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              width: 150,
              text: replaceLocale('품목명'),
              renderer: 'onRenderer_merge',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              width: 90,
              text: replaceLocale('규격'),
              renderer: 'onRenderer_merge',
            },
          ],
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          dataIndex: 'DIVIDED',
          editor: null,
          width: 50,
          readOnly: true,
          disabled: true,
          listeners: {
            beforecheckchange: function (
              checkColumn,
              rowIndex,
              checked,
              record,
              eOpts
            ) {
              var store = checkColumn.up('MERGE_KEY').getStore();
              var groupValue = record.get('MERGE_KEY');

              // 같은 그룹의 모든 행을 변경
              store.each(function (rec) {
                if (rec.get('MERGE_KEY') === groupValue) {
                  rec.set('checked', checked);
                }
              });

              return false; // 기본 체크박스 변경 이벤트 중지 (직접 처리했으므로)
            },
          },
          //   renderer: function (
          //     value,
          //     metaData,
          //     record,
          //     rowIndex,
          //     colIndex,
          //     store
          //   ) {
          //     if (rowIndex > 0) {
          //       var prevRecord = store.getAt(rowIndex - 1);
          //       if (
          //         prevRecord &&
          //         prevRecord.get('MERGE_KEY') === record.get('MERGE_KEY')
          //       ) {
          //         metaData.tdCls = 'merged-cell'; // CSS로 숨김 처리
          //         return '';
          //       }
          //     }
          //     return (
          //       '<input type="checkbox" ' +
          //       (value ? 'checked' : '') +
          //       ' disabled>'
          //     );
          //   },
          // renderer: 'onRenderer_merge'
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('수주량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          renderer: 'onRenderer_number_merge',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
          width: 90,
          format: 'Y-m-d',
          renderer: 'onRenderer_date_merge',
        },
        {
          xtype: 'gridcolumn',
          text: '공정품목정보',
          align: 'center',
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'ITEM_CODE',
              text: replaceLocale('품목코드'),
              width: 80,
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ITEM_NAME',
              width: 150,
              text: replaceLocale('품목명'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ITEM_SPEC',
              text: replaceLocale('품목규격'),
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'DIRECT_ORDER_QTY',
          text: replaceLocale('작업지시량'),
          align: 'end',
          width: 90,
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          }
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PROD_RESULT_DATE',
          text: replaceLocale('생산일'),
          width: 90,
          format: 'Y-m-d',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WORK_NAME',
          text: replaceLocale('공정명'),
          width: 100,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_QTY',
          text: replaceLocale('생산량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          }
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'FLAW_QTY',
          text: replaceLocale('검사합격량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          }
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'OUT_SOURCING_FLAG',
          text: replaceLocale('외주') + '<br>' + replaceLocale('공정'),
          align: 'center',
          width: 50,
          editor: null,
          disabled: true,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
          //   renderer: function (
          //     value,
          //     metaData,
          //     record,
          //     rowIndex,
          //     colIndex,
          //     store
          //   ) {
          //     return (
          //       '<input type="checkbox" ' +
          //       (value ? 'checked' : '') +
          //       ' disabled>'
          //     );
          //   },
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'LAST_WORK_FLAG',
          text: replaceLocale('최종') + '<br>' + replaceLocale('공정'),
          align: 'center',
          width: 50,
          editor: null,
          disabled: true,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },

          //   renderer: function (
          //     value,
          //     metaData,
          //     record,
          //     rowIndex,
          //     colIndex,
          //     store
          //   ) {
          //     return (
          //       '<input type="checkbox" ' +
          //       (value ? 'checked' : '') +
          //       ' disabled>'
          //     );
          //   },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_EXISTS_FLAG',
          text: replaceLocale('투입') + '<br>' + replaceLocale('자재'),
          align: 'center',
          width: 50,
          editor: null,
          renderer: function (value) {
            if (value == 1) {
              return '<span style="color:green;font-weight:bold;font-size:16px;">V</span>';
            } else {
              return '<span style="color:red;font-weight:bold;font-size:16px;">X</span>';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INPUT_FLAG',
          text: replaceLocale('투입') + '<br>' + replaceLocale('여부'),
          align: 'center',
          width: 50,
          editor: null,
          renderer: function (value) {
            if (value == 1) {
              return '<span style="color:green;font-weight:bold;font-size:16px;">V</span>';
            } else {
              return '<span style="color:red;font-weight:bold;font-size:16px;">X</span>';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('참고사항'),
          width: 200,
          dataIndex: 'BIGO',
        },
      ],
    },
  ],
});
