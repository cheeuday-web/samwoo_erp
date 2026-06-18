/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 사급자재등록
 * 파  일  명 : WPR202
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 사급자재등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR202', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR202',

    controller: 'WPR202',
    viewModel: {
        type: 'WPR202'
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
                                    boxLabel: '<span style="color: blue;">등록완료된건만 조회</span>'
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
            itemId: 'gridOutSourcing',
            title: replaceLocale('외주발주 품목'),
            flex: 1,
            bind: {
                store: '{gridStoreOutSourcing}'
            },
            selModel: 'cellmodel',
            // columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none'
            },
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    text: replaceLocale('등록완료'),
                    width: 70,
                    align: 'center',
                    dataIndex: 'CREATE_FLAG',
                    renderer: function (value, meta, record) {
                        if (value == '1') {
                            meta.tdStyle = 'background-color:blue;color:#fff;';
                            value = '완료';
                        } else {
                            meta.tdStyle = 'background-color:red;color:#fff;';
                            value = '미완료';
                        }

                        return value;
                    }
                },
                {
                    dataIndex: 'MATERIAL_CODE',
                    text: replaceLocale('품목코드'),
                    align: 'center',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    }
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
                    dataIndex: 'PLANT_CODE',
                    text: replaceLocale('관리사업장'),
                    align: 'center',
                    renderer: 'onRenderer_PLANT_CODE'
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    width: 200,
                    text: replaceLocale('외주처명')
                }
            ]
        },
        {
            xtype: 'grid',
            itemId: 'gridOutSourcingList',
            title: replaceLocale('외주발주 사급자재 등록'),
            bind: {
                store: '{gridStoreOutSourcingList}'
            },
            flex: 1,
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none'
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter'
                }
            ],
            tools: [
                {
                    xtype: 'button',
                    text: replaceLocale('품목 추가'),
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    listeners: {
                        click: 'onAddMaterial'
                    }
                },
                {
                    xtype: 'deleteButton',
                    text: replaceLocale('삭제')
                }
            ],
            tbar: [
                {
                    xtype: 'combobox',
                    itemId: 'cboFactory',
                    fieldLabel: replaceLocale('관리사업장'),
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                        store: '{storeCombo_Plant2}'
                    },
                    listeners: {
                        select: 'onSelect_cboFactory',
                        render: function (cbo) {
                            cbo.setValue(gPlantCode);
                        }
                    }
                },
                '->',
                {
                    xtype: 'displayfield',
                    value: "위 외주발주 품목이 외주발주서가 작성될 경우 사급출고되는 목록을 등록하는 화면입니다.",
                    fieldStyle: 'font-weight:bold;color:#FF696A'
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                            var store = grid.getStore();
                            if (!record.data.REG_FLAG) {
                                store.remove(record);
                            }
                        }
                    }
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_FLAG_NAME',
                    text: replaceLocale('품목계정'),
                    align: 'center'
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
                    text: replaceLocale('Part No')
                },
                {
                    dataIndex: 'UNIT_NAME',
                    text: replaceLocale('단위'),
                    width: 65,
                    align: 'center'
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'UNIT_WEIGHT',
                    text: replaceLocale('단중(g/EA)'),
                    editor: null
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'QTYPERUNIT',
                    width: 120,
                    cls: 'editColumnCls',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale('단위소요량(EA)')
                },
            ]
        }
    ]
});