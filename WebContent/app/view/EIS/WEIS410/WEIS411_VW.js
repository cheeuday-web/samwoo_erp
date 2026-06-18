Ext.define('iPlusERP.view.WEIS410.WEIS411_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WEIS411_VW',
  controller: 'WEIS411_CT',
  viewModel: {
    type: 'WEIS411_ST',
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
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            margin: '0 0 5 5',
          },
          items: [
            {
              xtype: 'combobox',
              itemId: 'cboFactory',
              fieldLabel: '회사명',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 90,

              editable: false,
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{storeCombo_Factory}',
              },
              hidden: false,
            },
            {
              xtype: 'fieldcontainer',
              itemId: 'search_year_from',
              margin: '0 0 0 0',
              layout: {
                type: 'hbox',
                align: 'stertch',
              },
              fieldLabel: '조회년도',
              labelAlign: 'right',
              labelSeparator: ' ',
              width: 220,
              labelWidth: 60,
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowLeft',
                  iconCls: 'x-fa fa-angle-left fa-2x',
                },
                {
                  xtype: 'datefield',
                  itemId: 'serchYear',
                  fieldStyle: 'text-align:center;',
                  width: 60,
                  format: 'Y',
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
              xtype: 'combobox',
              itemId: 'cbo_Session1',
              name: 'SESSION1',
              fieldLabel: '조회월',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 90,
              queryMode: 'local',
              displayField: 'SESS_NAME',
              valueField: 'SESS',
              bind: {
                store: '{cboStore_Session_Temp}',
              },

              enableKeyEvents: true,
              value: '01',
            },
            {
              xtype: 'label',
              padding: '6 7 0 7',
              text: '~',
            },
            {
              xtype: 'combobox',
              itemId: 'cbo_Session2',
              name: 'SESSION2',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 90,
              queryMode: 'local',
              displayField: 'SESS_NAME',
              valueField: 'SESS',
              bind: {
                store: '{cboStore_Session_Temp}',
              },
              enableKeyEvents: true,
              value: '12',
            },
            {
              xtype: 'combobox',
              itemId: 'cboUnit',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              fieldLabel: '금액단위',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 90,
              editable: false,
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{storeCombo_Unit}',
              },
            },
          ],
        },
      ],
    },
  ],
  /*
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
			baseParams: {
				MODULE_ID: 'M0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'WEIS411_VW'	// 프로그램 화면명
			}
		},
		{
            xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
            items: [
                {
					xtype: 'fieldset',
					title: '상세검색',
                    flex: 1,
                    collapsible: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            items: [
                            	{
                                    xtype: 'combobox',
                                    itemId: 'cboFactory',
                                    fieldLabel: '회사명',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                    	store: '{storeCombo_Factory}'
                                    },
                                    hidden : false
                                },
                                {
                            		xtype: 'fieldcontainer',
                            		itemId: 'search_year_from',
                            		margin: '0 0 0 0',
                            		layout: {
                            			type: 'hbox',
                            			align: 'stertch'
                            		},
                                    fieldLabel: '조회년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    width : 220,
                                    labelWidth: 60,
                                    items: [
                                    	{
                                    		xtype: 'button',
                                    		itemId: 'btn_ArrowLeft',
                                    		iconCls: 'x-fa fa-angle-left fa-2x'
                                    	},
                                    	{
                                    		xtype: 'datefield',
                                    		itemId: 'serchYear',
                                    		fieldStyle: 'text-align:center;',
                                    		width: 60,
											format: 'Y',
											value: new Date(),
											editable: false,
											readOnly: true
                                    	},
                                    	{
                                    		xtype: 'button',
                                    		itemId: 'btn_ArrowRight',
                                    		iconCls: 'x-fa fa-angle-right fa-2x'
                                    	}
                                    ]
                            	},
                            	{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session1',
                        			name: 'SESSION1',
                        			fieldLabel: '조회월',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},

                        			enableKeyEvents: true,
                        			value: '01'
                        		},     
                        		{
                                    xtype: 'label',
                                    padding: '6 7 0 7',
                                    text: '~'
                                },
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session2',
                        			name: 'SESSION2',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 25 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			enableKeyEvents: true,
                        			value: '12'
                        		},
                            	{
                                    xtype: 'combobox',
                                    margin: '0 25 1 0',
                                    itemId: 'cboUnit',
                                    beforeLabelTextTpl: [
					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
					                ],
                                    fieldLabel: '금액단위',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                    	store: '{storeCombo_Unit}'
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        }
	],
*/
  items: [
    {
      xtype: 'panel',
      title: '',
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_01',
          flex: 1,
          padding: '0 0 10 0',
          deferredRender: false,
          bind: {
            store: '{store_01}',
          },
          viewConfig: {
            emptyText: '<center>데이터가 없습니다.</center>',
            stripeRows: true,
            enableTextSelection: true,
          },
          features: [
            {
              ftype: 'summary',
              dock: 'bottom',
            },
          ],
          plugins: [{ ptype: 'gridexporter' }],
          columns: [
            {
              xtype: 'rownumberer',
              style: 'text-align:center;',
              align: 'center',
              dataIndex: 'string',
              text: 'NO',
              width: 50,
              draggable: false,
              menuDisabled: true,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '합계';
              },
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              dataIndex: 'GBN_NAME',
              menuDisabled: true,
              text: '구분',
              align: 'center',
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (record.get('GBN_CODE') == '1') {
                  meta.tdStyle = 'font-weight:bold;color:blue;';
                  return (value = '<i class="fa fa-arrow-down"></i>');
                } else if (record.get('GBN_CODE') == '2') {
                  meta.tdStyle = 'font-weight:bold;color:red;';
                  return (value = '<i class="fa fa-arrow-up"></i>');
                } else if (record.get('GBN_CODE') == '0') {
                  meta.tdStyle = 'font-weight:bold;color:black;';
                  return (value = '-');
                }
              },
              ignoreExport: true,
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              dataIndex: 'GBN_NAME',
              menuDisabled: true,
              text: '구분',
              align: 'center',
              width: gColdWidth_RowNumber4,
              exportStyle: {
                alignment: { horizontal: 'Center' },
              },
              exportRenderer: true,
            },
            {
              xtype: 'datecolumn',
              style: 'text-align:center;',
              align: 'center',
              format: 'Y-m',
              dataIndex: 'APPLY_MONTH',
              text: '실행월',
              menuDisabled: 'false',
              exportStyle: {
                alignment: { horizontal: 'Center' },
              },
              exportRenderer: true,
            },

            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              dataIndex: 'CUSTOMER_NAME',
              menuDisabled: true,
              text: '업체명',
              align: 'left',
              width: gColdWidth_CustomerName,
              exportStyle: {
                alignment: { horizontal: 'left' },
              },
              exportRenderer: true,
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              dataIndex: 'MATERIAL_NAME',
              menuDisabled: true,
              text: '품명',
              align: 'left',
              width: gColdWidth_MaterialName,
              exportStyle: {
                alignment: { horizontal: 'left' },
              },
              exportRenderer: true,
            },
            {
              xtype: 'numbercolumn',
              style: 'text-align:right;',
              dataIndex: 'PRE_INPUT_UPRICE',
              text: '기존단가',
              align: 'end',
              minWidth: 150,
              format: '0,000.0',
              menuDisabled: true,
              autoSizeColumn: true,
              exportRenderer: true,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
              width: gColdWidth_Price,
              exportStyle: {
                alignment: { horizontal: 'Right' },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                return Ext.util.Format.number(value, '0,000.0');
              },
            },
            {
              xtype: 'numbercolumn',
              style: 'text-align:center;',
              dataIndex: 'INPUT_UPRICE',
              text: '인상단가',
              align: 'end',
              minWidth: 150,
              format: '0,000.0',
              menuDisabled: true,
              autoSizeColumn: true,
              exportRenderer: true,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
              width: gColdWidth_Price,
              exportStyle: {
                alignment: { horizontal: 'Right' },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                return Ext.util.Format.number(value, '0,000.0');
              },
            },
            {
              xtype: 'numbercolumn',
              style: 'text-align:center;',
              dataIndex: 'INPUT_QTY',
              text: '월매입량',
              align: 'end',
              minWidth: 150,
              format: '0,000.0',
              menuDisabled: true,
              autoSizeColumn: true,
              exportRenderer: true,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
              width: gColdWidth_Qty,
              exportStyle: {
                alignment: { horizontal: 'Right' },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                return Ext.util.Format.number(value, '0,000.0');
              },
            },
            {
              xtype: 'numbercolumn',
              style: 'text-align:center;',
              dataIndex: 'DIFF_AMT',
              text: '월인상금액',
              align: 'end',
              minWidth: 150,
              format: '0,000.0',
              menuDisabled: true,
              autoSizeColumn: true,
              exportRenderer: true,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
              width: gColdWidth_Price,
              exportStyle: {
                alignment: { horizontal: 'Right' },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                //		                    	if (parseInt(value) > 0) {
                //		                    		value = Ext.util.Format.number(value, '0,000.0');
                //		                    	} else {
                //		                    		value = '';
                //		                    	}

                return Ext.util.Format.number(value, '0,000.0');
              },
            },
          ],
        },
        {
          xtype: 'panel',
          flex: 1,
          title: '',
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_02',
              flex: 1,
              deferredRender: false,
              bind: {
                store: '{store_02}',
              },
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'bottom',
                },
              ],
              plugins: [{ ptype: 'gridexporter' }],
              columns: [
                {
                  xtype: 'rownumberer',
                  style: 'text-align:center;',
                  align: 'center',
                  dataIndex: 'string',
                  text: 'NO',
                  width: 50,
                  draggable: false,
                  menuDisabled: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  xtype: 'datecolumn',
                  style: 'text-align:center;',
                  align: 'center',
                  format: 'Y-m',
                  dataIndex: 'APPLY_MONTH',
                  text: '실행월',
                  width: 100,
                  menuDisabled: 'false',
                  sortable: false,
                  exportStyle: {
                    alignment: { horizontal: 'Center' },
                  },
                  exportRenderer: true,
                },
                {
                  xtype: 'numbercolumn',
                  style: 'text-align:center;',
                  dataIndex: 'INCREASE_AMT',
                  text: '인상금액',
                  align: 'end',
                  width: 150,
                  format: '0,000.0',
                  menuDisabled: true,
                  exportRenderer: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0
                      ? Ext.util.Format.number(value, '0,000.0')
                      : '';
                  },
                  exportStyle: {
                    alignment: { horizontal: 'Right' },
                  },
                  exportRenderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    //				                    	if (parseInt(value) > 0) {
                    //				                    		value = Ext.util.Format.number(value, '0,000.0');
                    //				                    	} else {
                    //				                    		value = '';
                    //				                    	}

                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  style: 'text-align:center;',
                  dataIndex: 'DECREASE_AMT',
                  text: '인하금액',
                  align: 'end',
                  width: 150,
                  format: '0,000.0',
                  menuDisabled: true,
                  exportRenderer: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0
                      ? Ext.util.Format.number(value, '0,000.0')
                      : '';
                  },
                  exportStyle: {
                    alignment: { horizontal: 'Right' },
                  },
                  exportRenderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    //				                    	if (parseInt(value) > 0) {
                    //				                    		value = Ext.util.Format.number(value, '0,000.0');
                    //				                    	} else {
                    //				                    		value = '';
                    //				                    	}

                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  style: 'text-align:center;',
                  dataIndex: 'DIFF_AMT',
                  text: '월현황',
                  align: 'end',
                  width: 150,
                  format: '0,000.0',
                  menuDisabled: true,
                  exportRenderer: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return value > 0
                      ? Ext.util.Format.number(value, '0,000.0')
                      : '';
                  },
                  exportStyle: {
                    alignment: { horizontal: 'Right' },
                  },
                  exportRenderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    //				                    	if (parseInt(value) > 0) {
                    //				                    		value = Ext.util.Format.number(value, '0,000.0');
                    //				                    	} else {
                    //				                    		value = '';
                    //				                    	}

                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  style: 'text-align:center;',
                  dataIndex: 'REMARK',
                  text: '누적',
                  align: 'left',
                  width: 150,
                  menuDisabled: true,
                  exportRenderer: true,
                  renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    if (record.get('REMARK_GBN') == '1') {
                      meta.tdStyle =
                        'font-weight:bold;background-color:#fff;border:1px solid #fff;color:red;';
                      return (value =
                        '<i class="fa fa-arrow-down">' +
                        Ext.util.Format.number(value, '0,000') +
                        '</i>');
                    } else if (value == 0) {
                      return (value = '0');
                    } else {
                      meta.tdStyle =
                        'font-weight:bold;background-color:#fff;border:1px solid #fff;color:blue;';
                      return (value =
                        '<i class="fa fa-arrow-up">' +
                        Ext.util.Format.number(value, '0,000') +
                        '</i>');
                    }
                  },
                },
              ],
            },
            {
              xtype: 'cartesian',
              itemId: 'chart_01',
              flex: 1,
              bind: {
                store: '{chartStore_01}',
              },
              background: '#F3F4F5',
              axes: [
                {
                  type: 'numeric',
                  position: 'left',
                  adjustByMajorUnit: false,
                  grid: true,
                  fields: ['INCREASE_AMT', 'DECREASE_AMT'],
                  renderer: 'onAxisLabelRender',
                  minimum: 0,
                },
                {
                  type: 'category',
                  position: 'bottom',
                  grid: true,
                  fields: ['IMONTH'],
                  label: {
                    fontWeight: 'bold',
                    fontSize: 11,
                  },
                },
              ],
              series: [
                {
                  type: 'bar',
                  style: {
                    minGapWidth: 10,
                    maxBarWidth: 50,
                  },
                  title: ['인상', '인하'],
                  xField: 'IMONTH',
                  yField: ['INCREASE_AMT', 'DECREASE_AMT'],
                  stacked: false,
                  tooltip: {
                    trackMouse: true,
                    renderer: 'onBarTipRender',
                  },
                  subStyle: {
                    strokeStyle: ['#39a8c9', '#e45353'],
                    fill: ['#39a8c9', '#e45353'],
                  },
                },
              ],
              legend: {
                docked: 'top',
              },
            },
          ],
        },
      ],
    },
  ],
});
