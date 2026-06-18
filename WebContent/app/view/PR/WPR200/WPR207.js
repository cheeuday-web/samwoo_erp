/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주가입고현황
 * 파  일  명 : WPR207
 * 작  성  자 : 김기형
 * 작  성  일 : 2024.11.19
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주가입고현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR207', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR207',

  controller: 'WPR207',
  viewModel: {
    type: 'WPR207',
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
                  text: '가입고일',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: '기본',
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                      { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                      {
                        text: '1개월',
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                      { xtype: 'menuseparator' },
                      { text: '직접입력' },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'From',
                        padding: '5 0',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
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
                        text: '적용하기',
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  ytype: true,
                  text: '검색어',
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
                        itemId: 'txtSearch1',
                        emptyText: '외주처 통합검색',
                        autoEl: {
                          'data-qtip': '외주처통합검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch5',
                        emptyText: '품목 통합검색',
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch2',
                        emptyText: '발주번호',
                        autoEl: {
                          'data-qtip': '발주번호검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch3',
                        emptyText: '가입고번호',
                        autoEl: {
                          'data-qtip': '가입고번호검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch4',
                        emptyText: '수주번호',
                        autoEl: {
                          'data-qtip': '수주번호검색',
                        },
                        inputType: 'search',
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
                            text: '검색',
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_SearchReset',
                            ui: 'btnCls_other3',
                            text: '초기화',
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
                        xtype: 'combobox',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업장'),
                        inputAttrTpl: '사업장',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        editable: true,
                        forceSelection: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cbo_MaterialFlag',
                        emptyText: replaceLocale('품목계정'),
                        inputAttrTpl: '품목계정',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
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
      title: replaceLocale('외주가입고현황'),
      itemId: 'gridOutOrder',
      flex: 1,
      bind: {
        store: '{gridStoreOutOrder}',
      },
      stateful: true,
      stateId:
        'WPR207_gridOutOrder_' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columns: [
        {
          text: replaceLocale('No'),
          dataIndex: 'ROW_NO',
          width: 50,
          align: 'center',
          summaryRenderer: function () {
            return replaceLocale('합계');
          },
          renderer: function (value, meta, record, rowIndex) {
            record.data.ROW_NO = rowIndex + 1;
            return rowIndex + 1;
          },
          exportRenderer: function (value, meta, record, rowIndex) {
            return rowIndex + 1;
          },
        },
        {
          dataIndex: 'INPUT_NO',
          text: replaceLocale('가입고번호'),
          width: 110,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INPUT_DATE',
          text: replaceLocale('가입고일'),
        },
        {
          dataIndex: 'PLANT_NAME',
          text: replaceLocale('사업장'),
          align: 'center',
        },
        {
          dataIndex: 'OUTORDER_NO',
          text: replaceLocale('발주번호'),
          width: 110,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('발주일'),
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('외주처'),
          width: 200,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'FAKE_INPUT_CLOSING_FLAG',
          text: replaceLocale('가입고마감'),
          disabled: true,
          width: 110,
          // renderer: function (
          //   value,
          //   metaData,
          //   record,
          //   rowIndex,
          //   colIndex,
          //   store
          // ) {
          //   return (
          //     '<input type="checkbox" ' +
          //     (value ? 'checked' : '') +
          //     ' disabled>'
          //   );
          // },
        },
        {
          dataIndex: 'MATERIAL_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('외주품목명'),
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('외주품규격'),
        },
        {
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
        },
        {
          dataIndex: 'PART_NO',
          text: replaceLocale('Part No'),
        },
        {
          dataIndex: 'UNIT_NAME',
          text: replaceLocale('단위'),
          align: 'center',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('발주량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INPUT_QTY',
          text: replaceLocale('가입고량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INPUT_UPRICE',
          text: replaceLocale('단가'),
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INPUT_AMOUNT',
          text: replaceLocale('금액'),
          summaryType: 'sum',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
        },
        {
          text: replaceLocale('품질'),
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'INSPECT_QTY',
              text: replaceLocale('검사량'),
              renderer: function (value, meta, record) {
                return value;
              },
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000.###');
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'GD_QTY',
              text: replaceLocale('합격량'),
              renderer: function (value, meta, record) {
                meta.tdStyle = 'color: blue;';
                return value;
              },
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return (
                  '<span style="color: blue;">' +
                  Ext.util.Format.number(value, '0,000.###') +
                  '</span>'
                );
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NGD_QTY',
              text: replaceLocale('불합격량'),
              renderer: function (value, meta, record) {
                meta.tdStyle = 'color: red;';
                return value;
              },
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return (
                  '<span style="color: red;">' +
                  Ext.util.Format.number(value, '0,000.###') +
                  '</span>'
                );
              },
            },
            {
              dataIndex: 'INSPECT_REG_NAME',
              align: 'center',
              text: replaceLocale('검사자'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'INSPECT_REG_TIME',
              text: replaceLocale('검사시간'),
              width: 125,
              format: 'Y/m/d H:i',
            },
          ],
        },
        {
          dataIndex: 'LOT_INFO',
          text: replaceLocale('Lot No'),
        },
        {
          dataIndex: 'BIGO',
          text: replaceLocale('비고'),
        },
        {
          dataIndex: 'ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
        },
      ],
    },
  ],
});
