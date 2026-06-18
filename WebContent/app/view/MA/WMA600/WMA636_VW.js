/***************************************************************************
 * 프로그램명 : 구매자재 > 수불관리 > 기초수불등록
 * 파  일  명 : WMA636_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.16
 * 수정이력 
 *    1. 2020.03.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 기초수불등록
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA600.WMA636_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WMA636_VW',
	controller: 'WMA636_CT',
	viewModel: {
		type: 'WMA636_ST'
	},
    layout: {
        type: 'hbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		},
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
			items: [
				{
					xtype: 'fieldcontainer',
					layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
		                            xtype: 'fieldcontainer',
		                            layout: 'hbox',
		                            fieldLabel: '조회년도',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
		                            width: 200,
		                            items: [
		                                {
		                                    xtype: 'button',
		                                    itemId: 'btn_ArrowLeft',
		                                    iconCls: 'x-fa fa-angle-left'
		                                },
		                                {
		                                    xtype: 'datefield',
		                                    itemId: 'df_year',
		                                    fieldStyle: 'text-align:center;',
		                                    format: 'Y',
		                                    width: 50,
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
									xtype: 'button',
									text: '선택사항',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									ytype: true,
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 0 0'
										},
										items: [
											{
												xtype: 'combobox',
												itemId: 'cboPlant',
												emptyText: '회사명',
												autoEl: {
													'data-qtip': "회사명"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_Plant}'
												},
												forceSelection: true
											},
											{
			                                    xtype: 'combobox',
			                                    itemId: 'cboWarehouse',
			                                    emptyText: '창고',
			                                    autoEl: {
			                                        'data-qtip': "창고"
			                                    },
			                                    bind: {
			                                        store: '{cboStore_Warehouse}'
			                                    },
												queryMode: 'local',
												displayField: 'WAREHOUSE_NAME',
												valueField: 'WAREHOUSE_CODE',
												forceSelection: true,
												triggers: {
											        clear: {
						                                cls: 'x-form-clear-trigger',
						                                hidden: true,
								                        hideOnReadOnly: false,
						                                handler: 'onClearTriggerClick'
						                            }
						                        }
			                    			},
			                                {
			                                    xtype: 'combobox',
			                                    itemId: 'cbo_MaterialFlag',
			                                    emptyText: '품목계정',
			                                    autoEl: {
			                                        'data-qtip': '품목계정'
			                                    },
			                                    bind: {
			                                        store: '{cboStore_MaterialFlag}'
			                                    },
			                                    queryMode: 'local',
			                                    displayField: 'CODE_NAME',
			                                    valueField: 'CODE_ID',
												forceSelection: true,
												triggers: {
											        clear: {
						                                cls: 'x-form-clear-trigger',
						                                hidden: true,
								                        hideOnReadOnly: false,
						                                handler: 'onClearTriggerClick'
						                            }
						                        }
			                                },
			                                {
			                                	xtype: 'combobox',
			                                	itemId: 'chk_ZERO_FLAG',
			                                	emptyText: '기초재고수량 0 제외여부',
			                                	autoEl: {
			                                		'data-qtip': '기초재고수량 0 제외여부'
			                                	},
			                                	bind: {
			                                		store: '{cboStore_ZeroFlag}'
			                                	},
			                                	queryMode: 'local',
			                                	displayField: 'CODE_NAME',
			                                	valueField: 'CODE_ID',
			                                	forceSelection: true
			                                },
											{
												xtype: 'toolbar',
												padding: '5 0',
												items: [
													{
														xtype: 'button',
														itemId: 'btn_OptionApply',
														ui: 'btnCls_other2',
														text: '적용하기'
													},
													'->',
													{
														xtype: 'button',
														itemId: 'btn_OptionReset',
														ui: 'btnCls_other3',
														text: '초기화'
													}
												]
											}
										]
									}
								},
								{
		                            xtype: 'tbspacer',
		                            flex: 1
		                        },
		                        {
		                            xtype: 'textfield',
		                            itemId: 'tf_Search',
		                            fieldLabel: '통합검색',
									emptyText: '품목코드, 품목명, 규격, 제조사, Part_No',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                        	labelWidth: 90,
		                            flex: 2,		
									checkChangeBuffer: 300,
		                            enableKeyEvents: true,							
									triggers: {
			                            clear: {
			                                cls: 'x-form-clear-trigger',
			                                handler: 'onClearTriggerClick',
			                                hidden: true
			                            }
			                        }
		                        }
							]
						}
					]
				}
			]
		}
    ],
    items:[
    	{
    		xtype: 'gridpanel',
    		itemId : 'grid_01',
            flex: 1,
            margin: '0 5 0 5',
			bind: {
				store: '{gridStore_01}'
			},
    		viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true
			},
			plugins: [
    			{ ptype: 'gridexporter' },
				{
    				ptype: 'cellediting',
    				clicksToEdit: 1
    			}
    		],
			features: [{
	            ftype: 'summary',
	            dock: 'bottom'
	        }],
			columns: [
				{
                	xtype: 'rownumberer',
					text : 'No',
					summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			        	return '합계';
			        }
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'ACT_NAME',
                	text: '품목계정',
                	align: 'center',
                	width: gColdWidth_MaterialCode
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    align: 'center',
                    width: gColdWidth_MaterialCode
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    width: gColdWidth_MaterialName
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    width: gColdWidth_MaterialSpec
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'MATERIAL_FLAG_NAME',
                	text: '품목계정',
                	align: 'left',
                	width: 100
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'MANUFACTORY',
                	text: '제조사',
                	width: gColdWidth_Manufactory
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'PART_NO',
                	text: 'Part No',
                	width: gColdWidth_PartNo
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'UNIT_NAME',
                	text: '단위',
                	align: 'center',
                	width: 60
                },
                {
                	xtype: 'gridcolumn',
                	dataIndex: 'WAREHOUSE_NAME',
                	text: '창고',
                	align: 'left',
                	width: 100
                },
             
                {
                	xtype: 'gridcolumn',
                	text: '기초재고',
                	columns: [
                		{
                        	xtype: 'numbercolumn',
                        	dataIndex: 'INVOICE_QTY',
                        	text: '수량',
                        	align: 'end',
                        	width: 130,
                        	format: '0,000.0',
                        	editor: {
                        		xtype: 'numberfield',
                        		format: '0,000.0',
                        		maskRe: /[0-9.]/,
                        		decimalPrecision: 1,
                                hideTrigger: true,
                        		keyNavEnabled: false,
                        		mouseWheelEnabled: false
                        	},
                        	exportStyle: {
                        		alignment: { horizontal: 'right' }
                        	},
                        	exportRenderer: true,
                        	exportSummaryRenderer: true,
                        	summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                return Ext.util.Format.number(value, '0,000.0');
                            }
                        },
                        {
                        	xtype: 'numbercolumn',
                        	dataIndex: 'INVOICE_UPRICE',
                        	text: '단가',
                        	align: 'end',
                        	width: 130,
                        	format: '0,000.0',
                        	exportStyle: {
                        		alignment: { horizontal: 'right' }
                        	},
                        	exportRenderer: true,
                        	exportSummaryRenderer: true,
                        	summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                return Ext.util.Format.number(value, '0,000.0');
                            }
                        },
                        {
                        	xtype: 'numbercolumn',
                        	dataIndex: 'INVOICE_PRICE',
                        	text: '금액',
                        	align: 'end',
                        	width: 130,
                        	format: '0,000.0',
                        	editor: {
                        		xtype: 'numberfield',
                        		format: '0,000.0',
                        		maskRe: /[0-9.]/,
                        		decimalPrecision: 1,
                                hideTrigger: true,
                        		keyNavEnabled: false,
                        		mouseWheelEnabled: false
                        	},
                        	exportStyle: {
                        		alignment: { horizontal: 'right' }
                        	},
                        	exportRenderer: true,
                        	exportSummaryRenderer: true,
                        	summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                return Ext.util.Format.number(value, '0,000.0');
                            }
                        }
                	]
                }
			]
    	}
    ]
});