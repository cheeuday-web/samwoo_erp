Ext.define('iPlusERP.view.HR.WHR300.WHR318_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR318_VW',
    requires: [
        'iPlusERP.controller.HR.WHR300.WHR318_CT',
        'iPlusERP.store.HR.WHR300.WHR318_ST'
    ],
    controller: 'WHR318_CT',

    viewModel: {
        type: 'WHR318_VM'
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
                                    itemId: 'WHR318_VW_cboFactory',
                                    fieldLabel: replaceLocale('회사명'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Factory}'
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'WHR318_VW_Employee',
                                    fieldLabel: replaceLocale('사원'),
                                    fieldLabel: '사원',
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true
                                }
                            ],
                        }
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('근태일자'),
                            labelWidth: 90,
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'datefield',
                                    itemId: 'WHR318_VW_DUYMD_FROM',
                                    flex: 1,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: new Date()
                                },
                                {
                                    xtype: 'label',
                                    text: '~',
                                    padding: '5 7 0 7'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'WHR318_VW_DUYMD_TO',
                                    flex: 1,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: new Date()
                                }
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
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    id: 'WHR318_VW_Dept',
                                    itemId: 'WHR318_VW_Dept',
                                    fieldLabel: replaceLocale('부서'),
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            hideOnReadOnly: false,
                                            handler: 'onOpenWindow'
                                        }
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'WHR318_VW_Dept_Code',
                                    name: 'DEPT_CODE',
                                    hidden: true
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
            itemId: 'grid_01',
            reference: 'grid_01',
            title: '기간별 근태현황',
            margin: '0 5 10 5',
            scrollable: true,
            bind: {
                store: '{store_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            plugins: [
                {
                    ptype: 'gridexporter',
                }
            ],
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: false
            },
            columns: [
                {
                    xtype: 'rownumberer',
                    locked: true
                },
                {
                    xtype: 'gridcolumn',
                    sortable: true,
                    menuDisabled: true,
                    text: replaceLocale('근태일자'),
                    locked: true,
                    width: 100,
                    dataIndex: 'DU_YMD',
                },
                {
                    text: replaceLocale('부서명'),
                    sortable: true,
                    menuDisabled: true,
                    width: gColdWidth_DeptNm,
                    dataIndex: 120,
                    locked: true
                },
                {
                    text: replaceLocale('사원번호'),
                    sortable: true,
                    menuDisabled: true,
                    width: 80,
                    dataIndex: 'EMPLOYEE_NO',
                    locked: true
                },
                {
                    text: replaceLocale('직위'),
                    sortable: true,
                    menuDisabled: true,
                    width: 100,
                    dataIndex: 'LEVEL_NAME',
                    locked: true
                },
                {
                    text: replaceLocale('사원성명'),
                    sortable: true,
                    menuDisabled: true,
                    width: 80,
                    dataIndex: 'BASE_NAME',
                    locked: true
                },
                {
                    style: 'text-align:center;',
                    menuDisabled: true,
                    sortable: true,
                    width: 80,
                    dataIndex: 'WG_CODE',
                    text: replaceLocale('근무조'),
                    locked: true,
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'WG_NAME',
                        valueField: 'WG_CODE',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{cboStore_WorkForce}'
                        }
                    },
                    renderer: 'onRenderer_storeCombo_01',
                    exportRenderer: true
                },
                {
                    style: 'text-align:center;',
                    menuDisabled: true,
                    sortable: true,
                    width: 100,
                    dataIndex: 'WG_ATTEND_GBN',
                    text: replaceLocale('출근구분'),
                    locked: true,
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{cboStore_CHUL_GBN1}'
                        }
                    },
                    renderer: 'onRenderer_storeCombo_02',
                    exportRenderer: true
                },
                {
                    text: replaceLocale('출퇴근시간정보'),
                    sortable: false,
                    menuDisabled: true,
                    locked: true,
                    columns: [
                        {
                            text: replaceLocale('출근'),
                            sortable: true,
                            menuDisabled: true,
                            style: 'text-align:center',
                            align: 'center',
                            width: 80,
                            dataIndex: 'WG_PRDFROM',
                            renderer: function (value) {
                                return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
                            },
                            exportRenderer: true

                        },
                        {
                            text: replaceLocale('퇴근'),
                            sortable: true,
                            menuDisabled: true,
                            style: 'text-align:center',
                            align: 'center',
                            width: 80,
                            dataIndex: 'WG_PRDTO',
                            renderer: function (value) {
                                return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
                            },
                            exportRenderer: true
                        },
                        {
                            text: replaceLocale('비고'),
                            sortable: true,
                            menuDisabled: true,
                            width: 150,
                            dataIndex: 'REMARK',
                            exportRenderer: true
                        }
                    ]
                }
            ]
        }
    ]
});