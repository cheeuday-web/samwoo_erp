/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>PLC정보 등록
 * 파  일  명 : WPR153_VW.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.03.09
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PLC정보 등록 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR153_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR153_VW',
    requires: [
    	'iPlusERP.controller.PR.WPR150.WPR153_CT',
    	'iPlusERP.store.PR.WPR150.WPR153_ST'
    ],
    controller: 'WPR153_CT',
    viewModel: {
    	type: 'WPR153_ST'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
    		xtype: 'commonToolbar2',
    		baseParams: {
    			MODULE_ID: 'C0000',
    			FORM_ID: 'WPR153_VW'
    		}
    	},
    	{
    		xtype: 'container',
    		flex: 1,
    		margin: '0 10 0 10',
    		items: [
    			{
                    xtype: 'fieldset',
                    flex: 1,
                    margin: 0,
                    padding: 0,
                    collapsible: true,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    items: [
                    	{
                    		xtype: 'fieldcontainer',
                    		flex: 1,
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
                                            itemId : 'cboPlant',
                                            fieldLabel: '사업장',
        		                            labelAlign: 'right',
        		                            labelSeparator: ' ',
        		                            labelWidth: 90,
        		                            editable: false,
        		                            enableKeyEvents: true,
        									queryMode: 'local',
        									displayField: 'CODE_NAME_FULL',
        									valueField: 'CODE_ID2',
        									hidden: true,
        									bind: {
        										store: '{storeCombo_Plant}'
        									}
                                        },
                                    	{
        		                            xtype: 'tbspacer',
        		                            flex: 1
        		                        }, 
        		                        {
        	                            	xtype: 'textfield',
        	                                itemId: 'tf_search',
        	                                margin: '0 10 10 0',
        	                                fieldLabel: '통합검색',
        	                                emptyText: 'PLC 제조사, PLC 버전, PLC 타입',
        	                                width: 350,
        	                                labelAlign: 'right',
                                            labelSeparator: ' ',
        	                                labelWidth: 70,
        	                                enableKeyEvents: true,
        	                                listeners: {
        	                                    keyup: 'onKey_Search'
        	                                }
        	                            },
                                        {
                                        	xtype: 'combobox',
                                        	itemId: 'cboEquipKind2',
                                        	fieldLabel: '설비구분',
                                        	labelAlign: 'right',
                                        	labelSeparator: ' ',
                                        	labelWidth: 90,
                                        	editable: false,
                                        	enableKeyEvents: true,
                                        	queryMode: 'local',
                                        	displayField: 'CODE_NAME_FULL',
                                        	valueField: 'CODE_ID2',
                                        	hidden: true,
                                        	bind: {
                                        		store: '{storeCombo_EquipKind2}'
                                        	},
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
                                        	xtype: 'combobox',
                                        	itemId: 'cboEquipKind',
                                        	fieldLabel: '설비종류',
                                        	labelAlign: 'right',
                                        	labelSeparator: ' ',
                                        	labelWidth: 90,
                                        	editable: false,
                                        	enableKeyEvents: true,
                                        	queryMode: 'local',
                                        	displayField: 'CODE_NAME_FULL',
                                        	valueField: 'CODE_ID2',
                                        	hidden: true,
                                        	bind: {
                                        		store: '{storeCombo_EquipKind}'
                                        	},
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
                                        	xtype: 'textfield',
                                        	itemId: 'tf_MngDept',
                                        	fieldLabel: '관리부서',
                                        	labelAlign: 'right',
                                        	labelSeparator: ' ',
                                        	labelWidth: 90,
                                        	enableKeyEvents: true,
                                        	hidden: true,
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
                                        	itemId: 'tf_UseDept',
                                        	fieldLabel: '운용부서',
                                        	labelAlign: 'right',
                                        	labelSeparator: ' ',
                                        	labelWidth: 90,
                                        	enableKeyEvents: true,
                                        	hidden: true,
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
                                        }
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    margin: 0,
                                    fieldLabel: 'Label',
                                    hideLabel: true,
                                    hidden: true,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch',
                                        padding: '0 0 5px 0'
                                    },
                                    items: [
                                    	{
        		                            xtype: 'textfield',
        		                            itemId :'tf_EquipCD',
        		                            fieldLabel: '설비코드',
        		                            labelAlign: 'right',
        		                            labelSeparator: ' ',
        									enableKeyEvents: true,
        		                            labelWidth: 90,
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
        		                        	xtype: 'textfield',
        		                        	itemId: 'tf_EquipNM',
        		                        	fieldLabel: '설비명',
        		                        	labelAlign: 'right',
        		                        	labelSeparator: ' ',
        		                        	labelWidth: 90,
        		                            enableKeyEvents: true,
        		                            triggers: {
        		                            	clear: {
        		                            		cls: 'x-form-clear-trigger',
        		                            		hidden: true,
        		                            		hideOnReadOnly: false,
        		                            		handler: 'onClearTrigger'
        		                            	}
        		                            }
        		                        }
                                    ]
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
    		flex: 0.7,
//    		padding: '0 10 0 10',
    		layout: {
    			type: 'hbox',
    			align: 'stretch'
    		},
    		items: [
    			{
    				xtype: 'treepanel',
    				itemId: 'tree_01',
    				margin: '0 5 0 5 ',
    				rootVisible: true,
    				useArrows: true,
    				rowLines: true,
    	    		region: 'west',
    				width: 300,
    				style: 'border-right:1px solid #F2F2F2;',
    				checkPropagation: 'both',
    				viewConfig: {
    					enableTextSelection: true,
    					emptyText: '<center>' + '데이터가 없습니다.' + '</center>',
    					columnLines: true,
    					trackOver: false,
    				},
    				selModel: 'cellmodel',	
    				plugins: [
    					{
    						ptype: 'cellediting',
    						clicksToEdit: 1,
    						listeners: {
    							beforeedit: function (editor, context, eOpts) {
    								if (context.field == 'CATE_CD') {
    									if (context.record.data.STS) {
    										return false;
    									}
    								} else if (context.field == 'SORT_ORD') {
    									if (context.record.data.depth == 1) {
    										return false;
    									}
    								}
    							}
    						}
    					},
    					{
    						ptype: 'gridexporter'
    					}
    				],			
    				tbar: [
    					{
    						xtype: 'fieldset',
    						width: '100%',
    						title: '상세검색',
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
    							},
    						},
    						items: [
    							{
    								xtype: 'fieldcontainer',
    								items: [
    									{
    										xtype: 'fieldcontainer',
    										fieldLabel: '통합검색',
    										combineErrors: true,
    										msgTarget: 'side',
    										layout: 'hbox',
    										defaults: {
    											flex: 1,
    											hideLabel: true,
    											margin: '0 5 0 0'
    										},
    										items: [
    											{
    												xtype: 'textfield',
    												itemId: 'searchField',
    												fieldLabel: '통합검색',
    												emptyText: '분류명 검색',
    												inputType: 'search',
    												checkChangeBuffer: 300,
    												width: 140,
    												enableKeyEvents: true,
    												listeners: {
    													keyup: 'onKeyUp_Search'
    												}
    											}
    										]
    									},
    								]
    							},
    						]
    					}
    				],
    				columns: [
    					{
    						xtype: 'treecolumn',
    						text: '분류명', 
    						flex: 1,
    						style: 'text-align:center;',
    						align: 'left',
    						menuDisabled: true,
    						sortable: false,
    						dataIndex: 'CATE_NM',
    						renderer: 'onRenderer_Search'
    					}
    				]
    			},
    	    	{
    	    		xtype: 'gridpanel',
    	    		itemId: 'grid_01',
    	    		flex: 2,
    	    		margin: '5 0 0 0',
    	    		bind: {
    	    			store: '{gridStore_01}'
    	    		},
    	    		viewConfig: {
    	    			emptyText: '<center>데이터가 없습니다.</center>',
    					stripeRows: true,
    					enableTextSelection: true,
    					listeners: {
    						refresh: function(dataview) {
    							Ext.each(dataview.panel.columns, function(column) {
    								if (column.autoSizeColumn == true) {
    									column.autoSize();
    								}
    							});
    						}
    					},
    					getRowClass: function (record) {
    						
    						
//    						return record.get('USE_FLAG') == true ? 'rowFontRed' : 'rowFontBlack';
    						if(record.get('USE_FLAG') == '0'){
    							return 'boldText3';
    						}else if(record.get('USE_FLAG') == '1'){
    							return 'boldText2';
    						}else if(record.get('USE_FLAG') == '2'){
    							return 'boldText2';
    						}
    					},
    	    		},
//    	    		plugins: [
//    	    			{
//							ptype: 'cellediting',
//							clicksToEdit: 1
//						},
//    	    			{ ptype: 'gridexporter' }
//    	    		],
    	            features: [{
    		            ftype: 'summary',
    		            dock: 'bottom'
    		        }],
    	    		columns: [
    					{
    						xtype: 'rownumberer',
    						text: 'No',
    						style: 'text-align:center;',
    						align: 'center',
    						width: 50,
    						menuDisabled: true
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PLC_MANUFATORY',
    						text: 'PLC 제조사',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
        						xtype: 'textfield',
        						selectOnFocus: true
        					}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PLC_VERSION',
    						text: 'PLC 버전',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PLC_TYPE',
    						text: 'PLC 타입',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PLC_IP',
    						text: 'PLC IP',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PLC_PORT',
    						text: 'PLC 포트',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'DEV_TOOL_VER',
    						text: '개발툴버전',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PG_VERSION',
    						text: 'P/G Version',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'AUTO_START',
    						text: 'AUTO_START',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'SPEED',
    						text: 'SPEED',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'VOLT',
    						text: '볼트',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'CURRENT_CODE',
    						text: 'CURRENT',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'CURRENT_LOAD',
    						text: 'CURRENT_LOAD',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PEAK_LOAD',
    						text: 'PEAK_LOAD',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'RUNNING_TIME',
    						text: 'RUNNING_TIME',
    						style: 'text-align:center;',
    						align: 'end',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'STOP_TIME',
    						text: 'STOP_TIME',
    						style: 'text-align:center;',
    						align: 'end',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'ALARM_CODE',
    						text: 'ALARM_CODE',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PRODUCT_SIZE',
    						text: 'PRODUCT_SIZE',
    						style: 'text-align:center;',
    						align: 'end',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'CURRENT_SIZE',
    						text: 'CURRENT_SIZE',
    						style: 'text-align:center;',
    						align: 'end',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'PRODUCT_COUNT',
    						text: 'PRODUCT_COUNT',
    						style: 'text-align:center;',
    						align: 'end',
    						width: 100,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'REMARK',
    						text: '비고',
    						style: 'text-align:center;',
    						align: 'left',
    						width: 250,
    						menuDisabled: true,
    						editor: {
    							xtype: 'textfield',
        						selectOnFocus: true
    						}
    					},
    					{
    						xtype: 'gridcolumn',
    						dataIndex: 'OPMAN_NAME',
    						text: '최종등록자',
    						align: 'center',
    						width: 100,
    						menuDisabled: true,
    						
    					},
    					{
    						xtype: 'datecolumn',
    						align: 'center',
    						width: 120,
    						dataIndex: 'OPTIME',
    						format: 'Y-m-d H:i:s',
    						text: '최종등록일시',
    						renderer: function(value, meta, record) {
								if (value.replace(/\s/g,"") != "") {
									value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12);

								}
								return value;
							},
							exportRenderer: function (value, meta, record) {
								return value;
							}
    					}
    				]
    	    	}
    		]
    	}
    ]
});