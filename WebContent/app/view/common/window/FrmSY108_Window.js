Ext.define('iPlusERP.view.common.window.FrmSY108_Window', {
    extend: 'Ext.window.Window',
    xtype: 'FrmSY108_Window',
    title: '항목 선택',

    width: 300,
    height: 500,

    controller: 'FrmSY108_Window_CT',
    viewModel: 'FrmSY108_Window_ST',

    layout: 'fit',
    items: [
        {
            xtype: 'grid',
            reference: 'grid',
            flex: 1,
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
            },
            bind: {
                store: '{gridStore_01}',
            },
            columns: [
                {
                    xtype: 'rownumberer',
                    menuDisabled: true,
                    sortable: false,
                },
                {
                    text: '코드',
                    width: 60,
                    align: 'center',
                    menuDisabled: true,
                    sortable: false,
                    hidden: true,
                    dataIndex: 'CODE_ID',
                },
                {
                    text: '항목',
                    flex: 1,
                    align: 'left',
                    menuDisabled: true,
                    sortable: false,
                    dataIndex: 'CODE_NAME',
                    renderer: 'onRednerer_01',
                },
            ],
            tbar: [
                {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'textfield',
                            id: 'tfFrmSY108_Window_01',
                            itemId: 'tfFrmSY108_Window_01',
                            fieldLabel: '항목명',
                            enableKeyEvents: true,
                            triggers: {
                                clear: {
                                    cls: 'x-form-clear-trigger',
                                    handler: 'onClearTriggerClick',
                                    hidden: true,
                                },
                            },
                            listeners: {
                                keyup: 'onKeyup_01',
                            },
                        },
                    ],
                },
            ],
            selModel: 'cellmodel',
            listeners: {
                itemdblclick: 'onitemdblclick',
            },
        },
        {
            // grid 이름
            xtype: 'textfield',
            id: 'hvFrmSY108_Window_01',
            hidden: true,
        },
        {
            // 구분코드 001 - 단일, 002 - 멀티
            xtype: 'textfield',
            id: 'hvFrmSY108_Window_02',
            hidden: true,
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
                    },
                },
            },
        ],
    },
});
