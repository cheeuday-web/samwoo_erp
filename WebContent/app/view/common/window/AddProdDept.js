Ext.define('iPlusERP.view.common.window.AddProdDept', {
    extend: 'Ext.window.Window',
    xtype: 'AddProdDept',
    title: replaceLocale('생산 부서'),

    controller: 'AddProdDept',
    viewModel: {
        type: 'AddProdDept',
    },

    width: 400,
    height: '50%',
    minHeight: 300,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },
    bodyPadding: 5,

    items: [
        {
            xtype: 'grid',
            itemId: 'gridProdDept',
            bind: {
                store: '{gridStore_MainList}',
            },
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    text: replaceLocale('생산부서코드'),
                    dataIndex: 'PROD_DEPT_CODE',
                    align: 'center',
                    flex: 1,
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    text: replaceLocale('생산부서명'),
                    dataIndex: 'PROD_DEPT_NAME',
                    flex: 2,
                },
            ],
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
