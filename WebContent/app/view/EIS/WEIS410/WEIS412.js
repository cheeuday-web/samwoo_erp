Ext.define('iPlusERP.view.WEIS410.WEIS412', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS412',
    controller: 'WEIS412',
    viewModel: {
        type: 'WEIS412'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    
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
                            	store: '{storeCombo_Factory}'
                            },
                            hidden : false
                        },
                        {
                    		xtype: 'fieldcontainer',
                    		itemId: 'search_year_from',
                    		layout: {
                    			type: 'hbox',
                    			align: 'stertch'
                    		},
                            fieldLabel: '년도',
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
                		},
                    	{
                            xtype: 'combobox',
                            itemId: 'cboUnit',
                            beforeLabelTextTpl: [
			                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
			                ],
                            fieldLabel: '단위',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 90,
                            editable: false,
                            queryMode: 'local',
                            value: '4',
                            displayField: 'CODENAME',
                            valueField: 'CODE',
                            bind: {
                            	store: '{storeCombo_Unit}'
                            }
                        },
//                        {
//                            xtype: 'checkboxfield', //동방푸디쓰 매출 포함
//                            itemId: 'search_Gbn',
//                            margin: '0 20 0 20',
//                            boxLabel: '동방푸디쓰 매출 포함',
//                            labelAlign: 'right',
//                            value: true
//                        },
                    ]
                }
			]
		}
	],
	
    items: [
    	{
    		xtype: 'tabpanel',
    		itemId: 'Tap_Main',
    		flex: 1,
    		scrollable: true,
			deferredRender: false,
    		activeTab: 0,
    		items: [
    			{
    				xtype : 'panel',
    				title: '매입현황',
    				layout: {
    					type: 'vbox',
    					align: 'stretch'
    				},
    				items: [
    					{
    	    	            xtype: 'gridpanel',
    	    	            itemId: 'grid_01',
    	    	            flex: 1,
    	    	            deferredRender: false,
    	    	            bind: {
    	    					store: '{store_01}'
    	    				},
    	    				// columnLines: true,
    	    				viewConfig: {
    	    					emptyText: '<center>데이터가 없습니다.</center>',
    	    					stripeRows: true,
    	    					enableTextSelection: true
    	    				},
    	    				features: [{
					            ftype: 'summary',
					            dock: 'bottom'
					        }],
    	    				plugins: [
    	    					{ ptype: 'gridexporter' }
    	    				],
    	    	            columns: [
    	    	            	{
    	    	                    xtype: 'rownumberer',
    	    	                    style: 'text-align:center;',
    	    	                    align: 'center',
    	    	                    dataIndex: 'string',
    	    	                    text: 'NO',
    	    	                    width : 50,
									draggable: false,
    	    	                    menuDisabled: true,
    	    	                    summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return '합계';
							        }
    	    	                },
    	    	                {
    	    	                    xtype: 'gridcolumn',
    	    	                    style: 'text-align:center;',
    	    	                    dataIndex: 'VC_REQ_MONTH',
									menuDisabled: true,
    	    	                    text: '년도',
									align: 'center',
									width: gColdWidth_RowNumber4,
    	    	                },
    	    	                {
    	                			xtype: 'numbercolumn',
    	                			style: 'text-align:center;',
    	                			dataIndex: 'TOTAL_AMT',
    	                			text: '합계',
    	                			align: 'end',
    	                			minWidth: 150,
    	                			format: '0,000',
    	                			menuDisabled: true,
    	    	                	autoSizeColumn: true,
    	    	                	exportRenderer: true,
							        summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
							        }
    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH1_AMT',
//    	                			text: '1월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH2_AMT',
//    	                			text: '2월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH3_AMT',
//    	                			text: '3월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH4_AMT',
//    	                			text: '4월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH5_AMT',
//    	                			text: '5월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH6_AMT',
//    	                			text: '6월',
//    	                			style: 'text-align:center;',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH7_AMT',
//    	                			text: '7월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH8_AMT',
//    	                			text: '8월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH9_AMT',
//    	                			text: '9월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH10_AMT',
//    	                			text: '10월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH11_AMT',
//    	                			text: '11월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		},
//    	    	                {
//    	                			xtype: 'numbercolumn',
//    	                			dataIndex: 'MONTH12_AMT',
//    	                			text: '12월',
//    	                			align: 'end',
//    	                			minWidth: 100,
//    	                			format: '0,000.0',
//    	                			menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	exportRenderer: true,
//							        summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
//							        }
//    	                		}
    	    	            ]
    					},
    	    	        {
            				xtype: 'cartesian',
                            itemId: 'chart_01',
                            flex: 2,
                            bind: {
                                store: '{chartStore_01}'
                            },
                            background: '#F3F4F5',
                            axes: [
	                            {
	                                type: 'numeric',
	                                position: 'left',
	                                adjustByMajorUnit: false,
	                                grid: true,
	                                fields: [ 'PRE_AMT', 'CUR_AMT' ],
	                                renderer: 'onAxisLabelRender',
	                                minimum: 0,
									//maximum: 10000000000,
	                            }, 
	                            {
	                                type: 'category',
	                                position: 'bottom',
	                                grid: true,
	                                fields: ['IMONTH'],
	                                label: {
	                                    fontWeight: 'bold',
	                                    fontSize : 11
	                                }
	                            }
                            ],
                            series: [{
                                type: 'bar',
								style: {
									minGapWidth: 10,
									maxBarWidth: 50,
								},
                                title: [ '2019년', '2020년' ],
                                xField: 'IMONTH',
                                yField: [ 'PRE_AMT', 'CUR_AMT' ],
                                stacked: false,
                                tooltip: {
                                    trackMouse: true,
                                    renderer: 'onBarTipRender'
                                },
                                subStyle: {
                                	strokeStyle: ['#39a8c9', '#e45353'],
                                    fill: ['#39a8c9', '#e45353']                                       
                                },
/*                                label: {
                                	field: [ 'PRE_AMT', 'CUR_AMT' ],
                                	display: 'outside',
//                                	color: '#FFF',
                                	orientation: 'horizontal',
									renderer: Ext.util.Format.numberRenderer('0,000')
                                }*/
                            }],
                            legend: {
                                docked: 'top'
                            }
    	    	        }
    				]
    			},
    			{
    				title: '매입비중',
    				layout: {
    					type: 'vbox',
    					align: 'stretch'
    				},
    				items: [
    					{
    	    	            xtype: 'gridpanel',
    	    	            itemId: 'grid_02',
    	    	            flex: 1,
    	    	            deferredRender: false,
    	    	            bind: {
    	    					store: '{store_02}'
    	    				},
    	    				// columnLines: true,
    	    				viewConfig: {
    	    					emptyText: '<center>데이터가 없습니다.</center>',
    	    					stripeRows: true,
    	    					enableTextSelection: true
    	    				},
    	    				features: [{
					            ftype: 'summary',
					            dock: 'bottom'
					        }],
    	    				plugins: [
    	    					{ ptype: 'gridexporter' }
    	    				],
    	    	            columns: [
    	    	            	{
									xtype: 'rownumberer',
									style: 'text-align:center;',
									text: 'No',
									width : 60,
									draggable: false,
    	    	                    menuDisabled: true,
    	    	                    summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return '합계';
							        }
    	    	                },
    	    	                {
    	    	                    xtype: 'gridcolumn',
    	    	                    style: 'text-align:center;',
    	    	                    dataIndex: 'GBN_NAME',
									menuDisabled: true,
    	    	                    text: '구분',
									align: 'center',
									width: gColdWidth_RowNumber4,
    	    	                },
    	    	                {
    	                			xtype: 'numbercolumn',
    	                			style: 'text-align:center;',
    	                			dataIndex: 'TOTAL_AMT',
    	                			text: '합계',
    	                			align: 'end',
    	                			minWidth: 150,
    	                			format: '0,000',
    	                			menuDisabled: true,
    	    	                	autoSizeColumn: true,
    	    	                	exportRenderer: true,
							        summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
							        }
    	                		}
    	    	            ]
    					},
    	    	        {
            				xtype: 'cartesian',
                            itemId: 'chart_02',
                            flex: 2,
                            bind: {
                                store: '{chartStore_02}'
                            },
                            background: '#F3F4F5',
                            axes: [
	                            {
	                                type: 'numeric',
	                                position: 'left',
	                                adjustByMajorUnit: false,
	                                grid: true,
	                                fields: [ 'INPUT_AMT', 'OUTPUT_AMT' ],
	                                renderer: 'onAxisLabelRender',
	                                minimum: 0
	                            }, 
	                            {
	                                type: 'category',
	                                position: 'bottom',
	                                grid: true,
	                                fields: ['IMONTH'],
	                                label: {
	                                    fontWeight: 'bold',
	                                    fontSize : 11
	                                }
	                            }
                            ],
                            series: [{
                                type: 'bar',
								style: {
									minGapWidth: 10,
									maxBarWidth: 50,
								},
                                title: [ '매입', '매출' ],
                                xField: 'IMONTH',
                                yField: [ 'INPUT_AMT', 'OUTPUT_AMT' ],
                                stacked: false,
								style: {
									minGapWidth: 40,
									maxBarWidth: 100,
								},
                                tooltip: {
                                    trackMouse: true,
                                    renderer: 'onBarTipRender'
                                },
                                subStyle: {
                                	strokeStyle: ['#39a8c9', '#e45353'],
                                    fill: ['#39a8c9', '#e45353']                                       
                                },
/*                                label: {
                                	field: [ 'INPUT_AMT', 'OUTPUT_AMT' ],
                                	display: 'outside',
									textAlign: 'start',
//                                	color: '#FFF',
                                	orientation: 'horizontal',
									renderer: Ext.util.Format.numberRenderer('0,000')
                                }*/
                            }],
                            legend: {
                                docked: 'top'
                            }
    	    	        }
    				]
    			}
    		]
    	}
    ]

});