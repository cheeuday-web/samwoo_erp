Ext.define('iPlusERP.view.CO.WCO310.WCO311_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO311_VW',
    requires: [
        'iPlusERP.controller.CO.WCO310.WCO311_CT',
        'iPlusERP.store.CO.WCO310.WCO311_ST'
    ],
    controller: 'WCO311_CT',
    viewModel: {
        type: 'WCO311_ST'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],
    items: [
        {
            height: 400,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_ITEM_KIND1',
                    flex: 1,
                    margin: '0 5 0 0',
                    bind: {
                        store: '{gridStore_ITEM_KIND1}'
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true
                    },
                    plugins: [{
                        ptype: 'cellediting',
                        clicksToEdit: 1
                    }],
                    tbar: [
                        {
                            xtype: 'button',
                            itemId: 'BtnAdd01',
                            text: replaceLocale('행추가'),
                            ui: 'btnCls_other2'
                        },
                        {
                            xtype: 'deleteButton',
                            itemId: 'BtnDelete01',
                            text: replaceLocale('행삭제'),
                            ui: 'btnCls_other2'
                        }
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            flex: 1,
                            style: 'text-align:center;',
                            defaultWidth: 60,
                            dataIndex: 'ITEM_KIND_NAME1',
                            text: '대분류명',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
                        {
                            xtype: 'checkcolumn',
                            text: replaceLocale('삭제'),
                            dataIndex: 'DELETE',
                            listeners: {
                                beforecheckchange: function (column, rowIndex, checked, record) {
                                    var grid = column.up('grid');
                                    var store = grid.getStore();
                                }
                            }
                        },
                    ]
                },
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_ITEM_KIND2',
                    flex: 1,
                    margin: '0 5 0 0',
                    bind: {
                        store: '{gridStore_ITEM_KIND2}'
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true
                    },
                    plugins: [{
                        ptype: 'cellediting',
                        clicksToEdit: 1
                    }],
                    tbar: [
                        {
                            xtype: 'button',
                            itemId: 'BtnAdd02',
                            ui: 'btnCls_other2',
                            text: replaceLocale('행추가')
                        },
                        {
                            xtype: 'deleteButton',
                            itemId: 'BtnDelete02',
                            ui: 'btnCls_other2',
                            text: '행삭제'
                        }
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            flex: 1,
                            style: 'text-align:center;',
                            defaultWidth: 60,
                            dataIndex: 'ITEM_KIND_NAME2',
                            text: replaceLocale('중분류명'),
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
                        {
                            xtype: 'checkcolumn',
                            text: replaceLocale('삭제'),
                            dataIndex: 'DELETE',
                            listeners: {
                                beforecheckchange: function (column, rowIndex, checked, record) {
                                    var grid = column.up('grid');
                                    var store = grid.getStore();
                                }
                            }
                        },
                    ]
                },
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_ITEM_KIND3',
                    flex: 1,
                    bind: {
                        store: '{gridStore_ITEM_KIND3}'
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true
                    },
                    plugins: [{
                        ptype: 'cellediting',
                        clicksToEdit: 1
                    }],
                    tbar: [
                        {
                            xtype: 'button',
                            itemId: 'BtnAdd03',
                            ui: 'btnCls_other2',
                            text: replaceLocale('행추가')
                        },
                        {
                            xtype: 'deleteButton',
                            itemId: 'BtnDelete03',
                            ui: 'btnCls_other2',
                            text: replaceLocale('행삭제')
                        }
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            flex: 1,
                            style: 'text-align:center;',
                            defaultWidth: 60,
                            dataIndex: 'ITEM_KIND_NAME3',
                            text: replaceLocale('소분류명'),
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
                        {
                            xtype: 'checkcolumn',
                            text: replaceLocale('삭제'),
                            dataIndex: 'DELETE',
                            listeners: {
                                beforecheckchange: function (column, rowIndex, checked, record) {
                                    var grid = column.up('grid');
                                    var store = grid.getStore();
                                }
                            }
                        },
                    ]
                }
            ]
        },
        {
            xtype: 'gridpanel',
            itemId: 'grid_ITEM_ALL',
            flex: 1,
            title: '등록내역 현황',
            bind: {
                store: '{gridStore_ITEM_ALL}'
            },
            advanceGroupFlag: true,
            features: [{
                ftype: 'advancedgrouping',
                groupsColumnWidth: 200,
                groupHeaderTpl: '{name} ({group.items.length})',
                expandTip: window.localStorage.getItem('lang') == 'ko_KR' ? '열기. CTRL + 클릭시 다른 모든 항목 닫힘' : 'Click to collapse. CTRL/click collapses all others',
                collapseTip: window.localStorage.getItem('lang') == 'ko_KR' ? '닫기. CTRL + 클릭시 다른 모든 항목 닫힘' : 'Click to expand. CTRL/click collapses all others',
            }],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: 'No'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 300,
                    defaultWidth: 60,
                    dataIndex: 'ITEM_KIND_NAME1',
                    text: '대분류명',
                    // renderer: function (value, meta, record, rowIndex, colIndex, store) {
                    //     var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('ITEM_KIND_NAME1'),
                    //         last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('ITEM_KIND_NAME1');
                    //     meta.css += 'row-span' + (first ? ' row-span-first' : '') + (last ? ' row-span-last' : '');
                    //     if (first) {
                    //         var i = rowIndex + 1;
                    //         while (i < store.getCount() && value === store.getAt(i).get('ITEM_KIND_NAME1')) {
                    //             i++;
                    //         }
                    //         var rowHeight = 20, padding = 6,
                    //             height = (rowHeight * (i - rowIndex) - padding) + 'px';
                    //         meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
                    //     }
                    //     return first ? value : '';
                    // }
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 300,
                    defaultWidth: 60,
                    dataIndex: 'ITEM_KIND_NAME2',
                    text: '중분류명',
                    // renderer: function (value, meta, record, rowIndex, colIndex, store) {
                    //     var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('ITEM_KIND_NAME2'),
                    //         last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('ITEM_KIND_NAME2');
                    //     meta.css += 'row-span' + (first ? ' row-span-first' : '') + (last ? ' row-span-last' : '');
                    //     if (first) {
                    //         var i = rowIndex + 1;
                    //         while (i < store.getCount() && value === store.getAt(i).get('ITEM_KIND_NAME2')) {
                    //             i++;
                    //         }
                    //         var rowHeight = 20, padding = 6,
                    //             height = (rowHeight * (i - rowIndex) - padding) + 'px';
                    //         meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
                    //     }
                    //     return first ? value : '';
                    // }
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 300,
                    defaultWidth: 60,
                    dataIndex: 'ITEM_KIND_NAME3',
                    text: '소분류명'
                }
            ]
        }
    ]
});