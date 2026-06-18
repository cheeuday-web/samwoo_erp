Ext.define('iPlusERP.view.common.window.AddDept', {
    extend: 'Ext.window.Window',
    xtype: 'AddDept',
    title: replaceLocale('부서 추가'),

    controller: 'AddDept',
    viewModel: {
        type: 'AddDept'
    },

    width: 400,
    height: '60%',
    minHeight: 300,

    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    bodyPadding: 5,

    items: [
        {
            xtype: 'treepanel',
            itemId: 'treePanelDept',
            flex: 1,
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
                    dataIndex: 'text'
                },
                {
                    text: replaceLocale('부서코드'),
                    dataIndex: 'id',
                    align: 'center',
                    renderer: function (value, meta, record) {
                        if (record.get('depth') >= 0) {
                            meta.tdCls = 'fontImpotantCls';
                            return value;
                        }
                    }
                }
            ]
        }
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
});