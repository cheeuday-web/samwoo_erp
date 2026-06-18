/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 수금등록
 * 파  일  명 : WSA532
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 수금등록 VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA532', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA532',

    controller: 'WSA532',
    viewModel: {
        type: 'WSA532',
    },

    layout: {
        type: 'vbox',
        align: 'stretch'
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2'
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
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    id: 'WSA532_VW_tf_Customer',
                                    itemId: 'WSA532_VW_tf_Customer',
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
                                    xtype: 'button',
                                    itemId: 'WSA532_VW_Previous',
                                    width: 30,
                                    margin: '0 5 0 0',
                                    iconCls: 'x-fa fa-angle-left'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'WSA532_VW_yymm',
                                    name: 'searchField',
                                    width: 110,
                                    value: new Date(),
                                    format: 'Y-m-d',
                                    margin: '0 5 0 0'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'WSA532_VW_Next',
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
                                    id: 'WSA532_VW_tf_BIGO',
                                    itemId: 'WSA532_VW_tf_BIGO',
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
            itemId: 'WSA532_VW_grid_01',
            flex: 1,
            margin: '0 5 10 5',
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    padding: 0,
                    layout: {
                        type: 'hbox',
                        padding: '0 10 10 10'
                    },
                    items: [
                        {
                            xtype: 'button',
                            itemId: 'BtnNew',
                            margin: '0 1 0 0',
                            ui: 'btnCls_other2',
                            text: '행추가'
                        },
                        {

                            xtype: 'button',
                            itemId: 'BtnDelete',
                            margin: '0 1 0 0',
                            ui: 'btnCls_other2',
                            text: '행삭제'

                        },
                        {
                            xtype: 'displayfield',
                            height: 30,
                            padding: '0 0 0 10',
                            value: '<font color="red"> * 거래처와 수금일을 입력하면 이월잔액이 조회됩니다.</font>'
                        },
                    ]
                }
            ],
            bind: {
                store: '{store_01}'
            },
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                //stripeRows: false,
                enableTextSelection: true
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                    listeners: {
                        edit: 'onRenderer_Edit'
                    }
                },
                {
                    ptype: 'gridexporter'
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    width: gColdWidth_RowNumber3
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'CUSTOMER_CODE',
                    text: replaceLocale('거래처코드')
                },
                {
                    xtype: 'gridcolumn',
                    width: 160,
                    dataIndex: 'CUSTOMER_NAME',
                    text:
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        replaceLocale('거래처명'),
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'textfield',
                        enableKeyEvents: true,
                        selectOnFocus: true,
                        editable: true,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onSearchCustomer',
                            },
                        },
                        listeners: {
                            keyup: 'onKeyUpCustomer',
                            change: function (field, value) {
                                if (field.getValue().length == 0) {
                                    field.setCodeValue('');
                                }
                            },
                        },
                    },
                },
                {
                    xtype: 'datecolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 150,
                    dataIndex: 'REPAY_DATE',
                    format: 'Y-m-d',
                    cls: 'editColumnCls',
                    text:
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        replaceLocale('수금일'),
                    editor: {
                        xtype: 'datefield',
                        format: 'Ymd',
                        selectOnFocus: true,
                        maxValue: new Date(),
                        allowBlank: false
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'IWOL_AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    sortable: false,
                    editor: false,
                    text: replaceLocale('이월잔액')
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'CASH_AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    sortable: false,
                    cls: 'editColumnCls',
                    text: replaceLocale('현금'),
                    editor: { // 에디터됫을때
                        xtype: 'numberfield',
                        fieldStyle: 'text-align:right;',
                        decimalPrecision: 0,
                        selectOnFocus: true,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'BILL_AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    cls: 'editColumnCls',
                    sortable: false,
                    text: replaceLocale('어음'),
                    editor: { // 에디터됫을때
                        xtype: 'numberfield',
                        fieldStyle: 'text-align:right;',
                        decimalPrecision: 0,
                        selectOnFocus: true,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    }
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'cneter',
                    cls: 'editColumnCls',
                    dataIndex: 'BLLBCNO',
                    text: replaceLocale('어음번호'),
                    editor: {
                        xtype: 'textfield',
                        maxLength: 30, // 30자 제한
                        enforceMaxLength: true,
                        selectOnFocus: true
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'AMOUNT',
                    format: '0,000,000,000',
                    menuDisabled: true,
                    sortable: false,
                    editor: false,
                    text: replaceLocale('현잔액')
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 200,
                    cls: 'editColumnCls',
                    dataIndex: 'COLLECT_MEMO',
                    text: replaceLocale('비고'),
                    editor: {
                        xtype: 'textfield',
                        maxLength: 200, // 200자 제한
                        enforceMaxLength: true,
                        selectOnFocus: true
                    }
                },
                {

                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 150,
                    dataIndex: 'REGISTER',
                    text: replaceLocale('등록자')
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    style: 'text-align:center;',
                    dataIndex: 'BASE_NAME',
                    width: 150,
                    text: replaceLocale('최종수정자')
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    width: 150,
                    style: 'text-align:center;',
                    dataIndex: 'OPTIME',
                    text: replaceLocale('최종수정일시')
                }
            ]
        }
    ]

});