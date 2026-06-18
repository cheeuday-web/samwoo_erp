Ext.define('iPlusERP.view.WEIS310.WEIS314', {
	extend: 'Ext.panel.Panel',
	xtype: 'WEIS314',
	controller: 'WEIS314',
	viewModel: {
		type: 'WEIS314'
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
						type: 'vbox',
						align: 'stretch'
					},
					defaults: {
						margin: '0 0 5 5'
					},
					items: [
                        {
                            xtype: 'fieldcontainer',
                            margin: '0 0 1 0',
                            padding: '0 0 1 0',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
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
                        			// editable: false,
                        			enableKeyEvents: true,
                        			value: '4'
                        		},     
                                {
                        			xtype: 'combobox',
                        			itemId: 'cbo_CustCnt',
                        			name: 'CUST_CNT',
                        			fieldLabel: '매출업체수',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			displayField: 'CODENAME',
                        			valueField: 'CODE',
                        			bind: {
                        				store: '{Store_Customer_Cnt}'
                        			},
                        			// editable: false,
                        			enableKeyEvents: true,
                        			value: '10'
                        		}                                
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
                        	fieldLabel: 'Label',
                        	hideLabel: true,
                        	layout: {
                        		type: 'hbox',
                        	},
                        	items: [
                        		{
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    fieldLabel: '년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    width: 260,
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left'
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'G_YEAR',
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
                        			itemId: 'cbo_SessionGbn',
                        			name: 'SESSION_GBN',
                        			fieldLabel: '기간구분',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			displayField: 'GBN_NAME',
                        			valueField: 'SESS_GBN',
                        			bind: {
                        				store: '{cboStore_SessionGbn}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'GBN_Y'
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
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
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
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},     
                    		]
                        }
					]
				}
			]
		}
	],
	/*
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		},
    	{
            xtype: 'form',
            flex: 1,
            padding: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
					padding: '0 0 5 5',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    collapsible: true,
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            margin: '0 0 1 0',
                            padding: '0 0 1 0',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
// align: 'stretch'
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
                        			xtype: 'combobox',
                        			itemId: 'cbo_UnitGbn',
                        			name: 'UNIT_GBN',
                        			fieldLabel: '단위',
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
                        			// editable: false,
                        			enableKeyEvents: true,
                        			value: '1'
                        		},     
                                {
                        			xtype: 'combobox',
                        			itemId: 'cbo_CustCnt',
                        			name: 'CUST_CNT',
                        			fieldLabel: '매출업체수',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'CODENAME',
                        			valueField: 'CODE',
                        			bind: {
                        				store: '{Store_Customer_Cnt}'
                        			},
                        			// editable: false,
                        			enableKeyEvents: true,
                        			value: '10'
                        		}                                
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
// flex: 1,
                        	margin: '0 0 1 0',
                        	padding: '0 0 1 0',
                        	fieldLabel: 'Label',
                        	hideLabel: true,
                        	layout: {
                        		type: 'hbox',
// align: 'stretch'
                        	},
                        	items: [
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
                                            itemId: 'G_YEAR',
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
                        			itemId: 'cbo_SessionGbn',
                        			name: 'SESSION_GBN',
                        			fieldLabel: '기간구분',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'GBN_NAME',
                        			valueField: 'SESS_GBN',
                        			bind: {
                        				store: '{cboStore_SessionGbn}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'GBN_Y'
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
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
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
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},     
                    		]
                        },
                    ]
                }
            ]
        },
    ],*/
    items: [
    	{
    		xtype: 'panel',
    		layout: {
    			type: 'vbox',
    			align: 'stretch'
    		},
    		items: [
    			{
    	            xtype: 'grid',
    	            itemId: 'Customer_Info',
    	            flex: 1.2,
    	            bind: '{Store_Customer_Info}',
    	            viewConfig: {
    	                emptyText: '<center>데이터가 없습니다.</center>',
    	                stripeRows: true,
    	                enableTextSelection: false
    	            },
    	            columns: [
    	            	{
    	                    xtype: 'rownumberer',
    	                    style: 'text-align:center;',
    	                    width: 85,
    	                    align: 'center',
    	                    dataIndex: 'RANKING1',
    	                    text: '올해순위'
    	                },
    	                {
    	                    xtype: 'gridcolumn',
    	                    align: 'left',
    	                    style: 'text-align:center;',
    	                    dataIndex: 'CUSTOMER_NAME',
    	                    text: '거래처',
    	                    width: 200,
    	                },
    	                {
    	                    xtype: 'numbercolumn',
    	                    align: 'end',
    	                    style: 'text-align:center;',
    	                    dataIndex: 'LAST_YEAR',
    	                    text: '작년',
    	                    width: 100
    	                },
    	                {
    	                    xtype: 'numbercolumn',
    	                    align: 'end',
    	                    style: 'text-align:center',
    	                    dataIndex: 'CUR_YEAR',
    	                    text: '이번년도',
    	                    width: 100,
    	                   /*
							 * renderer: function(value, meta, record, rowIndex,
							 * colIndex, store) { if(record.get('CUR_YEAR')){ if
							 * (value>2) { return value = '-'; } } }
							 */
    	                },
						    	
    	                {
    	                    xtype: 'numbercolumn',
    	                    align: 'end',
    	                    style: 'text-align:center',
    	                    dataIndex: 'DIST',
    	                    text: '증감액',
    	                    width: 100,
    	                },
    	                {
    	                    align: 'end',
    	                    style: 'text-align:center',
    	                    dataIndex: 'DECR',
    	                    text: '증감율',
    	                    width: 100,
    	                    renderer:function(value,meta, record){
    	                    	return value + '%';
    	                    },
    	                    
    	                    
    	                },
    	                {
                			xtype: 'numbercolumn',
                			style: 'text-align:center;',
                			dataIndex: 'RANKING2',
                			text: '전년순위',
                			align: 'end',
                			width: 100,
                			format: '0',
                			menuDisabled: true,
    	                	autoSizeColumn: true,
    	                	exportRenderer: true,
					        summaryRenderer: function(value, summaryData, dataIndex) {
					            return value > 0 ? Ext.util.Format.number(value, '0') : '';
					        },
					        renderer: function(value, meta, record, rowIndex, colIndex, store) {
					        	if(record.get('LAST_YEAR')== 0){  
						    		return '-';	
						    	}else{
						    		return value;
						    	}
						    }
                		  },
                		  {
                			xtype: 'numbercolumn',
                			style: 'text-align:center;',
                			dataIndex: 'RANK',
                			text: '순위변동',
                			align: 'end',
                			width: 100,
                			format: '0',
                			menuDisabled: true,
    	                	autoSizeColumn: true,
    	                	exportRenderer: true,
					        summaryRenderer: function(value, summaryData, dataIndex) {
					            return value > 0 ? Ext.util.Format.number(value, '0') : '';
					        },
					        renderer: function(value, meta, record, rowIndex, colIndex, store) {
						    	if(record.get('RANK') && record.get('RANKING2') && record.get('CUR_YEAR') && record.get('LAST_YEAR')){  
						    		if (value < 0 ) {
						    			if(record.get('LAST_YEAR') == 0){
						    				return value = "-"
						    			}else {
						    				meta.tdStyle = 'font-weight:bold;border:1px solid #fff;color:red;';
						    				return value = '<i class="fa fa-arrow-down"></i> &nbsp&nbsp' + value;
						    			}
									}else if(value == 0 || value==record.get('RANKING2') || record.get('CUR_YEAR') == 0 || record.get('LAST_YEAR') == 0){
										return value = "-"
									}else{
										meta.tdStyle = 'font-weight:bold;border:1px solid #fff;color:blue;';
										return value = '<i class="fa fa-arrow-up"></i>  &nbsp&nbsp'+ value;
									}	
						    	}
						    }
                		  },
    	
    	                {
    	                    xtype: 'numbercolumn',
    	                    align: 'end',
    	                    style: 'text-align:center;',
    	                    dataIndex: 'SUM_RESULT',
    	                    text: '매출비중',
    	                    width: 100,
    	                    renderer:function(value,meta, record){
    	                    	return value + '%';
    	                    }
						},{
    	                    text: '매출액패턴',
    	                    width: 200,
							style: 'text-align:center;',
    	                    xtype: 'widgetcolumn',
    	                    dataIndex: 'PROD_LIST',
    	                    widget: {
    	                        xtype: 'sparklineline',
        	                  tipTpl: 'Value: {y:number("00.00")}',
    	                }
						}
    	            ]    	        
    			},
     	        {
    	            flex: 1,
    	            layout: {
    	                type: 'vbox',
    	                align: 'stretch'
    	            },
    	            items: [
    	                {
    	                	 xtype: 'cartesian',
             	            itemId: 'chart_EquipQty',
    	    	          // itemId: 'chart_All',
    	    	            flex: 1,
    	                    background: '#F3F4F5',
    	                    bind: {
            	            	store: '{chartStore_EquipQty}'
            	            },
                            background: '#F3F4F5',
                            innerPadding: {
                            	top: 25 // top,left,right,bottom
                            },
    	                    
    	    	            axes: [{
    	    	                type: 'numeric',
    	    	                position: 'left',
    	    	                adjustByMajorUnit: true,
    	    	                grid: true,
    	    	                fields: ['LAST_YEAR' , 'CUR_YEAR'],    	    	              
    	    	                renderer: 'onAxisLabelRender',
    	    	                minimum: 0
    	    	            }, {
    	    	                type: 'category',
    	    	                position: 'bottom',
    	    	                grid: true,
    	    	                fields: ['CUSTOMER_NAME'],
    	    	                label: {
    	    	                	fontWeight: 'bold'
    	    	                }
    	    	            }],
    	    	           series: [{
    	    	                type: 'bar',
    	    	                title:  [ '거래처' ],
    	    	                xField: 'CUSTOMER_NAME',
    	    	                yField: ['LAST_YEAR' , 'CUR_YEAR'], 
    	    	                stacked: false,
    	    	                tooltip: {
    	    	                    trackMouse: true,
    	    	                    renderer: 'onBarTipRender'
    	    	                },
    	                        subStyle: {
    	                            strokeStyle: ['#d63c64', '#39a8c9'],
    	                            fill: ['#d63c64', '#39a8c9']
    	                        },
/*                                label: {
                                	field: ['LAST_YEAR' , 'CUR_YEAR'], 
                                	display: 'outside',
// color: '#FFF',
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
    	    ]
    	}
    ]
    	
});