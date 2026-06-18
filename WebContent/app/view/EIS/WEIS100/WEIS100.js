Ext.define('iPlusERP.view.WEIS100.WEIS100', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS100',
    controller: 'WEIS100',
    viewModel: {
        type: 'WEIS100'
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
                            fieldLabel: '사업부',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 90,
							queryMode: 'local',
							displayField: 'CODE_NAME',
							valueField: 'CODE_ID',
							hidden : true,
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
//                        		{
//                        			xtype: 'combobox',
//                        			itemId: 'cbo_Session1',
//                        			name: 'SESSION1',
//                        			fieldLabel: '기간',
//                        			labelAlign: 'right',
//                        			labelSeparator: ' ',
//                        			labelWidth: 90,
//                        			queryMode: 'local',
//                        			margin: '0 0 0 0',
//                        			displayField: 'SESS_NAME',
//                        			valueField: 'SESS',
//                        			bind: {
//                        				store: '{cboStore_Session_Temp}'
//                        			},
//                        			//editable: false,
//                        			enableKeyEvents: true,
//                        			value: '01'
//                        		},     
//                        		{
//                                    xtype: 'label',
//                                    padding: '6 7 0 7',
//                                    text: '~'
//                                },
//                        		{
//                        			xtype: 'combobox',
//                        			itemId: 'cbo_Session2',
//                        			name: 'SESSION2',
//                        			labelAlign: 'right',
//                        			labelSeparator: ' ',
//                        			labelWidth: 90,
//                        			queryMode: 'local',
//                        			displayField: 'SESS_NAME',
//                        			valueField: 'SESS',
//                        			bind: {
//                        				store: '{cboStore_Session_Temp}'
//                        			},
//                        			//editable: false,
//                        			enableKeyEvents: true,
//                        			value: '12'
//                        		}                             
                        	]
                        },
//                        {
//                			xtype: 'combobox',
//                			itemId: 'cbo_UnitGbn',
//                			name: 'UNIT_GBN',
//                			fieldLabel: '기간',
//                			labelAlign: 'right',
//                			labelSeparator: ' ',
//                			labelWidth: 90,
//                			queryMode: 'local',
//                			displayField: 'CODENAME',
//                			valueField: 'CODE',
//                			bind: {
//                				store: '{cboStore_UnitGbn}'
//                			},
//                			//editable: false,
//                			enableKeyEvents: true,
//                			value: '0'
//                		}
					]
				}
			]
		}
	],
    items: [
    	{
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
				store: '{store_01}'
			},
			features: [
				{
					ftype: 'summary',
					dock: 'bottom'
				}
			],
            columns: [
				{
					text: replaceLocale('구분'),
					align: 'center',
					dataIndex: 'SALES_MONTH'
				},
				{
					text: replaceLocale('CNT'),
					align: 'center',
					columns:[
						{
							xtype: 'numbercolumn',
							text: replaceLocale('매출액'),
							align: 'center',
							width : 110,
							dataIndex: 'SALES_CNT',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('생산액'),
							align: 'center',
							width : 110,
							dataIndex: 'PROD_CNT',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
								
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('비율(%)'),
							align: 'center',
							dataIndex: 'RATIO_CNT',
							format: '0,000.0',
							summaryType: function(records){
								
								var SalesAmt = 0;
								var ProdAmt = 0;
								
								records.forEach(function(record) {
								        SalesAmt += record.get('SALES_CNT');
								        ProdAmt += record.get('PROD_CNT');
							    });
								
								return ProdAmt / SalesAmt * 100.0 ;
									
							},
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('표준공수'),
							align: 'center',
							dataIndex: 'STD_COST_CNT',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('환산인원'),
							align: 'center',
							dataIndex: 'CHG_COST_CNT',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
					]
				},
				{

					text: replaceLocale('CAB'),
					align: 'center',
					columns:[
						{
							xtype: 'numbercolumn',
							text: replaceLocale('매출액'),
							align: 'center',
							width : 110,
							dataIndex: 'SALES_CAB',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('생산액'),
							align: 'center',
							width : 110,
							dataIndex: 'PROD_CAB',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('비율(%)'),
							align: 'center',
							dataIndex: 'RATIO_CAB',
							format: '0,000.0',
							summaryType: function(records){
															
								var SalesAmt = 0;
								var ProdAmt = 0;
								
								records.forEach(function(record) {
								        SalesAmt += record.get('SALES_CAB');
								        ProdAmt += record.get('PROD_CAB');
							    });
								
								return ProdAmt / SalesAmt * 100.0 ;
									
							},
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('표준공수'),
							align: 'center',
							dataIndex: 'STD_COST_CAB',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('환산인원'),
							align: 'center',
							dataIndex: 'CHG_COST_CAB',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
					]
				},
				{
					text: replaceLocale('EVC'),
					align: 'center',
					columns:[
						{
							xtype: 'numbercolumn',
							text: replaceLocale('매출액'),
							align: 'center',
							width : 110,
							dataIndex: 'SALES_EV',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('생산액'),
							align: 'center',
							width : 110,
							dataIndex: 'PROD_EV',
							format: '0,000',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('비율(%)'),
							align: 'center',
							dataIndex: 'RATIO_EV',
							format: '0,000.0',
							summaryType: function(records){
															
								var SalesAmt = 0;
								var ProdAmt = 0;
								
								records.forEach(function(record) {
								        SalesAmt += record.get('SALES_EV');
								        ProdAmt += record.get('PROD_EV');
							    });
								
								return ProdAmt / SalesAmt * 100.0 ;
									
							},
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('표준공수'),
							align: 'center',
							dataIndex: 'STD_COST_EV',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
						{
							xtype: 'numbercolumn',
							text: replaceLocale('환산인원'),
							align: 'center',
							dataIndex: 'CHG_COST_EV',
							format: '0,000.0',
							summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000.0');
                            },
						},
					]
				}
            ]
        }
    ]

});