Ext.define('iPlusERP.view.common.window.AddOrderGBN', {
    extend: 'Ext.window.Window',
    xtype: 'AddOrderGBN',
    title: replaceLocale('발주구분 선택'),

    controller: 'AddOrderGBN',
    viewModel: {
        type: 'AddOrderGBN'
    },

    width: '20%',
    height: '70%',

    layout: {
        type: 'hbox',
        align: 'stretch'
    },
    bodyPadding: 5,

    items: [
        {
            xtype: 'grid',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{gridStore_01}'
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
                                    emptyText: '구분코드, 발주구분명',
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
                },
                {
                    text: replaceLocale('구분코드'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'GBN_CODE',
                    renderer: function (value, meta, record) {
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
                {
                    text: replaceLocale('발주구분명'),
                    flex: 1,
                    align: 'center',
                    dataIndex: 'GBN_NAME',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        meta.tdStyle = 'vertical-align:middle;';
                        return value;
                    }
                },
            ]
        },
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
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