/***************************************************************************
 * 프로그램명 : 구매자재관리>수불관리>수불단가등록
 * 파  일  명 : WMA642_VW
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.06.17
 * 수정이력 
 *    1. 2020.06.17
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수불단가등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA600.WMA642_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA642_VW',
    controller: 'WMA642_CT',
    viewModel: {
        type: 'WMA642_ST'
    },
    layout: {
        type: 'vbox',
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
					layout: 'hbox',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
                                	xtype : 'fieldcontainer',
                                	layout : 'hbox',
                                	items:[
                                		{
                                    		xtype: 'fieldcontainer',
                                    		layout: {
                                    			type: 'hbox',
                                    			align: 'stertch'
                                    		},
                                            fieldLabel: '조회월',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            labelWidth: 90,
                                            width: 300,
                                            hidden: true,
                                            items: [
                                            	{
                                            		xtype: 'button',
                                            		itemId: 'btn_ArrowLeft',
                                            		iconCls: 'x-fa fa-angle-left fa-2x'
                                            	},
                                            	{
                                            		xtype: 'datefield',
                                            		itemId: 'df_Search_Month',
                                            		fieldStyle: 'text-align:center;',
                                                    labelWidth: 85,
                                                    width: 100,
        											format: 'Y-m',
        											value: new Date(),
        											readOnly: true,
        											editable: false
                                            	},
                                            	{
                                            		xtype: 'button',
                                            		itemId: 'btn_ArrowRight',
                                            		iconCls: 'x-fa fa-angle-right fa-2x'
                                            	}
                                            ]
                                    	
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
												itemId: 'cboFactory',
												emptyText: '회사명',
												autoEl: {
													'data-qtip': "회사명"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{cboStore_Factory}'
												},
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
									xtype: 'button',
									text: '품목계정',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									ytype: true,
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 5 0'
										},
										items: [
											{
			        							xtype: 'panel',
			        							title: '품목계정',
			                                    itemId : 'panel_01',
			        							ui: 'panelCls_04',
			        		                    layout: {type:'vbox', align:'left', pack: 'center'},
			        							border: true,
			        							scrollable: true
			        						},
											{
												xtype: 'toolbar',
												padding: '5 0',
												hidden: true,
												items: [
													{
														xtype: 'button',
														itemId: 'btn_OptionApply02',
														ui: 'btnCls_other2',
														text: '적용하기'
													},
													'->',
													{
														xtype: 'button',
														itemId: 'btn_OptionReset02',
														ui: 'btnCls_other3',
														text: '초기화'
													}
												]
											}
										]
									}
								},
								{
									xtype: 'button',
									text: '창고',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									ytype: true,
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 5 0'
										},
										items: [
											{
			        							xtype: 'panel',
			        							title: '창고',
			        							itemId : 'panel_02',
			        							height: 140,
			        							ui: 'panelCls_05',
			        		                    layout: {type:'vbox', align:'left', pack: 'center'},
			        							border: true,
			        							scrollable: true
			        						},
											{
												xtype: 'toolbar',
												padding: '5 0',
												hidden: true,
												items: [
													{
														xtype: 'button',
														itemId: 'btn_OptionApply03',
														ui: 'btnCls_other2',
														text: '적용하기'
													},
													'->',
													{
														xtype: 'button',
														itemId: 'btn_OptionReset03',
														ui: 'btnCls_other3',
														text: '초기화'
													}
												]
											}
										]
									}
								}
							]
						},
						{
		                    xtype: 'tbspacer',
		                    flex: 1
		                },
		                {
		                    xtype: 'textfield',
		                    itemId: 'tf_Search',
		                    fieldLabel: '품목통합검색',
		                    labelAlign: 'right',
		                    labelSeparator: ' ',
		                	labelWidth: 90,
		                    flex: 1,		
		                    margin: '0 0 5 0',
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
	],
	items: [
    	{
    		xtype: 'gridpanel',
    		itemId: 'grid_01',
    		flex: 1,
    		bind:{
            	store : '{store_01}'
            },
    		viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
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
		    dockedItems: [
		    	{
		    		 xtype: 'panel',
                     title: replaceLocale('월 수불단가'),
                     bodyPadding: '5 0 0 0',
                     layout: {
                         type: 'vbox',
                         align: 'stretch'
                     },
                     tools: [
		    			{
		    				xtype: 'fieldcontainer',
		                    margin: 0,
		                    fieldLabel: 'Label',
		                    hideLabel: true,
		                    layout: {
		                        type: 'hbox',
		                        align: 'stretch',
		                        padding: '0 0 1px 0'
		                    },
		                    items: [
		                    	{
		                    		xtype: 'fieldcontainer',
		                    		layout: {
		                    			type: 'hbox',
		                    			align: 'stertch'
		                    		},
		                            fieldLabel: '기준년월',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
		                            width: 270,
		                            items: [
		                            	{
		                            		xtype: 'button',
		                            		itemId: 'btn_ArrowLeft',
		                            		iconCls: 'x-fa fa-angle-left fa-2x'
		                            	},
		                            	{
		                            		xtype: 'datefield',
		                            		itemId: 'df_Search_Date',
		                            		fieldStyle: 'text-align:center;',
		                                    labelWidth: 85,
		                                    width: 80,
											format: 'Y',
											value: new Date(),
											readOnly: true,
											editable: false
		                            	},
		                            	{
		                            		xtype: 'button',
		                            		itemId: 'btn_ArrowRight',
		                            		iconCls: 'x-fa fa-angle-right fa-2x'
		                            	}
		                            ]
		                    	},
		                    ]
		    			}
		    		]
		    	}
		    ],
	        columns: [
	        	{
	            	xtype: 'rownumberer',
					text : 'No',
					locked: true,
					summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			        	return '합계';
			        }
	            },
				{
	            	xtype: 'gridcolumn',
					dataIndex: 'ACT_NAME',
					text: '품목계정',
					style: 'text-align:center;',
					width: gColdWidth_MaterialCode,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_CODE',
					text: '품목코드',
					style: 'text-align:center;',
					align: 'center',
					width: gColdWidth_MaterialCode,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WAREHOUSE_NAME',
					text: '창고',
					style: 'text-align:center;',
					width: 110,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_NAME',
					text: '품목명',
					style: 'text-align:center;',
					width: gColdWidth_MaterialName,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_SPEC',
					text: '규격',
					style: 'text-align:center;',
					width: gColdWidth_MaterialSpec,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MANUFACTORY',
					text: '제조사',
					style: 'text-align:center;',
					width: gColdWidth_Manufactory,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PART_NO',
					text: 'Part No',
					style: 'text-align:center;',
					width: gColdWidth_PartNo,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'UNIT_NAME',
					text: '단위',
					style: 'text-align:center;',
					align: 'center',
					width: gColdWidth_Unit,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					text: ((new Date()).getFullYear()).toString() + '년도',
					style: 'text-align:center;',
					align: 'center',
					columns: [
						{
							xtype: 'numbercolumn',
							text: '1월',
							dataIndex: 'VALUE_01',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
		                        xtype: 'numberfield',
		                        fieldStyle: 'text-align:right;',
		                        decimalPrecision: 1,
		                        selectOnFocus: true,
		                        hideTrigger: true,
		                        keyNavEnabled: false,
		                        mouseWheelEnabled: false
		                    },
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '2월',
							dataIndex: 'VALUE_02',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '3월',
							dataIndex: 'VALUE_03',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '4월',
							dataIndex: 'VALUE_04',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '5월',
							dataIndex: 'VALUE_05',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '6월',
							dataIndex: 'VALUE_06',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '7월',
							dataIndex: 'VALUE_07',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '8월',
							dataIndex: 'VALUE_08',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '9월',
							dataIndex: 'VALUE_09',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '10월',
							dataIndex: 'VALUE_10',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '11월',
							dataIndex: 'VALUE_11',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
						{
							xtype: 'numbercolumn',
							text: '12월',
							dataIndex: 'VALUE_12',
							style: 'text-align:center;',
							align: 'end',
							format: '0,000.0',
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
		                    renderer: 'onRenderer_UPRICE'
						},
					]
				}
	        ]
		}
	]
//    items: [
//        {
//            xtype: 'tabpanel',
//            flex: 1,
//            margin: '0 10 0 10',
//            activeTab: 0,
//            items: [
//                {
//                    xtype: 'panel',
//                    title: '월 수불단가',
//                    layout: {
//                        type: 'vbox',
//                        align: 'stretch'
//                    },
////                    dockedItems: [
////                    	{
////                    		xtype: 'toolbar',
////                    		dock: 'top',
////                    		items: [
////                    			{
////                    				xtype: 'fieldcontainer',
////		                            margin: 0,
////		                            fieldLabel: 'Label',
////		                            hideLabel: true,
////		                            layout: {
////		                                type: 'hbox',
////		                                align: 'stretch',
////		                                padding: '0 0 1px 0'
////		                            },
////		                            items: [
////		                            	{
////		                            		xtype: 'fieldcontainer',
////                                    		layout: {
////                                    			type: 'hbox',
////                                    			align: 'stertch'
////                                    		},
////                                            fieldLabel: '기준년월',
////                                            labelAlign: 'right',
////                                            labelSeparator: ' ',
////                                            labelWidth: 60,
////                                            width: 270,
////                                            items: [
////                                            	{
////                                            		xtype: 'button',
////                                            		itemId: 'btn_ArrowLeft',
////                                            		iconCls: 'x-fa fa-angle-left fa-2x'
////                                            	},
////                                            	{
////                                            		xtype: 'datefield',
////                                            		itemId: 'df_Search_Date',
////                                            		fieldStyle: 'text-align:center;',
////                                                    labelWidth: 85,
////                                                    width: 80,
////        											format: 'Y',
////        											value: new Date(),
////        											readOnly: true,
////        											editable: false
////                                            	},
////                                            	{
////                                            		xtype: 'button',
////                                            		itemId: 'btn_ArrowRight',
////                                            		iconCls: 'x-fa fa-angle-right fa-2x'
////                                            	}
////                                            ]
////		                            	},
////		                            ]
////                    			}
////                    		]
////                    	}
////                    ],
//                }
//            ]
//        }
//    ]
});