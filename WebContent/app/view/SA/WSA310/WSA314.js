Ext.define('iPlusERP.view.SA.WSA310.WSA314', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA314',

  controller: 'WSA314',
  viewModel: 'WSA314',

  prevDate:'',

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
      flex: 1,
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
                  text: replaceLocale('선택사항'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'tagfield',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn',
                        emptyText: replaceLocale('수주구분'),
                        autoEl: {
                          'data-qtip': replaceLocale('수주구분'),
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderGbn}',
                        },
                        // value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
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
      xtype: 'tabpanel',
      flex: 1,
      tbar: [
        {
          xtype: 'datefield',
          itemId: 'df_fieldDate',
          width: 75,
          format: 'Y.m',
          fieldStyle: 'font-weight:bold;text-align:center;',
          margin: '0 1 0 0',
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          value: new Date(),
        },
        {
          xtype: 'textfield',
          itemId: 'df_FromTo',
          width: 110,
          fieldStyle: 'font-weight:bold;text-align:center;',
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
        },
        {
          xtype: 'segmentedbutton',
          itemId: 'segBtn_01',
          allowToggle: false,
          items: [
            {
              text: replaceLocale('<'),
              handler: 'onPreMonth',
            },
            {
              text: replaceLocale('>'),
              handler: 'onNextMonth',
            },
            {
              text: replaceLocale('오늘'),
              handler: 'onToday',
            },
          ],
        },
        {
          xtype: 'segmentedbutton',
          itemId: 'segBtn_02',
          allowToggle: true,
          items: [
            {
              text: replaceLocale('주간'),
              pressed: true,
              handler: 'onToday',
            },
            {
              text: replaceLocale('월간'),
              hidden: true,
              handler: 'onToday',
            },
          ],
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#ccc; border-radius:50%; margin-right:5px; vertical-align:top;"></span>대기중',
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#FF8A80; border-radius:50%; margin-right:5px; vertical-align:top;"></span>지연',
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#3f51b5; border-radius:50%; margin-right:5px; vertical-align:top;"></span>완료',
        },
        '->',
        {
          xtype: 'numberfield',
          name: 'WEEK_DELAY',
          itemId: 'WEEK_DELAY',
          fieldLabel: replaceLocale('주간 지연율'),
          labelAlign: "right",
          labelSeparator: "",
          decimalPrecision: 1,
          readOnlyCls: 'fieldReadOnlyCls',
          readOnly: true,
          fieldStyle: 'text-align: right;color: blue; font-weight: bold;', // 스타일 바로 적용
          margin: '0 5 0 0',
          flex: 1,
        },
        {
          xtype: 'numberfield',
          name: 'MONTH_DELAY',
          itemId: 'MONTH_DELAY',
          fieldLabel: replaceLocale('월간 지연율'),
          labelAlign: "right",
          labelSeparator: "",
          decimalPrecision: 1,
          readOnlyCls: 'fieldReadOnlyCls',
          readOnly: true,
          fieldStyle: 'text-align: right;color: blue; font-weight: bold;', // 스타일
          margin: '0 5 0 0',
          flex: 1,
        },
      ],
      items: [
        {
          title: replaceLocale('수주/출고 캘린더'),
          itemId: 'tabpanel_01',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_01',
              flex: 1,
              bind: {
                store: '{store01}',
              },
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                getRowClass: function (record) {
                  const bgColor = record.get('color');

                },
              },
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  dataIndex: 'STS',
                  text: replaceLocale('상태'),
                  width: 50,
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (record.get('color') !== ""){
                      meta.tdStyle = 'background-color: '+record.get('color')+ ';color:#fff;'
                    }
                    return value;
                  },
                },
                {
                  dataIndex: 'SHIP_REQ_DATE',
                  text: replaceLocale('일자'),
                  width: 120,
                  align: 'center',
                  renderer: function(value, metaData, record, rowIndex, colIndex, store) {
                    const currentDate = value;
                    if (rowIndex === 0 || currentDate !== store.getAt(rowIndex - 1).get('SHIP_REQ_DATE')) {
                      prevDate = currentDate;
                      return currentDate;
                    } else {
                      return '';  // 이전 행과 같으면 빈칸
                    }
                  }
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: replaceLocale('거래처'),
                  width: 150,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'ORDER_NO',
                  text: replaceLocale('수주번호'),
                  width: 120,
                  align: 'center',
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  width: 300,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SHIP_ORDER_QTY',
                  text: replaceLocale('수주량'),
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SHIPPING_QTY',
                  text: '출고량',
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
              ]
            }
          ]
        },
        {
          title: replaceLocale('자재 입고/출고 캘린더'),
          itemId: 'tabpanel_02',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_02',
              flex: 1,
              bind: {
                store: '{store02}',
              },
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  dataIndex: 'STS',
                  text: replaceLocale('상태'),
                  width: 50,
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (record.get('color') !== ""){
                      meta.tdStyle = 'background-color: '+record.get('color')+ ';color:#fff;'
                    }
                    return value;
                  }
                },
                {
                  dataIndex: 'DELIVERY_DATE',
                  text: replaceLocale('일자'),
                  width: 120,
                  align: 'center',
                  renderer: function(value, metaData, record, rowIndex, colIndex, store) {
                    const currentDate = value;
                    if (rowIndex === 0 || currentDate !== store.getAt(rowIndex - 1).get('DELIVERY_DATE')) {
                      prevDate = currentDate;
                      return currentDate;
                    } else {
                      return '';  // 이전 행과 같으면 빈칸
                    }
                  }
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: replaceLocale('거래처'),
                  width: 150,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'ORDER_NO',
                  text: replaceLocale('발주번호'),
                  width: 120,
                  align: 'center',
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  width: 300,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_QTY',
                  text: replaceLocale('발주량'),
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'INPUT_QTY',
                  text: replaceLocale('입고량'),
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'RATIO',
                  text: replaceLocale('진행율'),
                  width: 100,
                  format: '0,000.0',
                  exportStyle: {
                    width: 400,
                  },
                },
              ]
            }
          ]
        },
        {
          title: replaceLocale('생산계획 캘린더'),
          itemId: 'tabpanel_03',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_03',
              flex: 1,
              bind: {
                store: '{store03}',
              },
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  dataIndex: 'STS',
                  text: replaceLocale('상태'),
                  width: 50,
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (record.get('color') !== ""){
                      meta.tdStyle = 'background-color: '+record.get('color')+ ';color:#fff;'
                    }
                    return value;
                  }
                },
                {
                  dataIndex: 'PROD_PLAN_DATE',
                  text: replaceLocale('일자'),
                  width: 120,
                  align: 'center',               
                  renderer: function(value, metaData, record, rowIndex, colIndex, store) {
                    const currentDate = value;
                    if (rowIndex === 0 || currentDate !== store.getAt(rowIndex - 1).get('PROD_PLAN_DATE')) {
                      prevDate = currentDate;
                      return currentDate;
                    } else {
                      return '';  // 이전 행과 같으면 빈칸
                    }
                  }
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: replaceLocale('거래처'),
                  width: 150,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'ORDER_NO',
                  text: replaceLocale('수주번호'),
                  width: 120,
                  align: 'center',
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  width: 300,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'PROD_PLAN_QTY',
                  text: replaceLocale('생산계획량'),
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'PROD_RSLT_QTY',
                  text: replaceLocale('생산실적량'),
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'RATIO',
                  text: replaceLocale('진행율'),
                  width: 100,
                  format: '0,000.0',
                  exportStyle: {
                    width: 400,
                  },
                },
              ]
            }
          ]
        },
      ],
    },
  ],
});
