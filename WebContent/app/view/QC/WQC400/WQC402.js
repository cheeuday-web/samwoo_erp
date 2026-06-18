Ext.define('iPlusERP.view.QC.WQC400.WQC402', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC402',

  controller: 'WQC402',
  viewModel: 'WQC402',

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
                  fieldLabel: replaceLocale('발생년도'),
                  layout: 'hbox',
                  width: 250,
                  defaults: {
                    margin: '0 5 0 0',
                  },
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
                      width: 80,
                      value: new Date(),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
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
                        // value: ['001'],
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
      items: [
        {
          title: replaceLocale('월별 공정별 발생집계'),
          flex: 1,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'cartesian',
              itemId: 'chartCorrectiveGbn',
              flex: 1,
              minHeight: 300,
              bind: {
                store: '{chartStoreCorrectiveGbn}',
              },
              insetPadding: 30,
              border: true,
              // interactions: ['rotate'],
              legend: {
                docked: 'bottom',
              },
              axes: [
                {
                  type: 'numeric',
                  position: 'left',
                  fields: ['TOTAL', 'GBN1', 'GBN2', 'GBN3'],
                  minimum: 0,
                  maximum: 20,
                  // majorTickSteps: 5,
                  grid: true,
                },
                {
                  type: 'category',
                  position: 'bottom',
                  fields: 'MONTH',
                  grid: true,
                  // style: {
                  //     majorTickSize: 40,
                  //     strokeStyle: 'rgb(73,112,142)'
                  // },
                  label: {
                    fontWeight: 'bold',
                  },
                },
              ],
              series: [
                {
                  type: 'bar',
                  stacked: false,
                  title: [
                    '합계',
                    '수입검사',
                    '공정검사',
                    '출하검사',
                    'C/S',
                    '프로세스 개선',
                    '수입검사(외주)',
                    '최종검사',
                  ],
                  xField: 'MONTH',
                  yField: [
                    'TOTAL',
                    'GBN1',
                    'GBN2',
                    'GBN3',
                    'GBN4',
                    'GBN5',
                    'GBN6',
                    'GBN7',
                  ],
                  style: {
                    lineWidth: 2,
                    // inGroupGapWidth: -7
                    // strokeStyle: '#F26522',
                    // fillStyle: 'none'
                  },
                  // marker: true,
                  highlight: true,
                  // highlightCfg: {
                  //     // radius: 6,
                  //     fillStyle: 'yellow'
                  // }
                },
              ],
            },
            {
              xtype: 'grid',
              itemId: 'gridCorrectiveGbn',
              flex: 1,
              bind: {
                store: '{gridStoreCorrectiveGbn}',
              },
              enableLocking: true,
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId:
                'WQC402_gridCorrectiveGbn_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              // viewConfig: {
              //     emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
              //     stripeRows: false,
              //     enableTextSelection: true,
              //     getRowClass: function (record) {
              //         return 'WQC402_RowClass' + Number(record.get('GBN_CODE'));
              //     }
              // },
              columns: [
                {
                  text: replaceLocale('공정명'),
                  algin: 'center',
                  width: 200,
                  dataIndex: 'GBN_NAME',
                  renderer: function (value, meta, record) {
                    meta.tdCls =
                      'WQC402_RowClass' + Number(record.get('GBN_CODE'));
                    return value;
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    return '합계';
                  },
                },
                {
                  text: replaceLocale('합계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('輕'),
                      dataIndex: 'TOTAL_R_QTY',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('重'),
                      dataIndex: 'TOTAL_W_QTY',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: replaceLocale('거래처별 발생집계'),
          flex: 1,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'cartesian',
              itemId: 'chartCorrectiveCust',
              flex: 1,
              minHeight: 300,
              bind: {
                store: '{chartStoreCorrectiveCust}',
              },
              insetPadding: 30,
              border: true,
              // interactions: ['rotate'],
              captions: {
                title: {
                  text: '거래처별 발생건수(상위10개업체)',
                  align: 'center',
                },
              },
              axes: [
                {
                  type: 'numeric',
                  position: 'left',
                  // majorTickSteps: 5,
                  grid: true,
                },
                {
                  type: 'category',
                  position: 'bottom',
                  grid: true,
                  // style: {
                  //     majorTickSize: 40,
                  //     strokeStyle: 'rgb(73,112,142)'
                  // },
                  // label: {
                  //     fontWeight: 'bold'
                  // }
                },
              ],
              series: [
                {
                  type: 'bar',
                  stacked: false,
                  xField: 'CUSTOMER_NAME',
                  yField: 'CNT',
                  style: {
                    lineWidth: 2,
                    // inGroupGapWidth: -7
                    // strokeStyle: '#F26522',
                    // fillStyle: 'none'
                  },
                  // marker: true,
                  highlight: true,
                  // highlightCfg: {
                  //     // radius: 6,
                  //     fillStyle: 'yellow'
                  // }
                },
              ],
            },
            {
              xtype: 'grid',
              itemId: 'gridCorrectiveCust',
              flex: 1,
              bind: {
                store: '{gridStoreCorrectiveCust}',
              },
              enableLocking: true,
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId:
                'WQC402_gridCorrectiveCust_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              columns: [
                {
                  text: replaceLocale('거래처명'),
                  algin: 'center',
                  width: 200,
                  dataIndex: 'CUSTOMER_NAME',
                },
                {
                  text: replaceLocale('합계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('輕'),
                      dataIndex: 'TOTAL_R_QTY',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('重'),
                      dataIndex: 'TOTAL_W_QTY',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
