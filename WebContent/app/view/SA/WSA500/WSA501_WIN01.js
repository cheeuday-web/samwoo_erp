/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_WIN01.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.14
 * 수정이력 
 *    1. 2019.03.14
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행에서 매출전표처리 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA500.WSA501_WIN01', {
    extend: 'Ext.window.Window',
    xtype: 'WSA501_WIN01',
    title: replaceLocale('매출전표처리'),

    controller: 'WSA501_WIN01_CT',
    viewModel: {
        type: 'WSA501_WIN01_ST'
    },

    width: 1000,
    height: '80%',

    layout: {
        type: 'vbox',
        align: 'stretch'
    },

    tbar: [
        {
            xtype: 'form',
            itemId: 'from_Slip',
            minWidth: 980,
            items: [
                {
                    xtype: 'fieldset',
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
                                        margin: '0 5 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            itemId: 'SLIP_NO',
                                            name: 'SLIP_NO',
                                            fieldLabel: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>전표번호',
                                            editable: false
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    defaults: {
                                        margin: '0 5 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'combobox',
                                            fieldLabel: '증빙구분',
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            itemId: 'jeungbing_GBN',
                                            name: 'DZJBCODE',
                                            editable: false,
                                            allowBlank: false,
                                            queryMode: 'local',
                                            displayField: 'CODE_NAME',
                                            valueField: 'CODE_ID',
                                            value: '001',
                                            bind: {
                                                store: '{storeCombo_JeungbingGBN}'
                                            }
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    defaults: {
                                        margin: '0 5 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            itemId: 'DZREMARK',
                                            name: 'DZREMARK',
                                            width: 460,
                                            fieldLabel: '적요',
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
                                    layout: 'hbox',
                                    defaults: {
                                        margin: '0 5 0 0'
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
                                                    xtype: 'checkboxfield',
                                                    itemId: 'DZACCNO_FLAG',
                                                    name: 'DZACCNO_FLAG',
                                                    boxLabel: '전표처리',
                                                    margin: '0 5 0 0',
                                                    value: '0',
                                                    disabled: true
                                                },
                                                {
                                                    xtype: 'checkboxfield',
                                                    itemId: 'CONFIRM_COUNT',
                                                    name: 'CONFIRM_COUNT',
                                                    boxLabel: '전표승인',
                                                    value: '0',
                                                    disabled: true
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    defaults: {
                                        margin: '0 5 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'combobox',
                                            fieldLabel: '매출부서',
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            itemId: 'sales_DEPT',
                                            name: 'DZCOSTGBN',
                                            editable: false,
                                            allowBlank: false,
                                            queryMode: 'local',
                                            displayField: 'Department_Name',
                                            valueField: 'Department_Code',
                                            bind: {
                                                store: '{storeCombo_sales_DEPT}'
                                            }
                                        }
                                    ]
                                },
                            ]
                        },
                    ]
                },
            ]
        }
    ],

    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{store_02}'
            },
            columnLines: false,
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
                plugins: {
                    gridviewdragdrop: {			// drag & drop (view_seq)
                        containerScroll: true
                    }
                }
            },
            tools: [
                {
                    xtype: 'button',
                    itemId: 'BtnNew',
                    margin: '0 1 0 0',
                    ui: 'btnCls_other2',
                    text: '행추가',
                    hidden: true
                },
                {
                    xtype: 'button',
                    itemId: 'BtnDelete',
                    margin: '0 1 0 0',
                    ui: 'btnCls_other2',
                    text: '행삭제',
                    hidden: true
                },
                {
                    xtype: 'tbspacer',
                    flex: 1
                },
                {
                    xtype: 'button',
                    itemId: 'btnSlipDo',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    text: '전표처리'
                },
                {
                    xtype: 'button',
                    itemId: 'btnSlipCancel',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    text: '전표취소'
                },
            ],
            plugins: [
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
                    xtype: 'gridcolumn',
                    text: '구분',
                    align: 'center',
                    dataIndex: 'ACT_DC_FLAG',
                    width: 50,
                    renderer: 'onRenderer_DC_FLAG',
                    exportRenderer: true,
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return '합계';
                    }
                },
                {
                    xtype: 'gridcolumn',
                    text: '계정코드',
                    align: 'center',
                    dataIndex: 'ACT_CODE',
                    width: 80
                },
                {
                    xtype: 'gridcolumn',
                    text: '계정명',
                    align: 'center',
                    dataIndex: 'ACT_NAME',
                    width: 120,
                    editor: {
                        xtype: 'textfield',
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
                    }
                },
                {
                    xtype: 'numbercolumn',
                    text: '차변금액',
                    dataIndex: 'DR_AMT',
                    width: gColdWidth_AccAmount,
                    formt: '0,000.0',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';

                        }
                    }
                },
                {
                    xtype: 'numbercolumn',
                    text: '대변금액',
                    dataIndex: 'CR_AMT',
                    width: gColdWidth_AccAmount,
                    formt: '0,000.0',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
                    }
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'CUSTOMER_CODE',
                    text: '거래처코드',
                },
                {
                    xtype: 'gridcolumn',
                    width: 120,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '거래처',
                    // editor: {
                    //     xtype: 'textfield',
                    //     enableKeyEvents: true,
                    //     triggers: {
                    //         search: {
                    //             cls: 'x-form-search-trigger',
                    //             hideOnReadOnly: false,
                    //             handler: 'onOpenWindow'
                    //         },
                    //         clear: {
                    //             cls: 'x-form-clear-trigger',
                    //             hidden: true,
                    //             hideOnReadOnly: false,
                    //             handler: 'onClearTrigger'
                    //         }
                    //     }
                    // }
                },
                {
                    xtype: 'gridcolumn',
                    text: '부서',
                    align: 'center',
                    dataIndex: 'DEPT_NAME',
                    width: 80
                },
                {
                    xtype: 'gridcolumn',
                    width: 120,
                    dataIndex: 'PROJECT_NAME',
                    text: '프로젝트명',
                    // editor: {
                    //     xtype: 'textfield',
                    //     enableKeyEvents: true,
                    //     triggers: {
                    //         search: {
                    //             cls: 'x-form-search-trigger',
                    //             hideOnReadOnly: false,
                    //             handler: 'onOpenWindow'
                    //         },
                    //         clear: {
                    //             cls: 'x-form-clear-trigger',
                    //             hidden: true,
                    //             hideOnReadOnly: false,
                    //             handler: 'onClearTrigger'
                    //         }
                    //     }
                    // }
                },
            ],
            bbar: {
                ui: 'footer',
                items: [
                    '->',
                    {
                        xtype: 'button',
                        text: replaceLocale('닫기'),
                        ui: 'btnCls_other5',
                        listeners: {
                            click: function (btn) {
                                btn.up('window').close();
                            }
                        }
                    }
                ]
            }
        }
    ]


});