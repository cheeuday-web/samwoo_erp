/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 매출/수금현황(매출원장)
 * 파  일  명 : WSA533
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 매출/수금현황(매출원장) VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA533', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA533',

    controller: 'WSA533',
    viewModel: {
        type: 'WSA533',
    },

    layout: {
        type: 'vbox',
        align: 'stretch'
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2'
        },
    ],
    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: ''
                }
            },
            items: [
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    id: 'WSA533_VW_tf_Customer',
                                    itemId: 'WSA533_VW_tf_Customer',
                                    fieldLabel: replaceLocale('거래처'),
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    width: 300,
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                            ]
                        }
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('수금일'),
                            labelWidth: 90,
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'datefield',
                                    itemId: 'WSA533_VW_dtFromdate',
                                    flex: 1,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
                                },
                                {
                                    xtype: 'label',
                                    text: '~',
                                    padding: '5 7 0 7'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'WSA533_VW_dtTodate',
                                    flex: 1,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: new Date()
                                }
                            ]
                        }
                    ]
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    id: 'WSA533_VW_tf_BIGO',
                                    itemId: 'WSA533_VW_tf_BIGO',
                                    fieldLabel: replaceLocale('비고'),
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    width: 300,
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            margin: '0 5 10 5',
            title: replaceLocale('매출/수금현황(매출원장)'),
            bind: {
                store: '{store_01}'
            },
            columnLines: true,
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true
            },
            features: [{
                ftype: 'summary',
                dock: 'bottom'
            }],
            plugins: [
                {
                    ptype: 'gridexporter'
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return '합계';
                    },
                },
                {

                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 200,
                    dataIndex: 'CUSTOMER_NAME',
                    text: replaceLocale('거래처'),
                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                        return record.get('ROW_SEQ1') == 1 ? value : '';
                    }
                },
                {
                    xtype: 'datecolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 100,
                    dataIndex: 'REPAY_DATE',
                    format: 'Y-m-d',
                    text: replaceLocale('매출') + '<BR>' + replaceLocale('수금일')
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'IWOL_AMOUNT',
                    format: '0,000',
                    width: 100,
                    text: replaceLocale('이월잔액'),
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'SALES_AMOUNT',
                    format: '0,000',
                    width: 100,
                    text: replaceLocale('매출액'),
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('수금액'),
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    sortable: true,
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            style: 'text-align:center;',
                            align: 'end',
                            dataIndex: 'CASH_AMOUNT',
                            format: '0,000',
                            width: 100,
                            text: replaceLocale('현금'),
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            style: 'text-align:center;',
                            align: 'end',
                            dataIndex: 'BILL_AMOUNT',
                            format: '0,000',
                            width: 100,
                            text: replaceLocale('어음'),
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'cneter',
                            dataIndex: 'BLLBCNO',
                            text: replaceLocale('어음번호'),
                            menuDisabled: true,
                            sortable: false
                        }
                    ]
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'AMOUNT',
                    format: '0,000',
                    width: 100,
                    text: replaceLocale('현잔액'),
                    // summaryType: 'sum',
                    // summaryRenderer: function (value, summaryData, dataIndex) {
                    //     return Ext.util.Format.number(value, '0,000');
                    // },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 250,
                    dataIndex: 'COLLECT_MEMO',
                    text: replaceLocale('비고')
                },
                {

                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 120,
                    dataIndex: 'REGISTER',
                    text: replaceLocale('등록자')
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    style: 'text-align:center;',
                    dataIndex: 'BASE_NAME',
                    width: 120,
                    text: replaceLocale('최종수정자')
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    width: 130,
                    style: 'text-align:center;',
                    dataIndex: 'OPTIME',
                    text: replaceLocale('최종수정일시')
                }
            ]
        }
    ]

});