Ext.define('iPlusERP.view.WEIS610.WEIS612', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS612',

    controller: 'WEIS612',
    viewModel: {
        type: 'WEIS612'
    },
    layout: 'fit',
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		} 
	],

	tbar: [
		{
			xtype: 'fieldset',
			title: replaceLocale('상세검색'),
			flex: 1,
			collapsible: true,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			defaults: {
				anchor: '100%',
				flex: 1,
				fieldDefaults: {
					labelSeparator: ''
				}
			},
			items: [
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					defaults: {
						margin: '0 0 5 5'
					},
					items: [
                    	{
                        	xtype: 'combobox',
                            itemId: 'cbo_FactoryInfo',
                            name: 'FACTORY_CODE',
                            fieldLabel: '회사명',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 90,
							queryMode: 'local',
							displayField: 'FACTORY_NAME',
							valueField: 'FACTORY_CODE',
							bind: {
								store: '{cboStore_FactoryInfo}'
							},
							editable: false,
							enableKeyEvents: true
                        },
                        {
                        	xtype : 'fieldcontainer',
                        	layout : 'hbox',
                        	items:[
                        		{
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    fieldLabel: '년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    width: 265,
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left'
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_G_YEAR',
                                            name: 'PLAN_YM',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 105,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowRight',
                                            iconCls: 'x-fa fa-angle-right'
                                        }
                                    ]
                                },                              
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session1',
                        			name: 'SESSION1',
                        			fieldLabel: '기간',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			//editable: false,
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
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			//editable: false,
                        			enableKeyEvents: true,
                        			value: '12'
                        		}                             
                        	]
                        },
                        {
                			xtype: 'combobox',
                			itemId: 'cbo_UnitGbn',
                			name: 'UNIT_GBN',
                			fieldLabel: '단위',
                			labelAlign: 'right',
                			labelSeparator: ' ',
                			labelWidth: 90,
                			queryMode: 'local',
                			displayField: 'CODENAME',
                			valueField: 'CODE',
                			bind: {
                				store: '{cboStore_UnitGbn}'
                			},
                			//editable: false,
                			enableKeyEvents: true,
                			value: '4'
                		}, ]
				}
			]
		}
	],
	/*
    dockedItems: [
    	{
			xtype: 'commonToolbar2'
		},
		{
            xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    title: '조회조건',
                    collapsible: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 5px 0'
                            },
                            items: [
                            	{
                                	xtype: 'combobox',
                                    itemId: 'cbo_FactoryInfo',
                                    name: 'FACTORY_CODE',
		                            fieldLabel: '회사명',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
									queryMode: 'local',
                                    margin: '0 25 0 0',
									displayField: 'FACTORY_NAME',
									valueField: 'FACTORY_CODE',
									bind: {
										store: '{cboStore_FactoryInfo}'
									},
									editable: false,
									enableKeyEvents: true
                                },
                                {
                                	xtype : 'fieldcontainer',
                                	layout : 'hbox',
                                	margin: '1 0 0 0',
                                	items:[
                                		{
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            fieldLabel: '년도',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            labelWidth: 90,
                                            width: 265,
                                            margin: '0 25 0 0',
                                            items: [
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn_ArrowLeft',
                                                    iconCls: 'x-fa fa-angle-left'
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    itemId: 'df_G_YEAR',
                                                    name: 'PLAN_YM',
                                                    fieldStyle: 'text-align:center;',
                                                    format: 'Y',
                                                    width: 105,
                                                    value: new Date(),
                                                    editable: false,
                                                    readOnly: true
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn_ArrowRight',
                                                    iconCls: 'x-fa fa-angle-right'
                                                }
                                            ]
                                        },                              
                                		{
                                			xtype: 'combobox',
                                			itemId: 'cbo_Session1',
                                			name: 'SESSION1',
                                			fieldLabel: '기간',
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
                                			//editable: false,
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
                                			//editable: false,
                                			enableKeyEvents: true,
                                			value: '12'
                                		}                             
                                	]
                                },
                                {
                        			xtype: 'combobox',
                        			itemId: 'cbo_UnitGbn',
                        			name: 'UNIT_GBN',
                        			fieldLabel: '기간',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'CODENAME',
                        			valueField: 'CODE',
                        			bind: {
                        				store: '{cboStore_UnitGbn}'
                        			},
                        			//editable: false,
                        			enableKeyEvents: true,
                        			value: '0'
                        		},     
		                        
                            ]
                        }
                    ]
                }
            ]
        }
    ],*/
    items: [
        {
            xtype: 'tabpanel',
            flex: 1,
            margin: '0 10 0 10',
            activeTab: 0,
            items: [
                {
                    xtype: 'panel',
                    title: '증가',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            padding: '10 ',
                            itemId : 'grid_01',
                            features: [{
                	            ftype: 'summary',
                	            dock: 'bottom'
                	        }],
                            viewConfig: {
                				emptyText: '<center>데이터가 없습니다.</center>',
                				enableTextSelection: true,
                			},
                			plugins: [
                				{
                    		    	ptype: 'gridexporter'
                    		    }
                			],           
                			bind: {
                				store: '{store_01}'
                			},
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                    width: 50,
                                    align: 'center',
                                    dataIndex: '',
                                    text: 'No',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return '합계';
        					        }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'CUSTOMER_NAME',
                                    width: 350,
                                    text: '거래처명'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    dataIndex: 'SLIP_AMT2',
                                    width: 120,
                                    format : '0,000',
                                    text: '2020년 금액',
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
				                     	meta.column.setText(record.get('THIS_YEAR'));
				                    	return Ext.util.Format.number(value, '0,000');
			                     	},
			                     	summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return Ext.util.Format.number(value, '0,000');
							        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    dataIndex: 'SLIP_AMT1',
                                    width: 120,
                                    text: '2019년 금액',
                                    format : '0,000',
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
				                     	meta.column.setText(record.get('PREV_YEAR'));
				                    	return Ext.util.Format.number(value, '0,000');
			                     	},
			                     	summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return Ext.util.Format.number(value, '0,000');
							        }
                                },                                
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    align : 'center',
                                    width: 120,
                                    dataIndex: 'ADD_AMT',
                                    format : '0,000',
                                    text: '증가',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                            ]
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '감소',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            padding: '10 ',
                            itemId : 'grid_02',
                            features: [{
                	            ftype: 'summary',
                	            dock: 'bottom'
                	        }],
                            viewConfig: {
                				emptyText: '<center>데이터가 없습니다.</center>',
                			},
                			plugins: [
                				{
                    		    	ptype: 'gridexporter'
                    		    }
                			],
                			bind: {
                				store: '{store_02}'
                			},
                			columns: [
                                {
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                    width: 50,
                                    align: 'center',
                                    dataIndex: '',
                                    text: 'No',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return '합계';
        					        }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'CUSTOMER_NAME',
                                    width: 350,
                                    text: '거래처명'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    dataIndex: 'SLIP_AMT2',
                                    width: 120,
                                    format : '0,000',
                                    text: '2020년 금액',
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
				                     	meta.column.setText(record.get('THIS_YEAR'));
				                    	return Ext.util.Format.number(value, '0,000');
			                     	},
			                     	summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return Ext.util.Format.number(value, '0,000');
							        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    dataIndex: 'SLIP_AMT1',
                                    width: 120,
                                    format : '0,000',
                                    text: '2019년 금액',
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
				                     	meta.column.setText(record.get('PREV_YEAR'));
				                    	return Ext.util.Format.number(value, '0,000');
			                     	},
			                     	summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return Ext.util.Format.number(value, '0,000');
							        }
                                },                                
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    width: 120,
                                    format : '0,000',
                                    dataIndex: 'ADD_AMT',
                                    text: '감소',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                            ]
                        }
                    ],
                },
            ]
        }
    ]

});