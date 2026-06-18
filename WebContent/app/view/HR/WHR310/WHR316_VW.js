var me = this;
var today = new Date();
var mm = (today.getMonth() + 1).toString(); //January is 0!
var yyyy = today.getFullYear().toString();
mm = mm[1] ? mm : "0" + mm[0];

Ext.define('iPlusERP.view.HR.WHR310.WHR316_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR315_VW_temp',
    requires: ['iPlusERP.view.HR.WHR310.WHR316Controller', 'iPlusERP.store.HR.WHR310.WHR316_ST'],
    controller: 'WHR316_CT',

    viewModel: {
        type: 'WHR316_ST',
    },
    layout: 'fit',

    dockedItems: [
        {
            xtype: 'commonToolbar2',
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
                                    reference: 'combo',
                                    itemId: 'combo_01',
                                    fieldLabel: replaceLocale('회사명'),
                                    editable: false,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{storeCombo_Plant}'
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
                                    itemId: 'WHR316_VW_Previous',
                                    width: 30,
                                    margin: '0 5 0 0',
                                    iconCls: 'x-fa fa-angle-left'
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'WHR316_VW_yymm',
                                    width: 99,
                                    value: yyyy + '-' + mm,
                                    fieldStyle: 'text-align:center;',
                                    margin: '0 5 0 0'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'WHR316_VW_Next',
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
                                    id: 'WHR316_VW_RegGbn',
                                    itemId: 'WHR316_VW_RegGbn',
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
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            flex: 1,
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                    title: '휴무일등록',
                    region: 'center',
                    padding: '0 10px 10px 10px',
                    height: 250,
                    bind: {
                        store: '{store_01}',
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: false,
                        enableTextSelection: true,
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
                            sortable: false,
                            width: 120,
                            dataIndex: 'HD_NAME',
                            text: replaceLocale('휴무일구분'),
                        },
                        {
                            style: 'text-align:center;',
                            menuDisabled: true,
                            sortable: false,
                            width: 120,
                            dataIndex: 'CHUL_GBN1',
                            text: replaceLocale('출근시근무형태'),
                            editor: {
                                xtype: 'combo',
                                queryMode: 'local',
                                displayField: 'CODE_NAME_FULL',
                                valueField: 'CODE_ID2',
                                allowBlank: false,
                                editable: false,
                                bind: {
                                    store: '{cboStore_CHUL_GBN1}',
                                },
                            },
                            renderer: 'onRenderer_storeCombo_01',
                        },
                        {
                            style: 'text-align:center;',
                            menuDisabled: true,
                            sortable: false,
                            width: 120,
                            dataIndex: 'CHUL_GBN2',
                            text: replaceLocale('기본근무형태'),
                            editor: {
                                xtype: 'combo',
                                queryMode: 'local',
                                displayField: 'CODE_NAME_FULL',
                                valueField: 'CODE_ID2',
                                allowBlank: false,
                                editable: false,
                                bind: {
                                    store: '{cboStore_CHUL_GBN2}',
                                },
                            },
                            renderer: 'onRenderer_storeCombo_02',
                        },
                    ],
                },
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_02',
                    region: 'center',
                    padding: '0 10px 10px 10px',
                    flex: 1,
                    bind: {
                        store: '{store_02}',
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: false,
                        enableTextSelection: true,
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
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
                            dataIndex: 'HD_DATE_MMDD',
                            text: replaceLocale('일자'),
                            renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                var newvalue;
                                var HdCode;

                                HdCode = record.getData().HD_GBN_CODE;

                                if (HdCode == '001') {
                                    newvalue = "<span style='color:black;' >" + value + '</span>';
                                } else if (HdCode == '002' || HdCode == '003' || HdCode == '004') {
                                    newvalue = "<span style='color:blue;' >" + value + '</span>';
                                } else {
                                    newvalue = "<span style='color:red;' >" + value + '</span>';
                                }
                                return newvalue;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            width: 70,
                            dataIndex: 'WEEKDAY_NAME',
                            text: replaceLocale('요일'),
                            renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                var newvalue;
                                var HdCode;

                                HdCode = record.getData().HD_GBN_CODE;

                                if (HdCode == '001') {
                                    newvalue = "<span style='color:black;' >" + value + '</span>';
                                } else if (HdCode == '002' || HdCode == '003' || HdCode == '004') {
                                    newvalue = "<span style='color:blue;' >" + value + '</span>';
                                } else {
                                    newvalue = "<span style='color:red;' >" + value + '</span>';
                                }
                                return newvalue;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
                            sortable: false,
                            width: 120,
                            dataIndex: 'HD_GBN_CODE',
                            text: replaceLocale('휴무일구분'),
                            editor: {
                                xtype: 'combo',
                                queryMode: 'local',
                                displayField: 'CODE_NAME_FULL',
                                valueField: 'CODE_ID2',
                                allowBlank: false,
                                editable: false,
                                bind: {
                                    store: '{cboStore_HD_GBN}',
                                },
                            },
                            renderer: 'onRenderer_storeCombo_03',
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
                            sortable: false,
                            width: 500,
                            dataIndex: 'BIGO',
                            text: replaceLocale('비고'),
                            editor: {
                                xtype: 'textfield',
                            },
                        },
                    ],
                },
            ],
        }
    ],
});
