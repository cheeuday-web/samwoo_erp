Ext.define('iPlusERP.view.WEIS610.WEIS613', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS613',
    controller: 'WEIS613',
    viewModel: {
        type: 'WEIS613'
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
                        			displayField: 'CODENAME',
                        			valueField: 'CODE',
                        			bind: {
                        				store: '{cboStore_UnitGbn}'
                        			},
                        			enableKeyEvents: true,
                        			value: '0'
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
    ],
    */
    items: [
        {
            xtype: 'tabpanel',
            flex: 1,
            margin: '0 10 0 10',
            activeTab: 0,
            items: [
                {
                    xtype: 'panel',
                    title: '담당자별 매출 현황',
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
							bind: {
                				store: '{store_01}'
                			},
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
                			
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                    width: gColdWidth_RowNumber3,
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
                                    align : 'center',
                                    dataIndex: 'SALES_CHARGE_NAME',
                                    width: gColdWidth_BaseNm,
                                    text: '구분'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'SLIP_AMT01',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    text: '1월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'SLIP_AMT02',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    text: '2월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },                                
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT03',
                                    text: '3월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT04',
                                    text: '4월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT05',
                                    text: '5월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT06',
                                    text: '6월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT07',
                                    text: '7월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT08',
                                    text: '8월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT09',
                                    text: '9월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT10',
                                    text: '10월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT11',
                                    text: '11월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT12',
                                    text: '12월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT_TOT',
                                    text: '합계',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000.00%',
                                    width: 70,
                                    dataIndex: 'SALES_RATIO',
                                    text: '비중'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SALES_ADD_AMT',
                                    text: '전기매출차이',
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
                    title: '거래처별 매출 현황',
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
                                    dataIndex: 'SLIP_AMT',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    text: '공급금액',
                                    summaryType: 'sum',
							        summaryRenderer: function(value, summaryData, dataIndex) {
							            return Ext.util.Format.number(value, '0,000');
							        }
                                },
                            ]
                        }
                    ],
                },
                {
                    xtype: 'panel',
                    title: '전년도 매출 비교',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            padding: '10 ',
                            itemId : 'grid_03',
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
                				store: '{store_03}'
                			},
                			columns: [
                                {
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                    width: gColdWidth_RowNumber3,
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
                                    dataIndex: 'YEAR_TITLE',
                                    width: 60,
                                    text: '구분'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'SLIP_AMT01',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    text: '1월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'SLIP_AMT02',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    text: '2월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },                                
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT03',
                                    text: '3월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT04',
                                    text: '4월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT05',
                                    text: '5월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT06',
                                    text: '6월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'center',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT07',
                                    text: '7월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT08',
                                    text: '8월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT09',
                                    text: '9월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT10',
                                    text: '10월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT11',
                                    text: '11월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT12',
                                    text: '12월',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    style: 'text-align:center;',
                                    align : 'end',
                                    format : '0,000',
                                    width: gColdWidth_Price,
                                    dataIndex: 'SLIP_AMT_TOT',
                                    text: '합계',
                                    summaryType: 'sum',
        					        summaryRenderer: function(value, summaryData, dataIndex) {
        					            return Ext.util.Format.number(value, '0,000');
        					        }
                                },
                            ]
                        }
                    ],
                
                }
            ]
        }
    ]

});