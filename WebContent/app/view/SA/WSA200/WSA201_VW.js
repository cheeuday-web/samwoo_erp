// 판매계획등록
Ext.define('iPlusERP.view.SA.WSA200.WS2101_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA201_VW',

    // controller: 'WSA201_CT',
    viewModel: 'WSA201_ST',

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
            flex: 1,
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                margin: '0 5 0 0',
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
                            items: [
                                {
                                    xtype: 'combobox',
                                    fieldLabel: '사업장',
                                    itemId: 'cbo_Plant',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Plant}'
                                    },
                                    allowBlank: false,
                                    readOnlyCls: 'fieldReadOnlyCls'
                                },
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('조회년도'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowLeft',
                                    iconCls: 'x-fa fa-angle-left fa-2x'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_PlanYm',
                                    fieldStyle: 'text-align:center;',
                                    format: 'Y-m',
                                    width: 113,
                                    value: new Date(),
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowRight',
                                    iconCls: 'x-fa fa-angle-right fa-2x'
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
                            fieldLabel: replaceLocale('조회년도'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_SalesManDept',
                                    fieldLabel: '영업부서',
                                    inputType: 'search',
                                    enableKeyEvents: true,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            handler: 'onOpenWindow'
                                        }
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('조회년도'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_SalesMan',
                                    fieldLabel: '영업담당자',
                                    inputType: 'search',
                                    enableKeyEvents: true,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            hideOnReadOnly: false,
                                            handler: 'onOpenWindow'
                                        }
                                    }
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],

    items: [
        {
            xtype: 'tabpanel',
            flex: 1,
            activeTab: 1,
            items: [
                {
                    itemId: 'tabpanel_01',
                    title: '사업계획등록',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            title: '사업계획등록',
                            itemId: 'grid_Product2',
                            flex: 1,
                            ui: 'light',
                            bind: {
                                store: '{gridStore_Product2}'
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1
                                }
                            ],
                            features: [{
                                ftype: 'summary',
                                dock: 'bottom'
                            }],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_AddProduct2',
                                    text: '사업계획 추가',
                                    ui: 'btnCls_other2'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_preMonth_Product2',
                                    text: '전월사업계획 불러오기',
                                    ui: 'btnCls_other2'
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    }
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: '추가',
                                    width: 40,
                                    align: 'center',
                                    items: [
                                        {
                                            handler: 'onCopy_Product',
                                            getClass: function (v, meta, rec) {
                                                return 'x-far fa-plus-square';
                                            }
                                        }
                                    ]
                                },
                                {
                                    text: "사업장",
                                    itemId: 'cbo_Plant1',
                                    menuDisabled: true,
                                    cls: 'columnCls01',
                                    sortable: true,
                                    dataIndex: 'PLANT_CODE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{cboStore_Plant}'
                                        }
                                    },
                                    renderer: 'onRenderer_storePlant',
                                    exportRenderer: true,
                                    exportStyle: {
                                        width: 140
                                    },
                                    align: 'center',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'SalesManDept',
                                    itemId: 'grid_SalesManDept',
                                    text: '영업부서',
                                    cls: 'columnCls01',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        itemId: 'grid_SalesManDept',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow'
                                            }
                                        }
                                    }
                                },

                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_CODE',
                                    text: '<font color="#FF006C">*</font> 거래처<br>코드',
                                    cls: 'columnCls01',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow_Grid'
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    text: '거래처명',
                                    sortable: false,
                                    width: gColdWidth_CustomerName
                                },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_CODE',
                                //     text: '<font color="#FF006C">*</font> 품목코드',
                                //     cls: 'columnCls01',
                                //     align: 'center',
                                //     width: gColdWidth_MaterialCode + 5,
                                //     editor: {
                                //     	xtype: 'textfield',
                                // 		editable: false,
                                //         enableKeyEvents: true,
                                //     	triggers: {
                                //     		search: {
                                //     			cls: 'x-form-search-trigger',
                                //     			handler: 'onOpenWindow_Grid'
                                //     		}
                                //     	}
                                //     }
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_NAME',
                                //     text: '품목명',
                                //     width: gColdWidth_MaterialName
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_SPEC',
                                //     text: '규격',
                                //     width: gColdWidth_MaterialSpec
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'PART_NO',
                                //     text: 'Part No',
                                //     width: gColdWidth_PartNo
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MANUFACTORY',
                                //     text: '제조사',
                                //     width: gColdWidth_Manufactory
                                // },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ITEM_KIND_NAME1',
                                    align: 'left',
                                    text: '<font color="#FF006C">*</font> 대분류',
                                    cls: 'columnCls01',
                                    width: 80,
                                    exportRenderer: true,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow_Grid'
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ITEM_KIND_NAME2',
                                    align: 'left',
                                    text: '중분류',
                                    width: 80,
                                    sortable: false,
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE1',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(대)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun1}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun1',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE2',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(중)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun2}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun2',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE3',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(소)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun3}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun3',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GBN',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '회계구분',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGbn}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGbn',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CURRENCY_CODE',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '<font color="#FF006C">*</font> 통화',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CURRENCY_NAME',
                                        valueField: 'CURRENCY_CODE',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{storeCombo_Currency}'
                                        }
                                    },
                                    renderer: 'onRenderer_CURRENCY',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'SALE_QTY',
                                    text: '<font color="#FF006C">*</font> 수량',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'UPRICE',
                                    text: '단가',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'CURRENCY_RATE',
                                    text: '환율',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    },
                                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                        if (value == 0) return '';
                                        return Ext.util.Format.number(value, '0,000.0');
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'AMT',
                                    text: '금액(외화)',
                                    format: '0,000.0',
                                    sortable: false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                        if (value == 0) return '';
                                        return Ext.util.Format.number(value, '0,000.0');
                                    }
                                },
                                // {
                                //     xtype: 'numbercolumn',
                                //     dataIndex: 'AMT2',
                                //     text: '금액(원화)',
                                //     format: '0,000.0',
                                //     sortable: false
                                // },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTAL_AMT',
                                    text: '총금액(원화)',
                                    width: 120,
                                    sortable: false,
                                    format: '0,000.0',
                                    summaryType: 'sum',
                                    // summaryRenderer: 'onRenderer_PlanY_Sum'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ORGIN_AMT',
                                    text: '순매출',
                                    width: 120,
                                    sortable: false,
                                    format: '0,000.0',
                                    summaryType: 'sum',
                                    // summaryRenderer: 'onRenderer_PlanY_Sum'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'MAT_COST',
                                    text: '재료비(%)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    format: '0,000.0',
                                    editor: {
                                        xtype: 'numberfield',
                                        maxValue: 100
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CNFRM_DEGREE_CODE',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '확도',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_CNFRM_DEGREE}'
                                        }
                                    },
                                    renderer: 'onRenderer_CNFRM_DEGREE',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'BIGO',
                                    text: '비고',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        selectOnFocus: true
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'OPMAN_NAME',
                                    sortable: false,
                                    text: '최종등록자'
                                },
                                {
                                    xtype: 'datecolumn',
                                    align: 'center',
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i',
                                    width: 120,
                                    sortable: false,
                                    text: '최종등록일시'
                                },
                                {
                                    xtype: 'checkcolumn',
                                    width: 40,
                                    align: 'center',
                                    dataIndex: 'DELETE',
                                    headerCheckbox: true,
                                    sortable: false,
                                    text: '삭제'
                                }
                            ]
                        },
                        {
                            flex: 1,
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'form',
                                    itemId: 'form_PlanY2',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    margin: '0 5',
                                    items: [
                                        {
                                            xtype: 'fieldset',
                                            title: '상세검색',
                                            flex: 1,
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 5 5 0'
                                            },
                                            collapsible: true,
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    layout: 'hbox',
                                                    fieldLabel: '사업계획년',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 90,
                                                    width: 205,
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_ArrowLeft_Year2',
                                                            iconCls: 'x-fa fa-angle-left'
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            itemId: 'df_PlanY2',
                                                            name: 'PLAN_YEAR',
                                                            fieldStyle: 'text-align:center;',
                                                            format: 'Y',
                                                            width: 60,
                                                            value: new Date(),
                                                            editable: false,
                                                            readOnly: true
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_ArrowRight_Year2',
                                                            iconCls: 'x-fa fa-angle-right'
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '사업장',
                                                    labelWidth: 60,
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    itemId: 'cbo_PlantYear2',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME_FULL',
                                                    valueField: 'CODE_ID2',
                                                    bind: {
                                                        store: '{cboStore_Plant}'
                                                    },
                                                    allowBlank: false,
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    hidden: true
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    itemId: 'tf_SalesManYear2',
                                                    fieldLabel: '영업담당자',
                                                    labelWidth: 90,
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    allowBlank: false,
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls'
                                                },
                                                {
                                                    xtype: 'tbspacer',
                                                    flex: 1
                                                },
                                                {
                                                    xtype: 'displayfield',
                                                    value: '<span style="color:#FF696A;"><i class="fa fa-info-circle" aria-hidden="true"></i> [금액 단위 : 원, 부가세 제외]</span>',
                                                    margin: '0 0 -8 20'
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'grid_PlanY2',
                                    excelTitle: '사업계획',
                                    flex: 1,
                                    bind: {
                                        store: '{gridStore_PlanY2}'
                                    },
                                    viewConfig: {
                                        emptyText: '<center>데이터가 없습니다.</center>',
                                        stripeRows: true,
                                        enableTextSelection: true
                                    },
                                    features: [{
                                        ftype: 'summary',
                                        dock: 'bottom'
                                    }],
                                    plugins: [{
                                        ptype: 'gridexporter'
                                    }],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return '합계';
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CODE_NAME_FULL',
                                            text: '사업장',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'SalesManDept',
                                            text: '영업부서',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CUSTOMER_CODE',
                                            text: '거래처<br>코드',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CUSTOMER_NAME',
                                            text: '거래처명',
                                            width: gColdWidth_CustomerName
                                        },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_CODE',
                                        //     text: '품목코드',
                                        //     align: 'center',
                                        //     width: gColdWidth_MaterialCode + 5,
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_NAME',
                                        //     text: '품목명',
                                        //     width: gColdWidth_MaterialName
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_SPEC',
                                        //     text: '규격',
                                        //     width: gColdWidth_MaterialSpec
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'PART_NO',
                                        //     text: 'Part No',
                                        //     width: gColdWidth_PartNo
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MANUFACTORY',
                                        //     text: '제조사',
                                        //     width: gColdWidth_Manufactory
                                        // },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ITEM_KIND_NAME1',
                                            align: 'left',
                                            text: '대분류',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ITEM_KIND_NAME2',
                                            align: 'left',
                                            text: '중분류',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE1',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(대)',
                                            renderer: 'onRenderer_OrderGubun1',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE2',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(중)',
                                            renderer: 'onRenderer_OrderGubun2',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE3',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(소)',
                                            renderer: 'onRenderer_OrderGubun3',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'SUM_AMT',
                                            text: '합계',
                                            width: 120,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT1',
                                            text: '1월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT2',
                                            text: '2월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT3',
                                            text: '3월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT4',
                                            text: '4월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT5',
                                            text: '5월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT6',
                                            text: '6월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT7',
                                            text: '7월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT8',
                                            text: '8월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT9',
                                            text: '9월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT10',
                                            text: '10월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT11',
                                            text: '11월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT12',
                                            text: '12월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        }
                                    ]
                                }
                            ]
                        },
                    ]
                },
                {
                    itemId: 'tabpanel_02',
                    title: '실행계획등록',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            title: '실행계획등록',
                            itemId: 'grid_Product',
                            flex: 1,
                            ui: 'light',
                            bind: {
                                store: '{gridStore_Product}'
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1
                                }
                            ],
                            features: [{
                                ftype: 'summary',
                                dock: 'bottom'
                            }],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_AddProduct',
                                    text: '실행계획 추가',
                                    ui: 'btnCls_other2'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_preMonth_Product',
                                    text: '전월실행계획 불러오기',
                                    ui: 'btnCls_other2'
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    }
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: '추가',
                                    width: 40,
                                    align: 'center',
                                    items: [
                                        {
                                            handler: 'onCopy_Product',
                                            getClass: function (v, meta, rec) {
                                                return 'x-far fa-plus-square';
                                            }
                                        }
                                    ]
                                },
                                {
                                    text: "사업장",
                                    cls: 'columnCls01',
                                    itemId: 'cbo_Plant1',
                                    menuDisabled: true,
                                    sortable: true,
                                    dataIndex: 'PLANT_CODE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{cboStore_Plant}'
                                        }
                                    },
                                    renderer: 'onRenderer_storePlant',
                                    exportRenderer: true,
                                    exportStyle: {
                                        width: 140
                                    },
                                    align: 'center',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'SalesManDept',
                                    itemId: 'grid_SalesManDept2',
                                    text: '영업부서',
                                    cls: 'columnCls01',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        itemId: 'grid_SalesManDept2',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow'
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_CODE',
                                    text: '<font color="#FF006C">*</font> 거래처<br>코드',
                                    cls: 'columnCls01',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow_Grid'
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    text: '거래처명',
                                    sortable: false,
                                    width: gColdWidth_CustomerName
                                },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_CODE',
                                //     text: '<font color="#FF006C">*</font> 품목코드',
                                //     cls: 'columnCls01',
                                //     align: 'center',
                                //     width: gColdWidth_MaterialCode + 5,
                                //     editor: {
                                //     	xtype: 'textfield',
                                // 		editable: false,
                                //         enableKeyEvents: true,
                                //     	triggers: {
                                //     		search: {
                                //     			cls: 'x-form-search-trigger',
                                //     			handler: 'onOpenWindow_Grid'
                                //     		}
                                //     	}
                                //     }
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_NAME',
                                //     text: '품목명',
                                //     width: gColdWidth_MaterialName
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MATERIAL_SPEC',
                                //     text: '규격',
                                //     width: gColdWidth_MaterialSpec
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'PART_NO',
                                //     text: 'Part No',
                                //     width: gColdWidth_PartNo
                                // },
                                // {
                                //     xtype: 'gridcolumn',
                                //     dataIndex: 'MANUFACTORY',
                                //     text: '제조사',
                                //     width: gColdWidth_Manufactory
                                // },

                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ITEM_KIND_NAME1',
                                    align: 'left',
                                    text: '<font color="#FF006C">*</font> 대분류',
                                    cls: 'columnCls01',
                                    width: 80,
                                    exportRenderer: true,
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        editable: false,
                                        enableKeyEvents: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow_Grid'
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ITEM_KIND_NAME2',
                                    align: 'left',
                                    text: '중분류',
                                    width: 80,
                                    sortable: false,
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE1',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(대)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun1}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun1',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE2',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(중)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun2}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun2',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GUBUN_CODE3',
                                    align: 'left',
                                    width: 60,
                                    text: '수주구분<br>(소)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGubun3}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGubun3',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_GBN',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '회계구분',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_OrderGbn}'
                                        }
                                    },
                                    renderer: 'onRenderer_OrderGbn',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CURRENCY_CODE',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '<font color="#FF006C">*</font> 통화',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CURRENCY_NAME',
                                        valueField: 'CURRENCY_CODE',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{storeCombo_Currency}'
                                        }
                                    },
                                    renderer: 'onRenderer_CURRENCY',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'SALE_QTY',
                                    text: '<font color="#FF006C">*</font> 수량',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'UPRICE',
                                    text: '단가',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'CURRENCY_RATE',
                                    text: '환율',
                                    cls: 'columnCls01',
                                    format: '0,000.0',
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield'
                                    },
                                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                        if (value == 0) return '';
                                        return Ext.util.Format.number(value, '0,000.0');
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'AMT',
                                    text: '금액(외화)',
                                    format: '0,000.0',
                                    sortable: false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                        if (value == 0) return '';
                                        return Ext.util.Format.number(value, '0,000.0');
                                    }
                                },
                                // {
                                //     xtype: 'numbercolumn',
                                //     dataIndex: 'AMT2',
                                //     text: '금액(원화)',
                                //     format: '0,000.0',
                                //     sortable: false
                                // },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTAL_AMT',
                                    text: '총금액(원화)',
                                    width: 120,
                                    sortable: false,
                                    format: '0,000.0',
                                    summaryType: 'sum',
                                    // summaryRenderer: 'onRenderer_PlanY_Sum'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ORGIN_AMT',
                                    text: '순매출',
                                    width: 120,
                                    sortable: false,
                                    format: '0,000.0',
                                    summaryType: 'sum',
                                    // summaryRenderer: 'onRenderer_PlanY_Sum'
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'MAT_COST',
                                    text: '재료비(%)',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    format: '0,000.0',
                                    editor: {
                                        xtype: 'numberfield',
                                        maxValue: 100
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CNFRM_DEGREE_CODE',
                                    align: 'center',
                                    width: 60,
                                    sortable: false,
                                    text: '확도',
                                    cls: 'columnCls01',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME_FULL',
                                        valueField: 'CODE_ID2',
                                        editable: false,
                                        allowBlank: false,
                                        bind: {
                                            store: '{cboStore_CNFRM_DEGREE}'
                                        }
                                    },
                                    renderer: 'onRenderer_CNFRM_DEGREE',
                                    exportRenderer: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'BIGO',
                                    text: '비고',
                                    cls: 'columnCls01',
                                    sortable: false,
                                    editor: {
                                        xtype: 'textfield',
                                        selectOnFocus: true
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'OPMAN_NAME',
                                    sortable: false,
                                    text: '최종등록자'
                                },
                                {
                                    xtype: 'datecolumn',
                                    align: 'center',
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i',
                                    width: 120,
                                    sortable: false,
                                    text: '최종등록일시'
                                },
                                {
                                    xtype: 'checkcolumn',
                                    width: 40,
                                    align: 'center',
                                    dataIndex: 'DELETE',
                                    headerCheckbox: true,
                                    sortable: false,
                                    text: '삭제'
                                }
                            ]
                        },
                        {
                            flex: 1,
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'form',
                                    itemId: 'form_PlanY',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    margin: '0 5',
                                    items: [
                                        {
                                            xtype: 'fieldset',
                                            title: '상세검색',
                                            flex: 1,
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 5 5 0'
                                            },
                                            collapsible: true,
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    layout: 'hbox',
                                                    fieldLabel: '실행계획년',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 90,
                                                    width: 205,
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_ArrowLeft_Year',
                                                            iconCls: 'x-fa fa-angle-left'
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            itemId: 'df_PlanY',
                                                            name: 'PLAN_YEAR',
                                                            fieldStyle: 'text-align:center;',
                                                            format: 'Y',
                                                            width: 60,
                                                            value: new Date(),
                                                            editable: false,
                                                            readOnly: true
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_ArrowRight_Year',
                                                            iconCls: 'x-fa fa-angle-right'
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '사업장',
                                                    labelWidth: 60,
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    itemId: 'cbo_PlantYear',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME_FULL',
                                                    valueField: 'CODE_ID2',
                                                    bind: {
                                                        store: '{cboStore_Plant}'
                                                    },
                                                    allowBlank: false,
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    hidden: true
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    itemId: 'tf_SalesManYear',
                                                    fieldLabel: '영업담당자',
                                                    labelWidth: 90,
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    allowBlank: false,
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls'
                                                },
                                                {
                                                    xtype: 'tbspacer',
                                                    flex: 1
                                                },
                                                {
                                                    xtype: 'displayfield',
                                                    value: '<span style="color:#FF696A;"><i class="fa fa-info-circle" aria-hidden="true"></i> [금액 단위 : 원, 부가세 제외]</span>',
                                                    margin: '0 0 -8 20'
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'grid_PlanY',
                                    excelTitle: '실행계획',
                                    flex: 1,
                                    bind: {
                                        store: '{gridStore_PlanY}'
                                    },
                                    viewConfig: {
                                        emptyText: '<center>데이터가 없습니다.</center>',
                                        stripeRows: true,
                                        enableTextSelection: true
                                    },
                                    features: [{
                                        ftype: 'summary',
                                        dock: 'bottom'
                                    }],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return '합계';
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CODE_NAME_FULL',
                                            text: '사업장',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'SalesManDept',
                                            text: '영업부서',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CUSTOMER_CODE',
                                            text: '거래처<br>코드',
                                            align: 'center',
                                            width: 60
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CUSTOMER_NAME',
                                            text: '거래처명',
                                            width: gColdWidth_CustomerName
                                        },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_CODE',
                                        //     text: '품목코드',
                                        //     align: 'center',
                                        //     width: gColdWidth_MaterialCode + 5,
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_NAME',
                                        //     text: '품목명',
                                        //     width: gColdWidth_MaterialName
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MATERIAL_SPEC',
                                        //     text: '규격',
                                        //     width: gColdWidth_MaterialSpec
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'PART_NO',
                                        //     text: 'Part No',
                                        //     width: gColdWidth_PartNo
                                        // },
                                        // {
                                        //     xtype: 'gridcolumn',
                                        //     dataIndex: 'MANUFACTORY',
                                        //     text: '제조사',
                                        //     width: gColdWidth_Manufactory
                                        // },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ITEM_KIND_NAME1',
                                            align: 'left',
                                            text: '대분류',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ITEM_KIND_NAME2',
                                            align: 'left',
                                            text: '중분류',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE1',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(대)',
                                            renderer: 'onRenderer_OrderGubun1',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE2',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(중)',
                                            renderer: 'onRenderer_OrderGubun2',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'ORDER_GUBUN_CODE3',
                                            align: 'left',
                                            width: 60,
                                            text: '수주구분<br>(소)',
                                            renderer: 'onRenderer_OrderGubun3',
                                            exportRenderer: true
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'SUM_AMT',
                                            text: '합계',
                                            width: 120,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT1',
                                            text: '1월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT2',
                                            text: '2월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT3',
                                            text: '3월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT4',
                                            text: '4월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT5',
                                            text: '5월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT6',
                                            text: '6월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT7',
                                            text: '7월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT8',
                                            text: '8월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT9',
                                            text: '9월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT10',
                                            text: '10월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT11',
                                            text: '11월<br>총금액(원화)',
                                            width: 100,
                                            exportStyle: {
                                                width: 120
                                            },
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT12',
                                            text: '12월<br>총금액(원화)',
                                            width: 100,
                                            summaryType: 'sum',
                                            // summaryRenderer: 'onRenderer_PlanY_Sum'
                                        }
                                    ]
                                }
                            ]
                        },
                    ]
                }
            ]
        }
    ]
});