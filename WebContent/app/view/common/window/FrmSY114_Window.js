Ext.define('iPlusERP.view.common.window.FrmSY114_Window', {
    extend: 'Ext.window.Window',
    xtype: 'FrmSY114_Window',
    title: '가용LOT',

    closeToolText: '닫기',

    width: 850,
    height: 500,

    requires: ['iPlusERP.controller.common.window.FrmSY114_Window_CT', 'iPlusERP.store.common.window.FrmSY114_Window_ST'],

    controller: 'FrmSY114_Window_CT',
    viewModel: {
        type: 'FrmSY114_Window_ST',
    },

    layout: 'fit',
    items: [
        {
            xtype: 'grid',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{store_01}',
            },
            // selModel: 'cellmodel',
            // columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
            ],
            tbar: [
                {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    margin: '0 0 1 0',
                    hidden: true,
                    items: [
                        {
                            xtype: 'textfield',
                            itemId: 'tf_Search',
                            fieldLabel: '통합검색',
                            labelAlign: 'right',
                            labelSeparator: '',
                            labelWidth: 95,
                            width: 510,
                            checkChangeBuffer: 300,
                            readOnly: true,
                            readOnlyCls: 'fieldReadOnlyCls',
                            enableKeyEvents: true,
                            triggers: {
                                clear: {
                                    cls: 'x-fa fa-times fa-2x',
                                    handler: 'onClearTriggerClick',
                                    extraCls: 'triggers_custom',
                                    hidden: true,
                                },
                            },
                            listeners: {
                                render: function (field) {
                                    this.searchField = field;
                                },
                            },
                        },
                    ],
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'WAREHOUSE_NAME',
                    text: '창고명',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    align: 'center',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: 'Part No',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: '제조사',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'LOT_NO',
                    text: 'Lot No',
                    autoSizeColumn: true,
                },
                {
                    xtype: 'numbercolumn',
                    header: '재고량',
                    format: '0,000',
                    dataIndex: 'STOCK_QTY',
                    autoSizeColumn: true,
                    editor: null,
                },
                // {
                // 	xtype: 'numbercolumn',
                //     style: 'text-align:center;',
                //     align: 'end',
                //     flex: 1,
                //     header: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>선택량',
                //     format: '0,000',
                //     dataIndex: 'SELECT_QTY',
                // 	menuDisabled: true,
                // 	autoSizeColumn: true,
                // }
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
