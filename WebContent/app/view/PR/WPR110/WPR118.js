/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 사업부별 보유인원등록
 * 파  일  명 : WSA533
 * 작  성  자 : WPR118
 * 작  성  일 : 2026.04.13
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 사업부별 보유인원등록 VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR118', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR118',

    controller: 'WPR118',
    viewModel: {
        type: 'WPR118',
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
                                    xtype: 'combobox',
                                    itemId: 'WPR118_VW_cboFactory',
                                    fieldLabel: replaceLocale('회사명'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Factory}'
                                    }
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
                            fieldLabel: replaceLocale('기준년월'),
                            labelWidth: 90,
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'WPR118_VW_Previous',
                                    width: 30,
                                    margin: '0 5 0 0',
                                    iconCls: 'x-fa fa-angle-left'
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'WPR118_VW_yymm',
                                    name: 'searchField',
                                    width: 99,
                                    value: yyyy + '-' + mm,
                                    fieldStyle: 'text-align:center;',
                                    margin: '0 5 0 0'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'WPR118_VW_Next',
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
                                    xtype: 'displayfield',
                                    id: 'WPR118_VW_tf_SAVE_YN',
                                    itemId: 'WPR118_VW_tf_SAVE_YN',
                                    fieldLabel: replaceLocale('저장여부 : '),
                                    checkChangeBuffer: 300,
                                    width: 300,
                                    value: '<font color="red"></font>'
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
            xtype: 'panel',
            flex: 1,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                    title: replaceLocale('사업부별 보유인원등록'),
                    margin: '0 5 10 5',
                    bind: {
                        store: '{store_01}'
                    },
                    flex: 1,
                    selModel: 'cellmodel',
                    columnLines: true,
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                        overItemCls: 'row-over-color-none',
                        plugins: {
                            gridviewdragdrop: {
                                containerScroll: true
                            }
                        }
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
                            itemId: 'WPR118_VW_btnApplyPrevMonth',
                            text: replaceLocale('전월 CAPA 일괄적용'),
                            ui: 'btnCls_other2'
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            width: 80,
                            dataIndex: 'PROD_DATE',
                            text: '일자'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            width: 80,
                            hidden: true,
                            dataIndex: 'HD_DATE',
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('요일'),
                            dataIndex: 'DAY_NM',
                            width: 80,
                            align: 'center',
                            renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                var newvalue;
                                var HdGbn;

                                HdGbn = record.getData().HD_GBN;

                                if (HdGbn == '001') {
                                    newvalue = "<span style='color:black;' >" + value + "</span>";
                                }
                                else if (HdGbn == '002' || HdGbn == '003' || HdGbn == '004') {
                                    newvalue = "<span style='color:blue;' >" + value + "</span>";
                                }
                                else {
                                    newvalue = "<span style='color:red;' >" + value + "</span>";
                                }
                                return newvalue;
                            }
                        },
                        {
                            text: replaceLocale('사업부(자사)'),
                            align: 'center',
                            defaults: {
                                align: 'center',
                                menuDisabled: true,
                                sortable: false
                            },
                            columns: [
                                {
                                    text: 'CNT',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OWN_CNT_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OWN_CNT_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                },
                                {
                                    text: 'CAB',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OWN_CAB_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OWN_CAB_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                },
                                {
                                    text: 'EVC',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OWN_EVC_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OWN_EVC_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            text: replaceLocale('사업부(외주)'),
                            align: 'center',
                            defaults: {
                                align: 'center',
                                menuDisabled: true,
                                sortable: false
                            },
                            columns: [
                                {
                                    text: 'CNT',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OUT_CNT_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OUT_CNT_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                },
                                {
                                    text: 'CAB',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OUT_CAB_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OUT_CAB_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                },
                                {
                                    text: 'EVC',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유인원'),
                                            dataIndex: 'OUT_EVC_WORKER_CNT',
                                            width: 90,
                                            format: '0,000'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('보유 CAPA') + '<br>(시간)',
                                            dataIndex: 'OUT_EVC_PROD_CAPA',
                                            width: 100,
                                            format: '0,000'
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
});