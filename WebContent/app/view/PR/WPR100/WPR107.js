/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 불량항목등록
 * 파  일  명 : WPR107.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.10
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 View
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR107', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR107',

     controller: 'WPR107',
     viewModel: {
         type: 'WPR107'
     },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],

    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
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
                        type: 'hbox',
                        align: 'stretch'
                    },
                    padding: '5 5',
                    items: [
                        {
                            xtype: 'combobox',
                            fieldLabel: replaceLocale('공정명'),
                            dataIndex: 'WORK_CODE',
                            itemId: 'cbo_WorkCenter',
                            name: 'cbo_WorkCenter',
                            queryMode: 'local',
                            labelAlign: 'right',
                            displayField: 'WORK_NAME',
                            valueField: 'WORK_CODE',
                            editable: false,
                             bind: {
                                 store: '{storeCombo_Work}'
                             },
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
                            fieldLabel: replaceLocale('회사'),
                            hidden: true,
                            itemId: 'cbo_Plant',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                             bind: {
                                 store: '{storeCombo_01}'
                             },
                            editable: false,
                            queryMode: 'local'
                        }
                    ]
                }

            ]
        }
    ],
    items: [
        {
            xtype: 'panel',
            flex: 1,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                     bind: {
                         store: '{store_01}'
                     },
                    flex: 1,
                    margin: '0 10 0 0',
                    title: replaceLocale(''),
                    columns: [
                        {
                            xtype: 'rownumberer',
                            dataIndex: 'string',

                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('공정'),
                            width: 200,
                            dataIndex: 'WORK_NAME',
                            itemId: 'WORK_NAME'
                        }
                    ]
                },
                {
                    xtype: 'tabpanel',
                    itemId: 'tabPanel_01',
                    flex: 1,
                    activeTab: 1,
                    items: [
                        {
                            xtype: 'panel',
                            title: replaceLocale('불량항목등록'),
                            itemId: 'tab_01',
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'grid_02',
                                     bind: {
                                         store: '{store_02}'
                                     },
                                    flex: 1,
                                    selModel: 'cellmodel',
                                    columnLines: true,
                                    viewConfig: {
                                        enableTextSelection: true,
                                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                        overItemCls: 'row-over-color-none'
                                    },
                                    plugins: [
                                        {
                                            ptype: 'cellediting',
                                            clicksToEdit: 1,
                                        },
                                        {
                                            ptype: 'gridexporter'
                                        }
                                    ],
                                    tbar: [
                                        '->',
                                        {
                                        	xtype: 'button',
                                			itemId: 'onBtnNew01',	// 행추가버튼 itemId
                                            text: replaceLocale('행추가'),
                                            margin: '0 5 0 0',
                                            ui: 'btnCls_other2',
                                        },
                                        {
                                        	xtype: 'button',
                                    		itemId: 'onBtnDelete01', // 행삭제버튼 itemId
                                            text: replaceLocale('행삭제'),
                                            ui: 'btnCls_other2',
                                        }
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            dataIndex: 'string',
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('불량항목'),
                                            itemId: 'QC_NAME',
                                            align: 'center',
                                            dataIndex: 'QC_NAME_ORIN',
                                            editor: {
                                                xtype: 'textfield',	//grid 컬럼 수정가능
                                                itemId: 'QC_CODE',
                                                enableKeyEvents: true,
                                                editable: false,
                                                inputType: 'search',
                                                triggers: {
                                                    search: {				
                                                    	cls: 'x-form-search-trigger',
                                                        hideOnReadOnly: false,
                                                        handler: 'onOpenWindow'	
                                                    },
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('QC항목'),
                                            align: 'center',
                                            dataIndex: 'QC_NAME',
                                            editor: {
                                                xtype: 'textfield',
                                                selectOnFocus: true
                                            }
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            xtype: 'panel',
                            title: replaceLocale('검사항목등록'),
                            itemId: 'tab_02',
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'gridpanel',
                                     bind: {
                                         store: '{store_03}'
                                     },
                                    itemId: 'grid_03',
                                    flex: 2,
                                    margin: '0 10 0 0',
                                    selModel: 'cellmodel',
                                    columnLines: true,
                                    viewConfig: {
                                        enableTextSelection: true,
                                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                        overItemCls: 'row-over-color-none'
                                    },
                                    plugins: [
                                        {
                                            ptype: 'cellediting',
                                            clicksToEdit: 1,
                                        },
                                        {
                                            ptype: 'gridexporter'
                                        }
                                    ],
                                    tbar: [
                                        '->',
                                        {
                                    		xtype: 'button',
                                			itemId: 'onBtnNew02',
                                            text: replaceLocale('행추가'),
                                            margin: '0 5 0 0',
                                            ui: 'btnCls_other2',
                                        },
                                        {
                                    		xtype: 'button',
                                    		itemId: 'onBtnDelete02',
                                            text: replaceLocale('행삭제'),
                                            ui: 'btnCls_other2',
                                        }
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            dataIndex: 'string',
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('검사항목'),
                                            align: 'center',
                                            dataIndex: 'QC_NAME',
                                            editor: {
                                                xtype: 'textfield',
                                                selectOnFocus: true
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('입력방법'),
                                            align: 'center',
                                            dataIndex: 'INPUT_TYPE',
                                            itemId: 'INPUT_TYPE',
                                            menuDisabled: true,
                                            sortable: false,
                                            editor: {
                                                xtype: 'combo',
                                                itemId: 'INPUT_TPYE',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                queryMode: 'local',
                                                allowBlank: false,
                                                editable: false,
                                                bind: {
                                                    store: '{storeCombo_02}'
                                                }
                                            },
                                            renderer: 'onRenderer_Work'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('소숫점'),
                                            style: 'text-align:center;',
                                            align: 'end',
                                            dataIndex: 'ORDERBY_SEQ',
                                            editor: {
                                                xtype: 'textfield',
                                                selectOnFocus: true
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('기준값'),
                                            style: 'text-align:center;',
                                            align: 'end',
                                            dataIndex: 'VALUE'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('오차(+)'),
                                            style: 'text-align:center;',
                                            align: 'end',
                                            dataIndex: 'PLUS_ERROR',

                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('오차(-)'),
                                            style: 'text-align:center;',
                                            align: 'end',
                                            dataIndex: 'MINUS-ERROR',
                                        }
                                    ]
                                },
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'grid_04',
                                     bind: {
                                         store: '{store_04}'
                                     },
                                    flex: 1,
                                    selModel: 'cellmodel',
                                    columnLines: true,
                                    viewConfig: {
                                        enableTextSelection: true,
                                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                        overItemCls: 'row-over-color-none'
                                    },
                                    plugins: [
                                        {
                                            ptype: 'cellediting',
                                            clicksToEdit: 1,
                                        },
                                        {
                                            ptype: 'gridexporter'
                                        }
                                    ],
                                    tbar: [
                                        '->',
                                        {
                                    		xtype: 'button',
                                			itemId: 'onBtnNew03',
                                            text: replaceLocale('행추가'),
                                            margin: '0 5 0 0',
                                            ui: 'btnCls_other2',
                                        },
                                        {
                                    		xtype: 'button',
                                    		itemId: 'onBtnDelete03',
                                            text: replaceLocale('행삭제'),
                                            ui: 'btnCls_other2',
                                        }
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            text: replaceLocale('No'),
                                            align: 'center',
                                            dataIndex: 'string'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            text: replaceLocale('입력항목'),
                                            align: 'center',
                                            dataIndex: 'SELECT_NAME',
                                            editor: {
                                                xtype: 'textfield',
                                                selectOnFocus: true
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
    ]
});
