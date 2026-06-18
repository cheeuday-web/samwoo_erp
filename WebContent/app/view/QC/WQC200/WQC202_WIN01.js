/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : WQC202_WIN01.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.20
 * 수정이력 
 *    1. 2024.11.20
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록
 ***************************************************************************/

Ext.define('iPlusERP.view.QC.WQC200.WQC202_WIN01', {
    extend: 'Ext.window.Window',
    xtype: 'WQC202_WIN01',
    title: replaceLocale('검사항목 기준 설정'),

    controller: 'WQC202_WIN01_CT',
    viewModel: {
        type: 'WQC202_WIN01_ST',
    },

    width: 400,
    height: '70%',
    minHeight: 500,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },
    // dockedItems: [
    //     {
    //         xtype: 'commonToolbar2',
    //     },
    // ],
    tbar: [
        {
            xtype: 'fieldset',
            title: replaceLocale('상세검색'),
            flex: 1,
            layout: {
                type: 'vbox',
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
            },
            collapsible: true,
            items: [
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'textfield',
                            itemId: 'tf_Search',
                            fieldLabel: '검사항목',
                            // emptyText: '',
                            flex: 2,
                            inputType: 'search',
                            checkChangeBuffer: 300,
                            enableKeyEvents: true,
                        },
                    ],
                },
            ],
        },
    ],
    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{gridStore_01}',
            },
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                plugins: {
                    gridviewdragdrop: {
                        containerScroll: true,
                    },
                },
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter',
                },
            ],
            tools: [
                {
                    xtype: 'button',
                    itemId: 'onBtnNew',
                    margin: '0 5 0 0',
                    text: replaceLocale('행추가'),
                    ui: 'btnCls_other2',
                    handler: 'onBtnNew',
                },
                {
                    xtype: 'button',
                    itemId: 'onBtnDelete',
                    margin: '0 5 0 0',
                    text: replaceLocale('행삭제'),
                    ui: 'btnCls_other2',
                    handler: 'onBtnDelete',
                    hidden: true,
                },
                {
                    xtype: 'button',
                    itemId: 'onReg',
                    text: replaceLocale('저장'),
                    ui: 'btnCls_other2',
                    handler: 'onReg',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'INSPECT_NAME',
                    text: '검사항목',
                    flex: 1,
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false,
                    },
                    sortable: false,
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                            var store = grid.getStore();
                        },
                    },
                    hidden: true,
                },
            ],
        },
    ],
});
