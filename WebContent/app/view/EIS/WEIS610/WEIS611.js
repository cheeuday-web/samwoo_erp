Ext.define('iPlusERP.view.WEIS610.WEIS611', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS611',
    controller: 'WEIS611',
    viewModel: {
        type: 'WEIS611'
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
                            itemId: 'cbo_FactoryInfo',
                            name: 'FACTORY_CODE',
                            fieldLabel: '사업부',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 90,
							queryMode: 'local',
							displayField: 'CODE_NAME',
							valueField: 'CODE_ID',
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
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
				store: '{store_01}'
			},
			features: [{
		        ftype: 'summary',
		        dock: 'bottom'
		    }],
            columns: [
            	{
                    xtype: 'rownumberer',
                    style: 'text-align:center;',
                    align: 'center',
                    width: gColdWidth_RowNumber4,
                    text: '순위',
                    summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			            return '합계';
			        }
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'BUSINESS_NO',
                    text: '사업자번호',
                    style: 'text-align:center;',
                    align: 'center',
                    width: gColdWidth_BusinessNo,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_NAME',
                    text: '거래처명',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 250,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'SALES_CHARGE_NAME',
                    text: '담당자',
                    style: 'text-align:center;',
                    align: 'center',
                    width: gColdWidth_BaseNm,
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SLIP_AMT',
                    text: '금액',
                    style: 'text-align:center;',
                    align: 'end',
                    format : '0,000',
                    width: gColdWidth_AccAmount,
                    summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			            return Ext.util.Format.number(value, '0,000');
			        }
                },
            ]
        }
    ]

});