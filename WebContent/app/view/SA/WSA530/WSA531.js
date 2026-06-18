/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 거래처기초잔액등록
 * 파  일  명 : WSA531
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 거래처기초잔액등록 VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA531', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA531',

    controller: 'WSA531',
    viewModel: {
        type: 'WSA531',
    },

    layout: 'fit',

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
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
                            fieldLabel: replaceLocale('기초년도'),
                            labelWidth: 90,
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'WSA531_VW_Previous',
                                    width: 30,
                                    iconCls: 'x-fa fa-angle-left'
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'WSA531_VW_yymm',
                                    name: 'searchField',
                                    width: 99,
                                    value: yyyy,
                                    fieldStyle: 'text-align:center;'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'WSA531_VW_Next',
                                    width: 30,
                                    iconCls: 'x-fa fa-angle-right'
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
                                    id: 'WSA531_VW_tf_Customer',
                                    itemId: 'WSA531_VW_tf_Customer',
                                    fieldLabel: '거래처',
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
            xtype: 'grid',
            itemId: 'WSA531_VW_grid_01',
            reference: 'grid_01',
            title: replaceLocale('거래처기초잔액등록'),
            margin: '0 5 10 5',
            scrollable: true,
            bind: {
                store: '{store_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            features: [
                {
                    ftype: "summary",
                    dock: "bottom",
                },
            ],
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1
                }
            ],
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
                getRowClass: function (record) {
                    if (parseInt(record.get('ROW_NUM')) % 2 != 0) {
                        return 'RowBackColorHR5';
                    }

                    return '';
                }
            },
            columns: [
                {
                    xtype: 'rownumberer',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return '합계';
                    },
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'DELETE_FLAG',
                    width: 50,
                    text: '삭제',
                    menuDisabled: true,
                    sortable: false,
                    headerCheckbox: false,
                    listeners: {
                        checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
                            const grid = checkcolumn.up('grid');
                            const store = grid.getStore();
                            const record = store.getAt(rowIndex);

                            if (record.crudState == "C") {
                                store.remove(record);
                            }
                        }
                    }
                },
                {

                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    flex: 1,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>거래처',
                    // editor: {
                    //     xtype: 'textfield',
                    //     editable: false,
                    //     triggers: {
                    //         search: {
                    //             cls: 'x-fa fa-search',
                    //             handler: 'onOpenWindow_Grid'
                    //         }
                    //     }
                    // }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    flex: 1,
                    align: 'end',
                    dataIndex: 'IWOL_AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    sortable: false,
                    cls: 'editColumnCls',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>기초금액',
                    editor: { // 에디터됫을때
                        xtype: 'numberfield',
                        fieldStyle: 'text-align:right;',
                        decimalPrecision: 0,
                        selectOnFocus: true,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    },
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    flex: 1,
                    align: 'end',
                    dataIndex: 'IWOL_ADD_AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    sortable: false,
                    cls: 'editColumnCls',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>부가세',
                    editor: { // 에디터됫을때
                        xtype: 'numberfield',
                        fieldStyle: 'text-align:right;',
                        decimalPrecision: 0,
                        selectOnFocus: true,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    },
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                }
            ]
        }
    ]
});