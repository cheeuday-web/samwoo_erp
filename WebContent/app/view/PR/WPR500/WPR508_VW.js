/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적집계
 * 파  일  명 : WPR508_VW
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.07
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2020.01.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산입고집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR508_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR508_VW',

  controller: 'WPR508',
  viewModel: {
    type: 'WPR508',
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
                  xtype: 'fieldcontainer',
                  margin: '0 25 1 0',
                  itemId: 'search_year',
                  layout: 'hbox',
                  fieldLabel: '조회년도',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 90,
                  width: 200,
                  items: [
                    {
                      xtype: 'button',
                      itemId: 'btn_ArrowLeft',
                      iconCls: 'x-fa fa-angle-left fa-2x',
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_year',
                      fieldStyle: 'text-align:center;',
                      format: 'Y',
                      width: 50,
                      margin: '0 5 0 5',
                      value: new Date(),
                      editable: false,
                      readOnly: true,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_ArrowRight',
                      iconCls: 'x-fa fa-angle-right fa-2x',
                    },
                  ],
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
                        itemId: 'serchSaleCustName',
                        emptyText: replaceLocale('품목통합검색'),
                        autoEl: {
                          'data-qtip': '품목통합검색',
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
                        filterPickList: true,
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
      bind: {
        store: '{gridStore_01}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR508_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          locked: true,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return '합계';
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_NAME',
          text: replaceLocale('품목명'),
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PART_NO',
          text: replaceLocale('Part No'),
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
          locked: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'TOTAL_QTY',
          text: replaceLocale('합계 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'Q1_QTY',
          text: replaceLocale('1Q 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'Q2_QTY',
          text: '2Q 수량',
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'Q3_QTY',
          text: replaceLocale('3Q 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'Q4_QTY',
          text: replaceLocale('4Q 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH1_QTY',
          text: replaceLocale('1월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH2_QTY',
          text: replaceLocale('2월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH3_QTY',
          text: replaceLocale('3월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH4_QTY',
          text: replaceLocale('4월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH5_QTY',
          text: replaceLocale('5월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH6_QTY',
          text: replaceLocale('6월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH7_QTY',
          text: replaceLocale('7월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH8_QTY',
          text: replaceLocale('8월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH9_QTY',
          text: replaceLocale('9월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH10_QTY',
          text: replaceLocale('10월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH11_QTY',
          text: replaceLocale('11월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'MONTH12_QTY',
          text: replaceLocale('12월 수량'),
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
          },
        },
      ],
    },
  ],
});
