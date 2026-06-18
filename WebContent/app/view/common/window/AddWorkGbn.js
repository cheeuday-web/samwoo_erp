Ext.define('iPlusERP.view.common.window.AddWorkGbn', {
    extend: 'Ext.window.Window',
    xtype: 'AddWorkGbn',
    title: replaceLocale('공정구분 선택'),

    controller: 'AddWorkGbn',
    viewModel: {
        type: 'AddWorkGbn',
    },

    width: '50%',
    height: '60%',

    layout: {
        type: 'hbox',
        align: 'stretch',
    },
    bodyPadding: 5,

    items: [
        {
            xtype: 'grid',
            itemId: 'gridWorkGbn',
            flex: 2,
            bind: {
                store: '{gridStore_WorkGbn}',
            },
            tbar: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    title: replaceLocale('상세검색'),
                    collapsible: true,
                    layout: {
                        type: 'hbox',
                        align: 'stretch',
                    },
                    defaults: {
                        flex: 1,
                        fieldDefaults: {
                            labelSeparator: '',
                        },
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: {
                                type: 'vbox',
                                align: 'stretch',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: replaceLocale('통합검색'),
                                    emptyText: '공정코드, 공정명 검색',
                                    inputType: 'search',
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search',
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'SELECT',
                    text: replaceLocale('선택'),
                },
                {
                    text: replaceLocale('공정구분코드'),
                    align: 'center',
                    dataIndex: 'COL_SEQ',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    text: replaceLocale('공정구분명'),
                    width: 200,
                    dataIndex: 'COL_NAME',
                },
                {
                    text: replaceLocale('발생상세'),
                    flex: 1,
                    dataIndex: 'REPORT_CHARGE_DESC',
                },
                {
                    text: replaceLocale('조치상세'),
                    flex: 1,
                    dataIndex: 'SOLVE_CHARGE_DESC',
                }
            ],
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
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleRight',
                    margin: '5 0 20 0',
                    iconCls: 'x-fa fa-angle-double-right',
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'button',
                    itemId: 'btn_Left',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-left',
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleLeft',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-double-left',
                    ui: 'btnCls_other2',
                },
            ],
        },
        {
            xtype: 'grid',
            itemId: 'gridSelect',
            flex: 2,
            bind: {
                store: '{gridStoreSelect}',
            },
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE',
                },
                {
                    text: replaceLocale('공정구분코드'),
                    align: 'center',
                    dataIndex: 'COL_SEQ'
                },
                {
                    text: replaceLocale('공정구분명'),
                    width: 200,
                    dataIndex: 'COL_NAME',
                },
                {
                    text: replaceLocale('발생상세'),
                    flex: 1,
                    dataIndex: 'REPORT_CHARGE_DESC',
                },
                {
                    text: replaceLocale('조치상세'),
                    flex: 1,
                    dataIndex: 'SOLVE_CHARGE_DESC',
                }
            ],
        },
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
            {
                xtype: 'button',
                itemId: 'btn_Apply',
                text: '적용',
                ui: 'default-small',
            },
            {
                xtype: 'button',
                text: replaceLocale('닫기'),
                ui: 'btnCls_other5',
                listeners: {
                    click: function (btn) {
                        btn.up('window').close();
                    },
                },
            },
        ],
    },
});
