/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 사급자재현황
 * 파  일  명 : WPR203
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 사급자재현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR203', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR203',

    controller: 'WPR203',
    viewModel: {
        type: 'WPR203'
    },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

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
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    ytype: true,
                                    text: '검색어',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                itemId: 'txtSearch1',
                                                emptyText: '품목통합검색',
                                                autoEl: {
                                                    'data-qtip': "품목통합검색"
                                                },
                                                inputType: 'search',
                                                enableKeyEvents: true
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'txtSearch2',
                                                emptyText: '외주처검색',
                                                autoEl: {
                                                    'data-qtip': "외주처검색"
                                                },
                                                inputType: 'search',
                                                enableKeyEvents: true
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_Search',
                                                        ui: 'btnCls_other2',
                                                        text: '검색'
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_SearchReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화'
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    xtype: 'button',
                                    text: replaceLocale('선택사항'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'combo',
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                inputAttrTpl: "사업장",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}'
                                                },
                                                editable: true,
                                                forceSelection: true,
                                                listeners: {
                                                    render: function (cbo) {
                                                        cbo.setValue(gPlantCode);
                                                        cbo.resetOriginalValue(gPlantCode);
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_MaterialFlag',
                                                emptyText: replaceLocale('품목계정'),
                                                inputAttrTpl: "품목계정",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_OrderGbn}'
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: replaceLocale('적용하기')
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: replaceLocale('초기화')
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    xtype: 'checkbox',
                                    itemId: 'ckCreateFlag',
                                    boxLabel: '<span style="color: blue;">등록완료된건만 조회</span>',
                                    hidden: true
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
            itemId: 'grid_Order',
            title: replaceLocale('사급자재현황'),
            flex: 1,
            bind: {
                store: '{gridStore_Order}'
            },
            stateful: true,
            stateId: 'WPR203_grid_Order_V1' + window.sessionStorage.getItem('loginFlagUser'),
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    dataIndex: 'PLANT_CODE',
                    text: replaceLocale('관리사업장'),
                    align: 'center',
                    renderer: 'onRenderer_PLANT_CODE'
                },
                {
                    dataIndex: 'MATERIAL_CODE',
                    text: replaceLocale('품목코드'),
                    align: 'center'
                },
                {
                    dataIndex: 'MATERIAL_NAME',
                    width: 200,
                    text: replaceLocale('품목명')
                },
                {
                    dataIndex: 'MATERIAL_SPEC',
                    width: 200,
                    text: replaceLocale('규격')
                },
                {
                    dataIndex: 'MANUFACTORY',
                    width: 200,
                    text: replaceLocale('제조사')
                },
                {
                    dataIndex: 'PART_NO',
                    width: 200,
                    text: replaceLocale('Part No')
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'STANDARD_PRICE',
                    text: replaceLocale('표준단가')
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    width: 200,
                    text: replaceLocale('외주처명')
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('사급자재'),
                    align: 'center',
                    columns: [
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'S_MATERIAL_FLAG_NAME',
                            text: replaceLocale('품목계정'),
                            align: 'center'
                        },
                        {
                            dataIndex: 'S_MATERIAL_CODE',
                            text: replaceLocale('품목코드'),
                            align: 'center'
                        },
                        {
                            dataIndex: 'S_MATERIAL_NAME',
                            width: 200,
                            text: replaceLocale('품목명')
                        },
                        {
                            dataIndex: 'S_MATERIAL_SPEC',
                            width: 200,
                            text: replaceLocale('규격')
                        },
                        {
                            dataIndex: 'S_MANUFACTORY',
                            width: 200,
                            text: replaceLocale('제조사')
                        },
                        {
                            dataIndex: 'S_PART_NO',
                            text: replaceLocale('Part No')
                        },
                        {
                            dataIndex: 'S_UNIT_NAME',
                            text: replaceLocale('단위'),
                            width: 65,
                            align: 'center'
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'S_UNIT_WEIGHT',
                            text: replaceLocale('단중(g/EA)'),
                            editor: null
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'S_QTYPERUNIT',
                            width: 120,
                            text: replaceLocale('단위소요량(EA)')
                        },
                    ]
                }
            ]
        }
    ]
});