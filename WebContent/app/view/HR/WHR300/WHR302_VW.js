/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>근태항목설정
 * 파  일  명 : WIN302_VW.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.10.18
 * 수정이력 
 *    1. 2018.10.18
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근태항목설정 등록하는 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR300.WHR302_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR302_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR302_CT',
		'iPlusERP.store.HR.WHR300.WHR302_ST'
	],
	controller: 'WHR302_CT',

	viewModel: {
		type: 'WHR302_ST'
    },
    layout: 'fit',

	dockedItems: [
		    {
		      xtype: 'commonToolbar2',
		    },
		  ],

    items: [
        {
            xtype: 'panel',
            region: 'center',
            scrollable: 'vertical',
            layout: {
                type: 'vbox',
                align: 'stretch'
            },            
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    padding: '0 10 10 10',
                    items: [
                        {
                            xtype: 'fieldset',
                            flex: 1,
                            title: '조회조건',
                            margin: 0,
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
                                        padding: '0 0 1px 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'combobox',
                                            itemId: 'cboFactory',
                                            margin: '0 25px 0 0',
                                            fieldLabel: '회사명',
                                            beforeLabelTextTpl: [
        					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        						            ],
                                            labelWidth: 90,
                                            labelSeparator: ' ',
                                            labelAlign: 'right',
                                            queryMode: 'local',
        									displayField: 'CODE_NAME_FULL',
        									valueField: 'CODE_ID2', 
        									bind: {
        										store: '{cboStore_Factory}'
        									},
        									editable: false
                                        },
                                        {
                                            xtype: 'combobox',
                                            itemId: 'cboPayType',
                                            margin: '0 25px 0 0',
                                            fieldLabel: '급여형태',
                                            beforeLabelTextTpl: [
        					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        						            ],
                                            labelSeparator: ' ',
                                            labelAlign: 'right',
                                            labelWidth: 90,
                                            queryMode: 'local',
        									displayField: 'PAY_TYPE_NAME',
        									valueField: 'PAY_TYPE_CODE', 
        									bind: {
        										store: '{cboStore_PayType}'
        									},
        									editable: false,
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ],
            items: [
                {
                    xtype: 'panel',
                    flex : 1,
                    layout: {
                        type: 'hbox',
                        align: 'stretch',
                        padding: '0 10 0 10'
                    },

                    items: [
                        {
                            xtype: 'grid',
                            itemId : 'grid01',
                            flex: 1,
                            columnLines: true,
                			bind: {
                				store: '{store_01}'
                			},
                			viewConfig: {
                				emptyText: '<center>데이터가 없습니다.</center>',
                				stripeRows: false,
                				enableTextSelection: false
                			},
                			plugins: [{
                				ptype: 'cellediting',
                				clicksToEdit: 1
                			}],
                            columns: [
                            	{
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    width: gColdWidth_RowNumber3,
                                    text: 'No'
                                },
                            	{
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 200,
                                    dataIndex: 'SOO_NAME',
                                    text: '수당항목명'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 200,
                                    dataIndex: 'DS_NAME',
                                    text: '근태항목명',
                                    editor: {
                						xtype: 'textfield',
//                						reference: 'columns_tf01',
                						editable: false,
                						triggers: {
                							search: {
                								cls: 'x-fa fa-search',
                					            handler: 'onOpenWindow'
                					        }
                                        }
                					},
                					renderer: function(value, meta) {
                						return value;
                					}
                                },
//                                {
//                                    xtype: 'gridcolumn',
//                                    style: 'text-align:center;',
//                                    width: 200,
//                                    dataIndex: 'DS_NAME',
//                                    text: '근태항목명'
//                                    
//                                },
//                                {
//                                    xtype: 'gridcolumn',
//                                    style: 'text-align:center;',
//                                    width: 150,
//                                    dataIndex: 'GROUP_CASE',
//                                    text: '그룹코드'
//                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 150,
                                    dataIndex: 'GROUP_CASE',
                                    text: '그룹명',
                                    editable: false,
                					editor: {
                						xtype: 'combo',
                						queryMode: 'local',
                						displayField: 'CODE_NAME',
                						valueField: 'CODE',
                						allowBlank: false,
                						editable: false,
                						bind: {
                							store: '{storeCombo_GroupName}'
                						}
                					},
                					renderer: 'onRenderer_GroupName'
                                },
                                
                            ]
                        },
                        {
                            xtype: 'displayfield',
                            cls: 'fa fa-arrow-right',
                            margin: '50 20',
                            style: 'font-size:30px; color:#35baf6;',
                            hidden : true
                        },
                        {
                            xtype: 'grid',
                            itemId : 'grid03',
                            flex: 1,
                            padding: 0,
                            columnLines: true,
                            hidden : true,
                			bind: {
                				store: '{store_02}'
                			},
                            columns: [
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 200,
                                    dataIndex: 'CODE_NAME_FULL',
                                    text: '전체'
                                }
                            ]
                        }
                    ]
                },
                {
                    xtype: 'grid',
                    itemId : 'grid02',
                    flex: 1,
                    padding: 10,
                    title: '계산방법',
                    columnLines: true,
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: false
        			},
        			plugins: [{
        				ptype: 'cellediting',
        				clicksToEdit: 1
        			}],
        			bind: {
        				store: '{store_03}'
        			},
        			dockedItems: [   
        				{
                            xtype: 'toolbar',
                            dock: 'top',
                            padding: '0 0 10px 0',
                            items: [
                            	{
                            		xtype: 'button',
                            		itemId: 'BtnAdd01',
                            		margin: '0 1 0 0',
                            		ui: 'btnCls_other2',
                            		text: '행추가'
                            	},
                            	{
                            		xtype: 'button',
                            		itemId: 'BtnDelete01',
                            		margin: '0 1 0 0',
                            		ui: 'btnCls_other2',
                            		text: '행삭제'
                            	}
                            ]
                        }
        				
        			],
                    columns: [
                    	{
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            align: 'center',
                            width: gColdWidth_RowNumber3,
                            text: 'No'
                        },
                        {
                            style: 'text-align:center;',
                            dataIndex: 'AD_GBN',
                            text: '가감',
                            editable: false,
        					editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME',
        						valueField: 'CODE',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{storeCombo_AD_GBN}'
        						}
        					},
        					renderer: 'onRenderer_AD_GBN_NAME'
        					
                        },
                        {
                            style: 'text-align:center;',
                            width : 150,
                            dataIndex: 'WAY_CAL',
                            text: '계산방법',
                            editable: false,
        					editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME',
        						valueField: 'CODE',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{storeCombo_WAY_CAL}'
        						}
        					},
        					renderer: 'onRenderer_WAY_CAL'
                        },
                        {
                            style: 'text-align:center;',
                            width: 150,
                            dataIndex: 'HM_GIJUN',
                            text: '기준대상',
                            editable: false,
        					editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME',
        						valueField: 'CODE',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{storeCombo_HM_GIJUN}'
        						}
        					},
        					renderer: 'onRenderer_HM_GIJUN'
                        },
                        {
                            xtype: 'numbercolumn',
                        	style: 'text-align:center;',
                            width: 150,
                            align: 'end',
                            dataIndex: 'DS_AMOUNT',
                            menuDisabled: true,
                            sortable: false,
                            text: '금액',
                            format: '0,000',
                            editor: {
                            	xtype: 'numberfield',
                                decimalPrecision: 0,
                                selectOnFocus: true,
                                hideTrigger: true,
		                        keyNavEnabled: false,
		                        mouseWheelEnabled: false
                            }
                        },
                        {
                            style: 'text-align:center;',
                            dataIndex: 'RATE1',
                            align: 'end',
                            text: '분자',
                            editor: {
                            	xtype: 'numberfield',
                                decimalPrecision: 0,
                                selectOnFocus: true,
                                hideTrigger: true,
		                        keyNavEnabled: false,
		                        mouseWheelEnabled: false
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'RATE2',
                            align: 'end',
                            text: '분모',
                            editor: {
                            	xtype: 'numberfield',
                                decimalPrecision: 0,
                                selectOnFocus: true,
                                hideTrigger: true,
		                        keyNavEnabled: false,
		                        mouseWheelEnabled: false
                            }
                        }
                    ]
                }
            ]
        }
    ]
});