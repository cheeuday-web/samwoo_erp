Ext.define('iPlusERP.view.HR.WHR300.WHR314_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR314_VW',
    requires: [
        'iPlusERP.controller.HR.WHR300.WHR314_CT',
        'iPlusERP.store.HR.WHR300.WHR314_ST'
    ],
    controller: 'WHR314_CT',

    viewModel: {
        type: 'WHR314_VM'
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
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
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
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'WHR314_VW_cboFactory',
                                    fieldLabel: replaceLocale('회사명'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Factory}'
                                    }
                                }
                            ],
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
                                    xtype: 'combobox',
                                    itemId: 'WHR314_VW_cboJiGroup',
                                    fieldLabel: replaceLocale('급여지급군'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_JiGroup}'
                                    },

                                    editable: true,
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
                            ],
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
                                    itemId: 'tfDept',
                                    fieldLabel: replaceLocale('부서'),
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true
                                },

                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'datefield',
                                    itemId: 'WHR314_VW_DUYMD',
                                    fieldLabel: replaceLocale('근태일자'),
                                    format: 'Y-m-d',
                                    enableKeyEvents: true,
                                    editable: true,
                                    value: new Date()
                                }
                            ],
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
                                    xtype: 'combobox',
                                    itemId: 'WHR314_VW_cboPayType',
                                    fieldLabel: replaceLocale('급여형태'),
                                    queryMode: 'local',
                                    displayField: 'PAY_TYPE_NAME',
                                    valueField: 'PAY_TYPE_CODE',
                                    bind: {
                                        store: '{cboStore_PayType}'
                                    },

                                    editable: true,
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
                            ],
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
                                    itemId: 'tfEmployee',
                                    fieldLabel: replaceLocale('사원'),
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true
                                },

                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'WHR314_VW_cboHDGbn',
                                    fieldLabel: replaceLocale('휴무일구분'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    value: '001',
                                    editable: false,
                                    readOnly: true,
                                    bind: {
                                        store: '{cboStore_HDGbn}'
                                    }
                                }
                            ],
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
                                    xtype: 'combobox',
                                    itemId: 'WHR314_VW_cboWG',
                                    fieldLabel: replaceLocale('근무조'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'WG_NAME',
                                    valueField: 'WG_CODE',
                                    editable: true,
                                    enableKeyEvents: true,
                                    triggers: {
                                        clear: {
                                            cls: 'x-form-clear-trigger',
                                            hidden: true,
                                            hideOnReadOnly: false,
                                            handler: 'onClearTrigger'
                                        }
                                    },
                                    bind: {
                                        store: '{cboStore_WorkForce}'
                                    }
                                }
                            ],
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
                                    itemId: 'getFINISH_DAY',
                                    fieldLabel: replaceLocale('마감일'),
                                    editable: false,
                                    readOnly: true
                                }
                            ],
                        },
                    ],
                },
            ],
        },
    ],


    items: [
        {

            tbar: [
                {
                    xtype: 'container',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    width: '100%',
                    items: [
                        {
                            xtype: 'fieldset',
                            width: '100%',
                            collapsible: true,
                            layout: 'hbox',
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
                                                    itemId: 'WHR314_VW_cboChul_01',
                                                    fieldLabel: replaceLocale('출근'),
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME_FULL',
                                                    valueField: 'CODE_ID2',
                                                    bind: {
                                                        store: '{cboStore_Chul}'
                                                    },
                                                    editable: false,
                                                    readOnly: true,
                                                    enableKeyEvents: true
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    itemId: 'WHR314_VW_cboChul_02',
                                                    fieldLabel: replaceLocale('기본출근'),
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME_FULL',
                                                    valueField: 'CODE_ID2',
                                                    bind: {
                                                        store: '{cboStore_Chul}'
                                                    },
                                                    editable: false,
                                                    readOnly: true,
                                                    enableKeyEvents: true
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btnStndReg',
                                                    margin: '0 1 0 0 ',
                                                    ui: 'btnCls_other2',
                                                    text: replaceLocale('기본근태사항적용')
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'WHR314_VW_btnGetKt',
                                                    margin: '0 1 0 0 ',
                                                    ui: 'btnCls_other2',
                                                    text: replaceLocale('근태기 연동'),
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'WHR314_VW_btnCalKt',
                                                    margin: '0 1 0 0',
                                                    ui: 'btnCls_other2',
                                                    text: replaceLocale('근태재계산'),
                                                }
                                            ]
                                        }
                                    ]
                                },
                            ]
                        },


                    ]
                }
            ],
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'grid',
                    itemId: 'grid_01',
                    reference: 'grid_01',
                    title: replaceLocale('일근태등록'),
                    columnSortable: true,
                    flex: 1,
                    bind: {
                        store: '{store_01}'
                    },
                    listeners: {
                        afterrender: 'onAfterRender'
                    },
                    selModel: 'cellmodel',
                    columnLines: true,
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                            listeners: {
                                edit: function (editor, context) {
                                    var record = context.record;

                                    // 수정 발생 시 체크박스 자동 체크
                                    record.set('SELECT_FLAG', true);
                                }
                            }
                        }
                    ],
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: false,
                        enableTextSelection: true,
                        preserveScrollOnRefresh: false,
                        getRowClass: function (record) {
                            if (parseInt(record.get('ROW_NUM')) % 2 != 0) {
                                return 'RowBackColorHR5';
                            }

                            return '';
                        }
                    },
                    columns: [
                        {
                            xtype: 'rownumberer',
                            locked: true
                        },
                        {
                            xtype: 'checkcolumn',
                            headerCheckbox: true,
                            dataIndex: 'SELECT_FLAG',
                            text: replaceLocale('선택'),
                            width: 50,
                            sortable: false,
                            menuDisabled: true,
                            locked: true,
                            listeners: {
                                beforecheckchange: 'onbeforecheckchange',
                                headercheckchange: 'onHeaderCheckChange',
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'left',
                            sortable: true,
                            menuDisabled: true,
                            text: replaceLocale('부서명'),
                            width: 120,
                            dataIndex: 'DEPARTMENT_NAME',
                            locked: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'left',
                            sortable: true,
                            menuDisabled: true,
                            text: replaceLocale('사원번호'),
                            width: 80,
                            dataIndex: 'EMPLOYEE_NO',
                            locked: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'left',
                            sortable: true,
                            menuDisabled: true,
                            text: replaceLocale('직위'),
                            width: 100,
                            dataIndex: 'LEVEL_NAME',
                            locked: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'left',
                            sortable: true,
                            menuDisabled: true,
                            text: replaceLocale('사원성명'),
                            width: 80,
                            dataIndex: 'BASE_NAME',
                            locked: true,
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
                            text: '<font color="#FF006C">*</font> '
                                + replaceLocale('출근구분'),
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
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 4,
                                        action: 'update'
                                    },
                                    renderer: 'onRenderer_TimeFormat1',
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
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 4,
                                        action: 'update'
                                    },
                                    renderer: 'onRenderer_TimeFormat2',
                                    exportRenderer: true
                                },
                                {
                                    text: replaceLocale('비고'),
                                    sortable: true,
                                    menuDisabled: true,
                                    width: 150,
                                    dataIndex: 'REMARK',
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 1000,
                                        action: 'update'
                                    },
                                    exportRenderer: true
                                }
                            ]
                        }
                    ]
                }
            ]
        },
    ]


});