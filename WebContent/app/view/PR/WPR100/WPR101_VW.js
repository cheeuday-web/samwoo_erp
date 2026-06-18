/***************************************************************************
 * 프로그램명 :   > 공정 등록
 * 파  일  명 : WPR101_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.01
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 공정 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR101_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR101_VW',

    // controller: 'WPR101_CT',
    // viewModel: {
    //     type: 'WPR101_ST'
    // },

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
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    padding: '5 5',
                    items: [
                        {
                            xtype: 'combobox',
                            fieldLabel: replaceLocale('사용구분'),
                            dock: 'left',
                            itemId: 'cbo_UseFlag',
                            margin: '0 25px 0 0',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 60,
                            queryMode: 'local',
                            displayField: 'CODE_NAME_FULL',
                            valueField: 'CODE_ID2',
                            // bind: {
                            //     store: '{storeCombo_01}'
                            // },
                            value: '0',
                            editable: false,
                            enableKeyEvents: true
                        },
                    ]
                }

            ]
        }
    ],
    items: [
        {
            xtype: 'gridpanel',
            title: replaceLocale('공정등록'),
            // bind: {
            //     store: '{store_01}'
            // },
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none'
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1
                },
                {
                    ptype: 'gridexporter'
                }
            ],
            tools: [
                {
                    xtype: 'addButton',
                    text: replaceLocale('행추가'),
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'deleteButton',
                    text: replaceLocale('행삭제'),
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'filefield',
                    buttonText: replaceLocale('이미지'),
                    buttonOnly: true,
                    hidden: true
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: replaceLocale('No')
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    align: 'center',
                    headerCheckbox: true,
                    sortable: false,
                    menuDisabled: true,
                    width: 50,
                    dataIndex: 'DELETE',
                    // listeners: {
                    //     beforecheckchange: 'onbeforecheckchange',
                    //     headercheckchange: 'onHeaderCheckChange'
                    // }
                },
                {
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                        + replaceLocale('아이콘'),
                    width: 80,
                    align: 'center',
                    menuDisabled: true,
                    sortable: false,
                    dataIndex: 'WORK_CODE',
                    renderer: 'onrendererPictuerColumn'
                },
                {
                    xtype: 'gridcolumn',
                    width: 200,
                    align: 'center',
                    dataIndex: 'WORK_NAME',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공정명',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                        allowBlank: false
                    }
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('공정설명'),
                    width: 250,
                    align: 'center',
                    dataIndex: 'WORK_NAME_ABBR',
                    editor: {
                        xtype: 'textfield',
                        maxLength: 255,
                        selectOnFocus: true
                    }
                },
                {
                    text: replaceLocale('공정그룹'),
                    dataIndex: 'WORKCENTER_CODE',
                    align: 'center',
                    width: 80,
                    sortable: false,
                    menuDisabled: true,
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'WORKCENTER_NAME',
                        valueField: 'WORKCENTER_CODE',
                        //						editable: false,
                        //						allowBlank: false,
                        // bind: {
                        //     store: '{cboStore_WorkCenter}'
                        // }
                    },
                    //renderer: 'onRenderer_WorkCenter'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('생산외주'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'OUTORDER_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('구매외주'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'PUR_OUTORDER_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('공정검사'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'INSPECT_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('포장공정'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'PACKING_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('공정재고관리'),
                    width: 100,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'STOCK_USE_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('이전공정재고출고'),
                    width: 120,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'PRE_WORK_STOCK_OUT',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('최종공정'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'LAST_WORK_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('계획설비공정'),
                    width: 100,
                    salign: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'PLAN_EQUIP_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('실적설비필수'),
                    width: 100,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'RESULT_EQUIP_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('미사용'),
                    width: 70,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'DELETE_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                }
            ]
        }
    ]
});