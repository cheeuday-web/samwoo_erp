/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>인사증명서발부현황
 * 파  일  명 : WHR207_VW
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 * 수정이력 
 

 * 설      명 : 인사증명서발부현황 View
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR200.WHR207_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR207_VW',

    viewModel: 'WHR207',
    controller: 'WHR207',

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],

    layout: {
        type: 'vbox',
        align: 'stretch'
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
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
            },
            items: [
                {
                    itemId: 'test2',
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('발급일자'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_ToDate',
                                                emptyText: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0'
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
                                                emptyText: 'To',
                                                width: 130,
                                                value: new Date()
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: '적용하기'
                                            }
                                        ]
                                    }
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'test1',
                                    text: replaceLocale('선택사항'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cbo_Plant',
                                                emptyText: replaceLocale('회사명'),
                                                autoEl: {
                                                    'data-qtip': replaceLocale('회사명'),
                                                },
                                                editable: false,
                                                allowBlank: false,
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}'
                                                },
                                                forceSelection: true
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cbo_Gubun',
                                                emptyText: replaceLocale('증명서구분'),
                                                autoEl: {
                                                    'data-qtip': replaceLocale('증명서구분'),
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Gubun}'
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: replaceLocale('적용하기'),
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: replaceLocale('초기화'),
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: replaceLocale('통합검색'),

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
        },
    ],

    items: [
        {
            xtype: 'grid',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{gridStore_01}'
            },
            margin: '0 10 0 10',
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: false,
            },
            plugins: [
                {
                    ptype: 'gridexporter'
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: 'No'
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'DEPARTMENT_NAME',
                    text: replaceLocale('부서명'),

                    menuDisabled: true,
                    exportStyle: {
                        width: 140
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'EMPLOYEE_NO',
                    text: replaceLocale('사원번호'),
                    align: 'center',
                    exportStyle: {
                        width: 120
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'LEVEL_NAME',
                    text: replaceLocale('직위'),
                    exportStyle: {
                        width: 100
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'EMPLOYEE_NAME',
                    text: replaceLocale('사원성명'),
                    align: 'center',
                    exportStyle: {
                        width: 140
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CER_GBN_NAME',
                    text: replaceLocale('증명서구분'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 160
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CER_NO',
                    text: replaceLocale('발급번호'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 160
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CER_USE',
                    text: replaceLocale('사용용도'),
                    exportStyle: {
                        width: 240
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CER_PLACE',
                    text: replaceLocale('제출처'),
                    exportStyle: {
                        width: 240
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'CER_DATE',
                    text: replaceLocale('발급일자'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 160
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CER_CHARGE_NAME',
                    text: replaceLocale('발급자'),
                    align: 'center',
                    exportStyle: {
                        width: 160
                    },
                }
            ]
        }
    ]

});