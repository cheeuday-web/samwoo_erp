/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주발주현황
 * 파  일  명 : WPR205
 * 작  성  자 : 김기형
 * 작  성  일 : 2024.11.18
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주발주현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR205', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR205',

  controller: 'WPR205',
  viewModel: {
    type: 'WPR205',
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
                  text: '발주일',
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
                        emptyText: '품목통합검색',
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch2',
                        emptyText: '외주처검색',
                        autoEl: {
                          'data-qtip': '외주처검색',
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
      title: replaceLocale('외주발주현황'),
      itemId: 'gridOutOrder',
      flex: 1,
      bind: {
        store: '{gridStoreOutOrder}',
      },
      stateful: true,
      stateId:
        'WPR205_gridOutOrder_' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          dataIndex: 'OUTORDER_NO',
          text: replaceLocale('발주번호'),
          width: 110,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('발주일'),
        },
        {
          dataIndex: 'PLANT_NAME',
          text: replaceLocale('사업장'),
          align: 'center',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'OUT_DATE',
          text: replaceLocale('불출요청일'),
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('외주처'),
          width: 200,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'OUT_SOURCING_ORDER_CLOSING_FLAG',
          text: replaceLocale('발주마감'),
          disabled: true,
          width: 80,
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
          dataIndex: 'SAFE_INVOICE',
          text: replaceLocale('안전재고량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'DIRECT_ORDER_QTY',
          text: replaceLocale('작업지시량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('발주량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'FAKE_INPUT_QTY',
          text: replaceLocale('가입고량'),
          summaryType: 'sum',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_UPRICE',
          text: replaceLocale('발주단가'),
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_AMOUNT',
          text: replaceLocale('발주금액'),
          summaryType: 'sum',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
        },
        {
          text: replaceLocale('사급출고'),
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'SUM_OUTPUT_QTY',
              text: replaceLocale('출고수량계'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'FIRST_OUTPUT_DATE',
              text: replaceLocale('최초출고일'),
            },
          ],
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
