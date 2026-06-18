Ext.define('iPlusERP.view.SA.WSA520.WSA521_AddWareHouse', {
    extend: 'Ext.window.Window',
    xtype: 'WSA521_AddWareHouse',
    title: replaceLocale('창고 선택'),

    controller: 'WSA521_AddWareHouse',
    viewModel: {
        type: 'WSA521_AddWareHouse'
    },

    width: '60%',
    height: '60%',

    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    bodyPadding: 5,

    items: [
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
                                    emptyText: '창고코드, 창고명 검색',
                                    inputType: 'search',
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
            features: [{
                ftype: 'grouping',
                collapsible: true,
                startCollapsed: false,
                showSummaryRow: false,
                groupHeaderTpl: '<font style="font-weight:bold;color:#000;">창고구분 - {name}</font> ({children.length})',
                expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
                collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘')
            }],
            columns: [
                {
                    text: 'No',
                    align: 'center',
                    width: 45,
                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                        var num = 0;
                        store.each(function (r) {
                            if (r.get('TYPE_FLAG_NAME') == record.get('TYPE_FLAG_NAME')) {
                                num++;
                            }
                            return record != r;
                        });
                        return num;
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return '합계';
                    }
                },
                {
                    text: replaceLocale('창고코드'),
                    align: 'center',
                    dataIndex: 'WAREHOUSE_CODE',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    }
                },
                {
                    text: replaceLocale('창고명'),
                    width: 250,
                    dataIndex: 'WAREHOUSE_NAME'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('불용창고'),
                    width: 70,
                    dataIndex: 'NOT_USE_FLAG',
                    disabled: true
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('현재고표시'),
                    width: 85,
                    dataIndex: 'NOW_QTY_FLAG',
                    disabled: true
                },
                {
                    text: replaceLocale('담당자'),
                    align: 'center',
                    dataIndex: 'CHARGER_NAME'
                },
                {
                    text: replaceLocale('담당부서'),
                    dataIndex: 'CHARGER_DEPT_NAME'
                },
                {
                    text: replaceLocale('전화번호'),
                    align: 'center',
                    dataIndex: 'TELEPHONE_NO'
                },
                {
                    text: replaceLocale('팩스번호'),
                    dataIndex: 'FACSIMILIE_NO'
                },
                {
                    text: replaceLocale('주소'),
                    width: 200,
                    dataIndex: 'ADDRESS'
                },
                {
                    text: replaceLocale('비고'),
                    width: 200,
                    dataIndex: 'ETC'
                },
                {
                    text: replaceLocale('NOW_QTY1'),
                    width: 200,
                    dataIndex: 'NOW_QTY1',
                    hidden: true,
                },
                {
                    text: replaceLocale('NOW_QTY2'),
                    width: 200,
                    dataIndex: 'NOW_QTY2',
                    hidden: true,
                },
                {
                    text: replaceLocale('NOW_QTY3'),
                    width: 200,
                    dataIndex: 'NOW_QTY3',
                    hidden: true,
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