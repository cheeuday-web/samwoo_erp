Ext.define('iPlusERP.view.WEIS310.WEIS311', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS311',
    
	controller: 'WEIS311',
	viewModel: {
		type: 'WEIS311'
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
            flex: 1,
            title: replaceLocale('상세검색'),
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
            items:[
            	{
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items:[
                    	{
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items:[
//                                {
//                                	xtype: 'combobox',
//                                    itemId: 'cbo_FactoryInfo',
//                                    name: 'FACTORY_CODE',
//		                            fieldLabel: '회사명',
//		                            labelAlign: 'right',
//		                            labelSeparator: ' ',
//                                    labelWidth: 90,
//									queryMode: 'local',
//									displayField: 'FACTORY_NAME',
//									valueField: 'FACTORY_CODE',
//									bind: {
//										store: '{cboStore_FactoryInfo}'
//									},
//									editable: false,
//									enableKeyEvents: true
//                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_ProdDept',
                                    name: 'PROD_DEPT',
		                            fieldLabel: '사업부',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_ProdDept}'
									},
									editable: false,
									enableKeyEvents: true,
                                    triggers: {
                                    	clear: {
                                    		cls: 'x-form-clear-trigger',
                                    		hidden: true,
                                    		hideOnReadOnly: false,
                                    		handler: 'onClearTrigger'
                                    	}
                                    },
                                    value: ''
                                },
     /*                           {
                                    xtype: 'displayfield',
                                    itemId: 'df_infoMsg',
                                    value: '<span style="color:red;">* 단위: 톤(t)</span>'
                                },*/
                                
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
                        		}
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
//                            flex: 1,
                            margin: '0 0 1 0',
                            padding: '0 0 1 0',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
//                                align: 'stretch'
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
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_FactoryInfo}'
									},
									editable: false,
									enableKeyEvents: true
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_ProdDept',
                                    name: 'PROD_DEPT',
                                    fieldLabel: '사업부',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
                                    margin: '0 25 0 0',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_ProdDept}'
									},
									editable: false,
									enableKeyEvents: true,
                                    triggers: {
                                    	clear: {
                                    		cls: 'x-form-clear-trigger',
                                    		hidden: true,
                                    		hideOnReadOnly: false,
                                    		handler: 'onClearTrigger'
                                    	}
                                    }
                                },
                                {
                                    xtype: 'displayfield',
                                    itemId: 'df_infoMsg',
                                    margin: '0 25 0 60',
                                    hidden : true,
                                    value: '<span style="color:red;">* 단위: 톤(t)</span>'
                                },                                
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
//                            flex: 1,
                        	margin: '0 0 1 0',
                        	padding: '0 0 1 0',
                        	fieldLabel: 'Label',
                        	hideLabel: true,
                        	layout: {
                        		type: 'hbox',
//                                align: 'stretch'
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
    ],
    */
    items: [

    			{
                    xtype: 'grid',
                    itemId: 'grid_Month',
                    flex: 1,
                    bind: '{gridStore_Month}',
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: false
                    },
                    columns: [
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'YEAR_TITLE',
                            text: '구분',
                            width: 80,
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY01',
                            text: '1월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY02',
                            text: '2월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY03',
                            text: '3월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY04',
                            text: '4월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY05',
                            text: '5월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY06',
                            text: '6월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY07',
                            text: '7월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY08',
                            text: '8월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY09',
                            text: '9월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY10',
                            text: '10월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY11',
                            text: '11월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY12',
                            text: '12월',
                            format: '0,000',
							sortable : false,
				            menuDisabled: true
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align: center;',
                            dataIndex: 'PROD_QTY_TOT',
                            text: '합계',
                            format: '0,000',
                            width: 100,
							sortable : false,
				            menuDisabled: true
                        }              
                    ]
                },             
    	        {
                    flex: 3,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    items: [
                        {
            	            xtype: 'cartesian',
            	            itemId: 'chart_Month',
            	            flex: 1,
            	            bind: {
            	            	store: '{chartStore_Month}'
            	            },
                            background: '#F3F4F5',
                            innerPadding: {
                            	top: 25 //top,left,right,bottom
                            },
            	            axes: [{
            	                type: 'numeric',
            	                position: 'left',
            	                adjustByMajorUnit: true,
            	                grid: true,
            	                fields: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
            	                renderer: 'onAxisLabelRender',
            	                minimum: 0
            	            }, {
                	                type: 'category',
                	                position: 'bottom',
                	                grid: true,
                	                fields: ['IMONTH'],
                	                label: {
                	                	fontWeight: 'bold'
                	                }
                	            }],
                    	            series: [{
                    	                type: 'bar',
                    	                title: [ '2019년', '2020년' ],
                    	                xField: 'IMONTH',
                    	                yField: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                    	                stacked: false,
                    	                tooltip: {
                    	                    trackMouse: true,
                    	                    renderer: 'onBarTipRender_Month'
                    	                },
                                        subStyle: {
                                            strokeStyle: ['#39a8c9', '#e45353'],
                                            fill: ['#39a8c9', '#e45353']
                                        },
                                        label: {
                                        	field: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                                        	display: 'outside',
//                                        	color: '#FFF',
                                        	orientation: 'horizontal'
                                        }
                    	            }],
                	            legend: {
                	                docked: 'top'
                	            }
            	        }
                    ]
                }
    	    ]

});