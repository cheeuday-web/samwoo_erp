/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 등록
 * 파  일  명 : WPR601
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.21
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA815, TIN114, TCO101
 * 
 * 설      명 : 파렛트 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR600.WPR601', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR601',

    controller: 'WPR601',
    viewModel: {
        type: 'WPR601'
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
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'combo',
                                    itemId: 'tf_PLANT_CODE',
                                    fieldLabel: replaceLocale('사업장'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
							        valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_SearchPlantCode}'
                                    },
                                    listeners: {
                                        render: function(cbo) {
                                            cbo.setValue('999');
                                        }
                                     }
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('구매일'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'datefield',
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                    itemId: 'df_Search01_FromDate',
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_Search01_ToDate',
                                    value: new Date(),
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                            ]
                        }
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('파렛트유형'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                hideLabel: true,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'combo', 
                                    itemId: 'tf_PALLET_TYPE',
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    queryMode: 'local',
                                    enableKeyEvents: true,
                                    displayField: 'CODE_NAME',
							        valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_SearchPalletType}'
                                    },
                                    listeners: {
                                        render: function(cbo) {
                                            cbo.setValue('999');
                                        }
                                     }
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('등록자'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                hideLabel: true,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                
                                    xtype: 'textfield',
                                    itemId: 'tf_REG_MAN_NAME',
                                    fieldLabel: replaceLocale('등록자')
                                },
                            ]
                        }
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('파렛트상태'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                hideLabel: true,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'combo', 
                                    itemId: 'tf_STATUS_GBN',
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    queryMode: 'local',
                                    enableKeyEvents: true,
                                    displayField: 'CODE_NAME',
							        valueField: 'CODE_ID',
                                    bind: {
                                            store: '{cboStore_SearchStatusGbn}'
                                    },
                                    listeners: {
                                        render: function(cbo) {
                                            cbo.setValue('999');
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

    items: [
        {
            xtype: 'grid',
            title: replaceLocale('파렛트 등록'),
            flex: 1,
            itemId: 'gridWPR601_01',
            stateId: 'WPR601_gridWPR601_01',
            bind: {
                store: '{storeWPR601_01}'
            },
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
                  clicksToEdit: 1
               },
               {
                  ptype: 'gridexporter'
               }
            ],
            tools: [
                {
                    xtype: 'addButton',
                    text: replaceLocale('행추가'),
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'deleteButton',  
                    text: replaceLocale('행삭제'),
                    ui: 'btnCls_other2',
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                            var store = grid.getStore();

                            if (record.crudState == 'C') {
                            	if(!record.get('PALLET_TYPE') || !record.get('PLANT_CODE') || !record.get('PALLET_CODE') || !record.get('STATUS_GBN'))
                                {
                                    store.remove(record);
                                }
                            }
                        }
                    }
				},
                {
                    text: '<font color="#FF006C">*</font>' +  replaceLocale('사업장'),
                    dataIndex: 'PLANT_CODE',
                    cls: 'editColumnCls',
                    width: 120,
                    editor: {
						xtype: 'combo',
                        queryMode: 'local',
						displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                            store: '{cboStore_plantCode}'
                        }
					},
                    align: 'center',
                    renderer: 'onRenderer_PLANT_CODE'
                },
                {
                    text:  replaceLocale('파렛트번호'),
                    dataIndex: 'PALLET_CODE',
                    align: 'center',
                    editor: null,
                    renderer: function (value, meta, record) {
						meta.tdCls = 'fontImpotantCls';
						return value;
					}
                },
                {
                    text: '<font color="#FF006C">*</font>' +  replaceLocale('파렛트유형'),
                    dataIndex: 'PALLET_TYPE',
                    cls: 'editColumnCls',
                    width: 110,
                    align: 'center',
                    readOnlyCls: 'fieldReadOnlyCls',
                    editor: {
                        xtype: 'textfield',
                        inputType: 'search',enableKeyEvents: true,
                        triggers: {
                           search: {
                              cls: 'x-form-search-trigger',
                              handler: 'onSearch_Common'
                           }
                        },
                    }
                },
                {
                    text: '<font color="#FF006C">*</font>' +  replaceLocale('파렛트상태'),
                    dataIndex: 'STATUS_GBN',
                    cls: 'editColumnCls',
                    width: 110,
                    editor: {
						xtype: 'combo',
                        queryMode: 'local',
						displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                            store: '{cboStore_statusGbn}'
                        }
					},
                    align: 'center',
                    renderer: 'onRenderer_STATUS_GBN'
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('파렛트상태 변경일'),
                    dataIndex: 'STATUS_CHANGE_DATE',
                    align: 'center',
                    cls: 'editColumnCls',
                    width: 150,
                    editor: {
                        xtype: 'datefield',
                    },
                },
                {
                    text: replaceLocale('RFID태그 관리번호'),
                    dataIndex: 'RFID_TAG_CODE',
                    width: 140,
                    align:  'center'
                },
                {
                    text: replaceLocale('RFID태그 ID'),
                    dataIndex: 'RFID_TAG_ID',
                    align: 'center',
                    width: 230,
                    readOnlyCls: 'fieldReadOnlyCls',
                    align:  'center',
                    editor: null
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('구매일'),
                    dataIndex: 'INPUT_DATE',
                    align: 'center',
                    cls: 'editColumnCls',
                    width: 150,
                    editor: {
                        xtype: 'datefield',
                    },
                },
                {
                    text: replaceLocale('등록자'),
                    dataIndex: 'REG_NAME',
                    align: 'center',
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('등록일시'),
                    dataIndex: 'OPTIME',
                    width: 150,
                    format: 'Y/m/d H:i:s', 
                    editor: null

                }
            ]
        }
    ]
});