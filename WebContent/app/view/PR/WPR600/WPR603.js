/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 재고현황
 * 파  일  명 : WPR601
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.27
 * 테  이  블 : TMA810	
 * 참조 테이블: TCO101
 * 
 * 설      명 : 파렛트 재고현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR600.WPR603', {
    extend: 'Ext.Panel',
    xtype: 'WPR603',

    controller: 'WPR603',
    viewModel: {
        type: 'WPR603'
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
                                    xtype: 'combo',
                                    itemId: 'tf_PLANT_CODE',
                                    fieldLabel: replaceLocale('사업장'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_SearchPlantCode}'
                                    },
                                    listeners: {
                                        render: function(cbo) {
                                            cbo.setValue('999');
                                        }
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('기준일'),
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'datefield',
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH),
                                    itemId: 'df_Search01_FromDate',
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
							xtype: 'textfield',
                            name: 'CUSTOMER_NAME',
                            itemId: 'tf_CUSTOMER_NAME',
                            fieldLabel: replaceLocale('출고처'),
                            inputType: 'search',
                            enableKeyEvents: true,
                            triggers: {
                                search: {
                                    cls: 'x-form-search-trigger',
                                    handler: 'onSearchCustomer'
                                }
                            },
                            listeners: {
                                keyup: 'onKeyUpCustomer',
                                change: function(field, value) {
                                    if (field.getValue().length == 0) {
                                        field.setCodeValue('');
                                    }
                                }
                            }
                        }
					]
				}
            ]
        }
    ],

    items: [
        {
            xtype: 'tabpanel',
            itemId: 'tab',
            flex:1,
            items:[
                {
                    xtype: 'gridpanel',
                    title: replaceLocale('파렛트 유형별'),
                    flex: 1,
                    itemId: 'gridWPR603_01',
                    stateId: 'WPR603_gridWPR603_01_v3',
                    bind: {
                        store: '{storeWPR603_01}'
                    },
                    features: [
                        {
                            ftype: 'grouping',
                            collapsible: true,
                            startCollapsed: false,
                            showSummaryRow: true,
                            groupHeaderTpl: '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
                            expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
                            collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘')
                        },
                        {
                            ftype: 'summary',
                            dock: 'bottom',
                        }
                    ],
                    columns: [
                        {
                            text: 'No',
                            align: 'center',
                            width: 50,
                            renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                var num = 0;
                                store.each(function (r) {
                                    if (r.get('GROUP_NAME') == record.get('GROUP_NAME')) {
                                        num++;
                                    }
                                    return record != r;
                                });
                                return num;
                            },
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                return '합계';
                            }
                        },
                        {
                            text: replaceLocale('사업장'),
                            dataIndex: 'PLANT_CODE',
                            width: 120,
                            align: 'center',
                            renderer: 'onRenderer_PLANT_CODE',
                            
                        },
                        {
                            text: replaceLocale('파렛트 유형'),
                            dataIndex: 'PALLET_TYPE',
                            width: 150,
                            align: 'center',
                            renderer: 'onRenderer_PALLET_TYPE'
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('사내'),       // 정남,장수를 통합하여 사내로봄 (재고현황에 국한함)
                            dataIndex: 'PLANT_CODE_COUNT',     //  사업장 통합
                            width: 180,
                            summaryType: 'sum',
                            width : 140,    
                            sortable : false,
                            format:'0,000',
                            align: 'right'
                        },
                        {
                            xtype: 'numbercolumn',
                            text:  replaceLocale('사외'),      // IO_FLAG ='2'인 경우
                            dataIndex: 'CNT', 
                            width: 180,
                            summaryType: 'sum',
                            width : 140,    
                            sortable : false,
                            format:'0,000',
                            align: 'right',
                            renderer: function (value, meta, record) {
                                meta.tdCls = 'fontImpotantCls';
                                return value;
                            }
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('합계'),        // (사내 + 출고) COUNT
                            dataIndex: 'PLANT_CODE_SUM', 
                            width: 180,
                            summaryType: 'sum',
                            width : 140,    
                            sortable : false,
                            format:'0,000',
                            align: 'right',
                        }
                    ]
                },
                {
                    xtype: 'gridpanel',
                    title: replaceLocale('출고처별'),
                    flex: 1,
                    itemId: 'gridWPR603_02',
                    stateId: 'WPR603_gridWPR603_02',
                    bind: {
                        store: '{storeWPR603_02}'
                    },
                    features: [{
                        ftype: 'summary',
                        dock: 'bottom',
                    }],
                    columns: [
                        {
                            xtype: 'rownumberer',
                        },
                        {
                            text: replaceLocale('사업장'), 
                            dataIndex: 'PLANT_NAME', 
                            width: 120,
                            align: 'center',
                            
                        },
                        {
                            text: replaceLocale('출고처'),
                            dataIndex: 'IO_CUSTOMER',
                            width: 140,
                            align: 'center'
                        },
                        {
                            text: replaceLocale('파렛트 유형'),
                            dataIndex: 'PALLET_TYPE',
                            width: 150,
                            align: 'center',
                            renderer: 'onRenderer_PALLET_TYPE',
                            summaryRenderer: function (value, summaryData, dataIndex, meta) {
                                return '합계';
                            }
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('재고량'+'<br>합계'),
                            dataIndex: 'IO_COUNT_SUM',
                            summaryType: 'sum',
                            width : 140,    
                            sortable : false,
                            format:'0,000',
                            align: 'right',
                            renderer: function (value, meta, record) {
                                meta.tdCls = 'fontImpotantCls';
                                return value;
                            },
                        },
                        {
                            text:  replaceLocale('출고기간 별 수량'),
                            columns: [
                                {
                                    xtype: 'numbercolumn',
                                    text: replaceLocale('1개월미만'),
                                    dataIndex: 'IO_CNT0',
                                    summaryType: 'sum',
                                    width : 140,    
                                    sortable : false,
                                    format:'0,000',
                                    align: 'right',
                                    renderer: function (value, meta, record) {
                                        meta.tdCls = 'fontImpotantCls';
                                        return value;
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: replaceLocale('1개월이상'),
                                    dataIndex: 'IO_CNT1',
                                    summaryType: 'sum',
                                    width : 140,    
                                    sortable : false,
                                    format:'0,000',
                                    align: 'right',
                                    renderer: function (value, meta, record) {
                                        meta.tdCls = 'fontImpotantCls';
                                        return value;
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: replaceLocale('2개월이상'),
                                    dataIndex: 'IO_CNT2',
                                    summaryType: 'sum',
                                    width : 140,    
                                    sortable : false,
                                    format:'0,000',
                                    align: 'right',
                                    renderer: function (value, meta, record) {
                                        meta.tdCls = 'fontImpotantCls';
                                        return value;
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: replaceLocale('3개월이상'),
                                    dataIndex: 'IO_CNT3',
                                    summaryType: 'sum',
                                    width : 140,    
                                    sortable : false,
                                    format:'0,000',
                                    align: 'right',
                                    renderer: function (value, meta, record) {
                                        meta.tdCls = 'fontImpotantCls';
                                        return value;
                                    }
                                },
                            ]
                        }
                    ],                                                            
                },
            ]
        }
    ]
});