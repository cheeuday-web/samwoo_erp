/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>근태항목등록
 * 파  일  명 : WHR301_VW.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.10.18
 * 수정이력 
 *    1. 2018.10.18
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근태항목을 등록하는 View
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR300.WHR301_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR301_VW',
    requires: [
        'iPlusERP.controller.HR.WHR300.WHR301_CT',
        'iPlusERP.store.HR.WHR300.WHR301_ST'
    ],
    controller: 'WHR301_CT',

    viewModel: {
        type: 'WHR301_ST'
    },
    layout: 'fit',

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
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
                                    xtype: 'combobox',
                                    reference: 'combo',
                                    itemId: 'WHR301_VW_cboFactory',
                                    fieldLabel: replaceLocale('회사명'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Factory}'
                                    }
                                }
                            ]
                        }
                    ]
                },
            ]
        }
    ],
    items: [
        {
            xtype: 'grid',
            itemId: 'grid',
            reference: 'grid',
            title: '근태항목등록',
            margin: '0 5 10 5',
            scrollable: true,
            bind: {
                store: '{store_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: false
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    text: replaceLocale('근태항목코드'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'DS_CODE'
                },
                {
                    text: replaceLocale('근태항목명'),
                    style: 'text-align:center;',
                    width: 150,
                    dataIndex: 'DS_NAME',
                    editor: {
                        xtype: 'textfield'
                    }
                },
                {
                    text: replaceLocale('시간/일자구분'),
                    style: 'text-align:center;',
                    dataIndex: 'TD_FLAG',
                    editable: false,
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeCombo_01}'
                        }
                    },
                    renderer: 'onRenderer_StoreCombo_01'
                },
                {
                    text: replaceLocale('구분'),
                    dataIndex: 'YN_PAY_GBN_NM',
                    width: 150,
                    editor: {
                        xtype: 'textfield',
                        reference: 'columns_tf01',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow'
                            },
                            clear: {
                                cls: 'x-form-clear-trigger',
                                hidden: true,
                                handler: function (field) {
                                    var grid = field.up('grid');
                                    var rec = grid.getSelectionModel().getSelection()[0];

                                    if (rec) {
                                        rec.set('YN_PAY_GBN_NM', '');
                                        rec.set('YN_PAY_GBN', '');
                                    }
                                    field.setValue('');
                                }
                            }
                        }
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'JI_FLAG',
                    text: replaceLocale('지급적용'),
                    width: 150,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'R_ABSENCE',
                    text: replaceLocale('결근사유'),
                    width: 150,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'GBN_1',
                    text: replaceLocale('근로일수'),
                    width: 150,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'GBN_2',
                    text: replaceLocale('출근일수'),
                    width: 150,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'GBN_3',
                    text: replaceLocale('만근비적용'),
                    hidden: true,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'GBN_4',
                    text: replaceLocale('기본시간'),
                    hidden: true,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'GBN_5',
                    text: replaceLocale('주52시간집계항목'),
                    width: 150,
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange'
                    }
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 200,
                    dataIndex: 'ETC',
                    text: replaceLocale('비고'),
                    editor: {
                        xtype: 'textfield'
                    }

                },
                {
                    text: replaceLocale('정렬순서'),
                    style: 'text-align:center;',
                    width: 70,
                    align: 'end',
                    dataIndex: 'TIMETABLE',
                    hidden: true

                }
            ]
        }
    ]
});