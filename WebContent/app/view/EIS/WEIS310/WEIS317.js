Ext.define('iPlusERP.view.WEIS310.WEIS317', {
  extend: 'Ext.panel.Panel',
  xtype: 'WEIS317',

  controller: 'WEIS317',
  viewModel: {
    type: 'WEIS317',
  },
  layout: 'fit',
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
        type: 'vbox',
      },
      defaults: {
        anchor: '100%',
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      items: [
        {
          xtype: 'combobox',
          itemId: 'cbo_FactoryInfo',
          name: 'FACTORY_CODE',
          fieldLabel: '회사명',
          queryMode: 'local',
          displayField: 'FACTORY_NAME',
          valueField: 'FACTORY_CODE',
          bind: {
            store: '{cboStore_FactoryInfo}',
          },
          editable: false,
          enableKeyEvents: true,
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          fieldLabel: '년월',
          width: 265,
          items: [
            {
              xtype: 'button',
              itemId: 'btn_ArrowLeft',
              iconCls: 'x-fa fa-angle-left',
            },
            {
              xtype: 'datefield',
              itemId: 'df_G_YEAR',
              name: 'PLAN_YM',
              fieldStyle: 'text-align:center;',
              format: 'Y-m',
              width: 105,
              margin: '0 1 0 1',
              value: new Date(),
              editable: false,
              readOnly: true,
            },
            {
              xtype: 'button',
              itemId: 'btn_ArrowRight',
              iconCls: 'x-fa fa-angle-right',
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
      margin: '0 10 0 10',
      activeTab: 0,
      items: [
        {
          xtype: 'panel',
          title: '월 표준원가',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              flex: 1,
              padding: '10 ',
              itemId: 'grid_01',
              //                            features: [{
              //                	            ftype: 'summary',
              //                	            dock: 'bottom'
              //                	        }],
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                enableTextSelection: true,
              },
              plugins: [
                {
                  ptype: 'gridexporter',
                },
              ],
              bind: {
                store: '{store_01}',
              },
              columns: [
                {
                  text: replaceLocale('구분'),
                  dataIndex: 'GBN',
                  renderer: function (value, meta, record) {
                    meta.tdStyle =
                      'background-color:#fff;font-weight:450;font-color:#636363';
                    return value;
                  },
                },
                {
                  text: replaceLocale('월 표준원가(ERP기준)'),
                  align: 'center',
                  flex: 1,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('전사'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_TOTAL',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#F9BA3B;font-weight:450;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CNT'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_CNT',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#EBF3FF;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('EVC'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_EV',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFF5;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CAB'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_CAB',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFDE;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('구분'),
                  dataIndex: 'GBN2',
                  renderer: function (value, meta, record) {
                    meta.tdStyle =
                      'background-color:#fff;font-weight:450;border-left:1px solid #AFAFAF;';
                    return value;
                  },
                },
                {
                  text: replaceLocale('월 실행원가(ERP실행)'),
                  align: 'center',
                  flex: 1,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('전사'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_TOTAL',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#F9BA3B;font-weight:450;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CNT'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_CNT',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#EBF3FF;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('EVC'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_EV',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFF5;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CAB'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_CAB',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFDE;font-weight:400;';
                        const gbn = record.get('GBN');
                        const type = record.get('renderType');
                        let formatted = '';
                        if (type === 'int') {
                          // 정수 포맷
                          formatted = Ext.util.Format.number(value, '#,##0');
                        } else if (type === 'float') {
                          // 소수점 한 자리 포맷
                          formatted = Ext.util.Format.number(value, '#,##0.0');
                        }
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '제조반고정비',
                            '판관비(인건비)',
                            '판관비(경비)',
                            '판관반고정비',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: 'panel',
          hidden: true,
          title: '누적표준',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              flex: 1,
              padding: '10 ',
              itemId: 'grid_02',
              //                            features: [{
              //                	            ftype: 'summary',
              //                	            dock: 'bottom'
              //                	        }],
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
              },
              plugins: [
                {
                  ptype: 'gridexporter',
                },
              ],
              bind: {
                store: '{store_02}',
              },
              columns: [
                {
                  text: replaceLocale('구분'),
                  dataIndex: 'GBN',
                  renderer: function (value, meta, record) {
                    meta.tdStyle =
                      'background-color:#fff;font-weight:450;font-color:#636363';
                    return value;
                  },
                },
                {
                  text: replaceLocale('누계표준원가(ERP기준)'),
                  align: 'center',
                  flex: 1,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('전사'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_TOTAL',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#F9BA3B;font-weight:450;';
                        const gbn = record.get('GBN');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CNT'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_CNT',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#EBF3FF;font-weight:400;';
                        const gbn = record.get('GBN');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('EVC'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_EV',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFF5;font-weight:400;';
                        const gbn = record.get('GBN');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CAB'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'STD_AMOUNT_CAB',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFDE;font-weight:400;';
                        const gbn = record.get('GBN');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('구분'),
                  dataIndex: 'GBN2',
                  renderer: function (value, meta, record) {
                    meta.tdStyle =
                      'background-color:#fff;font-weight:450;font-color:#636363';
                    return value;
                  },
                },
                {
                  text: replaceLocale('월 누계실행원가(ERP기준)'),
                  align: 'center',
                  flex: 1,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('전사'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_TOTAL',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#F9BA3B;font-weight:450;';
                        const gbn = record.get('GBN2');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CNT'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_CNT',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#EBF3FF;font-weight:400;';
                        const gbn = record.get('GBN2');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('EVC'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_EV',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFF5;font-weight:400;';
                        const gbn = record.get('GBN2');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('CAB'),
                      align: 'right',
                      flex: 1,
                      dataIndex: 'REAL_COST_CAB',
                      format: '0,000.0',
                      renderer: function (value, meta, record) {
                        meta.tdStyle =
                          'background-color:#E2FFDE;font-weight:400;';
                        const gbn = record.get('GBN2');
                        const formatted = Ext.util.Format.number(
                          value,
                          '#,##0.###'
                        );
                        if (
                          [
                            '자재비',
                            '조립비',
                            '검사포장',
                            '매출',
                            '제조인건비',
                            '제조경비',
                            '판관비(경비)',
                            '판관비(인건비)',
                            '영업외 수익',
                            '영업외 비용',
                          ].includes(gbn)
                        ) {
                          meta.tdStyle += 'cursor:pointer;';
                          return '<u>' + formatted + '</u>';
                        }
                        return formatted;
                      },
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
