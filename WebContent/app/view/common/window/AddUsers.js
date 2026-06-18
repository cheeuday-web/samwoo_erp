Ext.define('iPlusERP.view.common.window.AddUsers', {
    extend: 'Ext.window.Window',
    xtype: 'AddUsers',
    title: replaceLocale('사용자 선택'),

    controller: 'AddUsers',
    viewModel: {
        type: 'AddUsers'
    },

    width: '65%',
    height: '60%',

    layout: {
        type: 'hbox',
        align: 'stretch'
    },
    bodyPadding: 5,

    items: [
        {
            xtype: 'treepanel',
            itemId: 'treePanelDept',
            width: 300,
            useArrows: true,
            cls: 'treeClsDept',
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
                        flex: 1,
                        fieldDefaults: {
                            labelSeparator: ''
                        },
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
                                    xtype: 'combo',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_FACTORY}'
                                    },
                                    listeners: {
                                        render: function (cbo) {
                                            cbo.setValue(gFactoryCode);
                                        }
                                    }
                                }
                            ]
                        }
                    ]
                }
            ],
            columns: [
                {
                    xtype: 'treecolumn',
                    text: replaceLocale('부서명'),
                    flex: 1,
                    dataIndex: 'text',
                    // renderer: 'onRenderer_Search',
                }
            ]
        },
        {
            xtype: 'splitter',
            width: 10
        },
        {
            xtype: 'grid',
            itemId: 'gridMain',
            flex: 1,
            bind: {
                store: '{gridStoreMain}'
            },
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
                        flex: 1,
                        fieldDefaults: {
                            labelSeparator: ''
                        },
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
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: replaceLocale('통합검색'),
                                    emptyText: '부서, 이름, 직위 검색',
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                }
                            ]
                        }
                    ]
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    dataIndex: 'ROW_NUM'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    dataIndex: 'SELECT'
                },
                {
                    text: replaceLocale('사진'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'USER_IMAGE',
                    hidden: true,
                    renderer: function (value, meta, record) {
                        var empNo = record.get('EMPLOYEE_NO').trim();

                        if (record.get('IMAGE_FLAG') == '1') {
                            value = '<img class="setUserImage" src="' + Ext.manifest.imageUrl + 'userImage/' + empNo + '.jpg" width="60" height="60" onerror="this.src=\'resources/images/user.png\'" />';
                        } else {
                            value = '<img class="setUserImage" src="resources/images/user.png" width="60" height="60" />';
                        }
                        return value;
                    }
                },
                {
                    text: replaceLocale('부서'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'DEPARTMENT_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
                {
                    text: replaceLocale('이름'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'BASE_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
                {
                    text: replaceLocale('직위'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'LEVEL_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                }
            ]
        },
        {
            width: 50,
            itemId: 'multiBtn',
            layout: { type: 'vbox', align: 'center', pack: 'center' },
            style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
            items: [
                {
                    xtype: 'button',
                    itemId: 'btn_Right',
                    iconCls: 'x-fa fa-angle-right',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleRight',
                    margin: '5 0 20 0',
                    iconCls: 'x-fa fa-angle-double-right',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_Left',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-left',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleLeft',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-double-left',
                    ui: 'btnCls_other2'
                }
            ]
        },
        {
            xtype: 'grid',
            itemId: 'gridSelect',
            flex: 1,
            bind: {
                store: '{gridStoreSelect}'
            },
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE'
                },
                {
                    text: replaceLocale('부서'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'DEPARTMENT_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
                {
                    text: replaceLocale('이름'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'BASE_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
                {
                    text: replaceLocale('직위'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'LEVEL_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                }
            ]
        }
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
            '->',
            {
                xtype: 'button',
                itemId: 'btn_Apply',
                text: replaceLocale('적용')
            },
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
});