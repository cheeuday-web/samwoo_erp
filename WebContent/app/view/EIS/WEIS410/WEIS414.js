Ext.define('iPlusERP.view.EIS.WEISE410.WEIS414', {
	extend: 'Ext.panel.Panel',
	xtype: 'WEIS414_VW',

	controller: 'WEIS414',
	viewModel: {
		type: 'WEIS414'
    },
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
    layout: 'fit',
	tbar: [
		{
			xtype: 'fieldset',
			title: '조회조건',
			collapsible: true,
			collapsed: false,
			flex: 1,
			layout: 'hbox',
			items: [
				{
					xtype:'fieldcontainer',
					layout: 'vbox',
					items :[
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							margin: '0 0 1 0',
							items: [
								{
                                    xtype: 'combobox',
                                    margin: '0 25 1 0',
                                    itemId : 'cboFactory',
                                    fieldLabel: '회사명',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID', 
									bind: {
										store: '{cboStore_Factory}'
									},
									editable: false
                                },
                                {
								    xtype: 'datefield',
								    margin: 0,
								    fieldLabel: '작성일',
								    labelAlign: 'right',
								    labelSeparator: ' ',
	                                itemId : 'dtFromdate',
								    labelWidth: 90,
									format: 'Y-m-d',	
                                },
                                {
                                	xtype: 'label',
                                	padding: '5 7 0 7',
                                	text: '~'
                                },
                                {
								    xtype: 'datefield',
								    margin: '0 25px 0 0',
								    labelAlign: 'right',
								    labelSeparator: ' ',
	                                itemId : 'dtTodate',
								    labelWidth: 90,
									format: 'Y-m-d',
                                },
                                {
		                            xtype: 'combobox',
		                            itemId: 'combo_01',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '품목계정',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 90,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_01}'
									},
									value: '',
									editable: false,
									enableKeyEvents: true,
		                        },
							]
						},
						{
							
							xtype: 'fieldcontainer',
							layout: 'hbox',
							margin: '0 0 1 0',
							items: [
								{
									xtype: 'textfield',
                                    margin: '0 25 0 0',
                                    fieldLabel: '거래처',
                                    name : 'CUSTOMER_NAME',
                                    itemId : 'tfCustName',
                                    labelAlign: 'right',
                                    enableKeyEvents: true,
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    triggers: {
        								search: {
//        									cls: 'x-form-search-trigger',
        									cls: 'x-form-search-trigger',
        			                        hideOnReadOnly: false,
        						            handler: 'onOpenWindow'
        						        },
        						        clear: {
        	                                cls: 'x-form-clear-trigger',
        	                                hidden: true,
        			                        hideOnReadOnly: false,
        	                                handler: 'onClearTrigger'
        	                            }
        							}
								},
								{
                                    xtype: 'textfield',
                                    margin: '0 25 0 0',
                                    fieldLabel: '구매처코드',
                                    name : 'CUSTOMER_CODE',
                                    itemId : 'tfCustCode',
                                    labelAlign: 'right',
					               
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    hidden : true
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_MATERIAL_NAME',
                                    fieldLabel: '품목명',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
									enableKeyEvents: true,
									triggers: {
										search: {
											cls: 'x-form-search-trigger',
											hideOnReadOnly: false,
											handler: 'onOpenWindow'
										},
										clear: {
											cls: 'x-form-clear-trigger',
											hidden: true,
											hideOnReadOnly: false,
											handler: 'onClearTrigger'
										}
									}
                                },
                                {
                                	xtype: 'textfield',
                                	itemId: 'tf_MATERIAL_CODE',
                                	hidden: true
                                },
							]
                        }
					]
				}
			]
		}
	],
	items: [
		{
			xtype: 'grid',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			plugins: [
				{
    				ptype: 'gridexporter',
				}
			],
			features: [
				{
			        ftype: 'summary',
			        dock: 'bottom'
				}
			],
			viewConfig: {
				emptyText: '<center>조회내역이 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
			},
			columns: [

                {
                    xtype: 'rownumberer',
                    style: 'text-align:center;',
                    width: 50,
                    align: 'center',
                    text: 'No',
                    exportSummaryRenderer: true,
                    summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex, meta) {
			        	return '합계';
			        }
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 200,
                	dataIndex: 'CUSTOMER_NAME',
                	align: 'left',
                	text: '업체명',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                },
                {
                	xtype: 'datecolumn',
                	style: 'text-align:center;',
                	align: 'center',
                	sortable: true,
					menuDisabled: true,
					draggable: false,
					exportRenderer: true,
                	width: 120,
                	dataIndex: 'CUR_APPLY_DATE',
                	format: 'Y-m-d',
                	text : '적용일자',                	
                }, 
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 100,
                	align: 'center',
                	dataIndex: 'MATERIAL_CODE',
                	text: '품목코드',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 200,
                	dataIndex: 'MATERIAL_NAME',
                	align: 'left',
                	text: '품목명',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 200,
                	dataIndex: 'MATERIAL_SPEC',
                	align: 'left',
                	text: '규격',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                },
                {
                	xtype : 'numbercolumn',
                	text: '기존가',
                	dataIndex: 'PRV_UPRICE',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000.0',
                },
                {
                	xtype : 'numbercolumn',
                	text: '조정가',
                	dataIndex: 'CUR_UPRICE',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000.0',
                },
                {
                	xtype : 'numbercolumn',
                	text: '조정액',
                	dataIndex: 'ADJ_UPRICE',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000.0',
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 100,
                	dataIndex: 'ADJ_RATIO',
                	align: 'end',
                	text: '인상율',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	exportRenderer: true,
                	renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
                    	return Ext.util.Format.number(value, '#,###.00')+'%';
                    },
                },
                {
                	xtype : 'numbercolumn',
                	text: '입고수량',
                	dataIndex: 'INPUT_QTY',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000',
                	exportRenderer: true,
                	exportSummaryRenderer: true,
                	summaryType: 'sum',
    				summaryRenderer: function(value) {
    					return Ext.util.Format.number(value, '0,000');
    				}
                },
                {
                	xtype : 'numbercolumn',
                	text: '인상액',
                	dataIndex: 'UP_UPRICE',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000',
                	exportRenderer: true,
                	exportSummaryRenderer: true,
                	summaryType: 'sum',
    				summaryRenderer: function(value) {
    					return Ext.util.Format.number(value, '0,000');
    				}
                },
                {
                	xtype : 'numbercolumn',
                	text: '구매총액',
                	dataIndex: 'INPUT_AMT',
                	style: 'text-align:center;',
                	align : 'end',
                	width: 100,
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                	format: '0,000',
                	exportRenderer: true,
                	exportSummaryRenderer: true,
                	summaryType: 'sum',
    				summaryRenderer: function(value) {
    					return Ext.util.Format.number(value, '0,000');
    				}
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                	width: 200,
                	dataIndex: 'BIGO',
                	align: 'left',
                	text: '비고',
                	sortable: true,
                	menuDisabled: true,
                	draggable: false,
                },
                
			]
		}
	]
});