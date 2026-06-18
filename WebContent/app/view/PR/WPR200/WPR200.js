/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주단가 등록
 * 파  일  명 : WPR200
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 외주단가 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR200', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR200',

    controller: 'WPR200',
    viewModel: {
        type: 'WPR200'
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
                                                // listeners: {
                                                //     render: function (cbo) {
                                                //         cbo.setValue(gPlantCode);
                                                //         cbo.resetOriginalValue(gPlantCode);
                                                //     }
                                                // }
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
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'OUTORDER_UPRICE',
                    text: replaceLocale('외주단가')
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('적용일'),
                    dataIndex: 'APPLY_DATE',
                }
            ]
        },
        {
            layout: { type: 'vbox', align: 'center', pack: 'center' },
            style: 'border-top:1px solid #eee;',
            bodyPadding: '5 0'
        },
        {
            xtype: 'form',
            items: [
                {
                    xtype: 'fieldset',
                    title: replaceLocale('외주단가 등록'),
                    collapsible: true,
                    flex: 1,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: replaceLocale('품목코드'),
                                            name: 'MATERIAL_CODE',
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        }
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 2,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: replaceLocale('Part No'),
                                            name: 'PART_NO',
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: replaceLocale('품목명'),
                                            name: 'MATERIAL_NAME',
                                            flex: 1,
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            name: 'CUSTOMER_CODE',
                                            itemId: 'tf_CUSTOMER_CODE',
                                            fieldLabel: replaceLocale('외주처코드'),
                                            afterLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            allowBlank: false,
                                            editable: false,
                                            fieldStyle: 'background-color:#eee;',
                                            triggers: {
                                                search: {
                                                    cls: 'x-form-search-trigger',
                                                    handler: 'onSearch_CUSTOMER_CODE'
                                                }
                                            }
                                        }
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [

                                        {
                                            xtype: 'combo',
                                            fieldLabel: replaceLocale('관리사업장'),
                                            afterLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            name: 'PLANT_CODE',
                                            queryMode: 'local',
                                            displayField: 'CODE_NAME',
                                            valueField: 'CODE_ID',
                                            bind: {
                                                store: '{storeCombo_Plant2}'
                                            },
                                            allowBlank: false
                                        },
                                    ]
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: replaceLocale('규격'),
                                            name: 'MATERIAL_SPEC',
                                            flex: 1,
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            name: 'CUSTOMER_NAME',
                                            fieldLabel: replaceLocale('외주처명'),
                                            afterLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            flex: 1,
                                            allowBlank: false,
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'datefield',
                                            fieldLabel: replaceLocale('적용일'),
                                            afterLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            name: 'APPLY_DATE',
                                            allowBlank: false,
                                        },
                                    ]
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                            },
                            items: [

                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: replaceLocale('제조사'),
                                            name: 'MANUFACTORY',
                                            flex: 1,
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 2,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                        margin: '0 10 0 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'numberfield',
                                            fieldLabel: replaceLocale('원화단가'),
                                            afterLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                            ],
                                            name: 'OUTORDER_UPRICE',
                                            decimalPrecision: 2,
                                            minValue: 0.01,
                                            allowBlank: false
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            xtype: 'grid',
            itemId: 'gridOutSourcingList',
            title: replaceLocale('외주단가 변경 이력'),
            bind: {
                store: '{gridStoreOutSourcingList}'
            },
            flex: 1,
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
                    xtype: 'datecolumn',
                    text: replaceLocale('이력일'),
                    dataIndex: 'REVISION_DATE',
                },
                {
                    dataIndex: 'PLANT_CODE',
                    text: replaceLocale('관리사업장'),
                    align: 'center',
                    renderer: 'onRenderer_PLANT_CODE'
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'OUTORDER_UPRICE',
                    text: replaceLocale('원화단가')
                },
                {
                    dataIndex: 'BIGO',
                    width: 300,
                    text: replaceLocale('사유')
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('적용일'),
                    dataIndex: 'APPLY_DATE',
                },
                {
                    dataIndex: 'BASE_NAME',
                    align: 'center',
                    text: replaceLocale('처리자')
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('처리일시'),
                    dataIndex: 'OPTIME',
                    width: 120,
                    format: 'Y/m/d H:i'
                }
            ]
        }
    ]
});