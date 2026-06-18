/***************************************************************************
 * 프로그램명 : 경영관리 > 회계관리 > 지출결의내역 집계
 * 파  일  명 : WAC414
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.09
 * 테  이  블 :
 * 참조 테이블:
 * 설      명 : 지출결의내역 집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.AC.WAC410.WAC414', {
    extend: 'Ext.panel.Panel',
    xtype: 'WAC414',

    controller: 'WAC414',
    viewModel: {
        type: 'WAC414',
    },

    layout: {
        type: 'hbox',
        align: 'stretch',
    },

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
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    itemId: 'search_year_from',
                                    layout: {
                                        type: 'hbox',
                                        align: 'stertch'
                                    },
                                    fieldLabel: '년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    width: 220,
                                    labelWidth: 60,
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left fa-2x'
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_year',
                                            fieldStyle: 'text-align:center;',
                                            width: 60,
                                            format: 'Y',
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowRight',
                                            iconCls: 'x-fa fa-angle-right fa-2x'
                                        }
                                    ]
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
            xtype: 'tabpanel',
            itemId: 'Tap_Main',
            flex: 1,
            scrollable: true,
            deferredRender: false,
            activeTab: 0,
            items: [
                {
                    xtype: 'panel',
                    title: '사업장/계정과목',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_01',
                            flex: 1,
                            deferredRender: false,
                            bind: {
                                store: '{store_01}'
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {ptype: 'gridexporter'}
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    },
                                },
                                {
                                    dataIndex: 'PLANT_NAME',
                                    text: '사업장',
                                    width: 75,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    dataIndex: 'ACT_DESC',
                                    text: '계정과목',
                                    width: 150,
                                    locked: true,
                                    exportStyle: {
                                        width: 400,
                                    },
                                },
                                {
                                    text: '합계',
                                    align: 'center',
                                    locked: true,
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT2',
                                            text: '법인카드액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '5월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '6월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '7월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT1',
                                            text: '지출요구액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '8월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '9월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '10월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '11월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '12월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4Q',
                                    columns: [
                                        {
                                            dataIndex: 'BUNGI4AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI4AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '계정과목/세부항목',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_02',
                            flex: 1,
                            deferredRender: false,
                            bind: {
                                store: '{store_02}'
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            // columnLines: true,
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {ptype: 'gridexporter'}
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    },
                                },
                                {
                                    dataIndex: 'ACT_DESC',
                                    text: '계정과목',
                                    width: 150,
                                    locked: true,
                                    exportStyle: {
                                        width: 400,
                                    },
                                },
                                {
                                    dataIndex: 'COL_NAME',
                                    text: '세부항목',
                                    width: 150,
                                    locked: true,
                                    exportStyle: {
                                        width: 400,
                                    },
                                },
                                {
                                    text: '합계',
                                    align: 'center',
                                    locked: true,
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT2',
                                            text: '법인카드액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '5월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '6월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '7월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT1',
                                            text: '지출요구액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '8월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '9월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '10월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '11월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '12월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4Q',
                                    columns: [
                                        {
                                            dataIndex: 'BUNGI4AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI4AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '계정과목',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_03',
                            flex: 1,
                            deferredRender: false,
                            bind: {
                                store: '{store_03}'
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {ptype: 'gridexporter'}
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    },
                                },
                                {
                                    dataIndex: 'ACT_DESC',
                                    text: '계정과목',
                                    width: 150,
                                    locked: true,
                                    exportStyle: {
                                        width: 400,
                                    },
                                },
                                {
                                    text: '합계',
                                    align: 'center',
                                    locked: true,
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT2',
                                            text: '법인카드액',
                                            align: 'end',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '5월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '6월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '7월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT1',
                                            text: '지출요구액',
                                            align: 'end',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '8월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '9월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '10월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '11월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '12월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4Q',
                                    columns: [
                                        {
                                            dataIndex: 'BUNGI4AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI4AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '사업장/부서',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_04',
                            flex: 1,
                            deferredRender: false,
                            bind: {
                                store: '{store_04}'
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {ptype: 'gridexporter'}
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    },
                                },
                                {
                                    dataIndex: 'PLANT_NAME',
                                    text: '사업장',
                                    width: 75,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    dataIndex: 'DEPT_CODE',
                                    text: '부서<br>코드',
                                    width: 75,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    dataIndex: 'DEPT_NAME',
                                    text: '부서',
                                    width: 100,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    dataIndex: 'ACT_DESC',
                                    text: '계정과목',
                                    width: 150,
                                    locked: true,
                                    exportStyle: {
                                        width: 400,
                                    },
                                },
                                {
                                    text: '합계',
                                    align: 'center',
                                    locked: true,
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT2',
                                            text: '법인카드액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTALAMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM01AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM02AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM03AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM04AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '5월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM05AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '6월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM06AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '7월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT1',
                                            text: '지출요구액',
                                            align: 'end',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM07AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '8월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM08AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '9월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM09AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '10월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM10AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '11월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM11AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '12월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('TOTM12AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI1AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI2AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI3AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4Q',
                                    columns: [
                                        {
                                            dataIndex: 'BUNGI4AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT1');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI4AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            // summaryType: 'sum',
                                            summaryType: function (records) {
                                                let sum = 0;
                                                records.forEach(function (record) {
                                                    // 특정 조건에 따라 제외
                                                    if (record.get('SORT_TYPE') === '1') {
                                                        sum += record.get('BUNGI4AMT2');
                                                    }
                                                });
                                                return sum;
                                            },
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '현부서/사용자',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_05',
                            flex: 1,
                            deferredRender: false,
                            bind: {
                                store: '{store_05}'
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            plugins: [
                                {ptype: 'gridexporter'}
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return '합계';
                                    },
                                },
                                {
                                    dataIndex: 'DEPT_NAME',
                                    text: '부서',
                                    width: 100,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    dataIndex: 'USER_NAME',
                                    text: '사용자',
                                    width: 75,
                                    locked: true,
                                    exportStyle: {
                                        width: 100,
                                    },
                                },
                                {
                                    text: '합계',
                                    align: 'center',
                                    locked: true,
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT2',
                                            text: '법인카드액',
                                            align: 'end',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM01AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM02AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM03AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM04AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '5월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM05AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '6월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM06AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '7월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT1',
                                            text: '지출요구액',
                                            align: 'end',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM07AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '8월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM08AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '9월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM09AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '10월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM10AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '11월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM11AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '12월',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTM12AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '1Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI1AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '2Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI2AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '3Q',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI3AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                                {
                                    text: '4Q',
                                    columns: [
                                        {
                                            dataIndex: 'BUNGI4AMT1',
                                            text: '지출요구액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'BUNGI4AMT2',
                                            text: '법인카드액',
                                            width: 100,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                            },
                                            exportStyle: {
                                                alignment: {horizontal: 'right'},
                                                width: 120,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '';
                                                }
                                                return value;
                                            },
                                            exportSummaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        }
                    ]
                },
            ]
        }
    ]
});
