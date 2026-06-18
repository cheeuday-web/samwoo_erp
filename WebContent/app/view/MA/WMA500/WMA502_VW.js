/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 월별출고집계
 * 파  일  명 : WMA502_VW
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.09
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별출고집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA500.WMA502_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA502',
    controller: 'WMA502_CT',
    viewModel: 'WMA502_ST',
    layout: {
        type: 'vbox',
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
            flex: 1,
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'vbox',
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
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    fieldLabel: replaceLocale('조회년도'),
                                    layout: 'hbox',
                                    width: 300,
                                    defaults: {
                                        margin: '0 5 0 0',
                                    },
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left fa-2x',
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_year',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 90,
                                            value: new Date(),
                                            readOnly: true,
                                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowRight',
                                            iconCls: 'x-fa fa-angle-right fa-2x',
                                        },
                                    ],
                                },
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
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchItemNo',
                                                emptyText: '품목코드',
                                                autoEl: {
                                                    'data-qtip': '품목코드',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchItemName',
                                                emptyText: '품목명',
                                                autoEl: {
                                                    'data-qtip': '품목명',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchItemSpec',
                                                emptyText: '규격',
                                                autoEl: {
                                                    'data-qtip': '규격',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_Search',
                                                        ui: 'btnCls_other2',
                                                        text: '검색',
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_SearchReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화',
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    text: '선택사항',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                autoEl: {
                                                    'data-qtip': '사업장',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStorePlantCode}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_MaterialFlag',
                                                emptyText: '품목계정',
                                                autoEl: {
                                                    'data-qtip': '품목계정',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{panelStore_MaterialFlag}',
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_WareHouse_Out',
                                                emptyText: '출고창고',
                                                autoEl: {
                                                    'data-qtip': '창고',
                                                },
                                                queryMode: 'local',
                                                displayField: 'WAREHOUSE_NAME',
                                                valueField: 'WAREHOUSE_CODE',
                                                bind: {
                                                    store: '{panelStore_WareHouse_01}',
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_WareHouse_In',
                                                emptyText: '입고창고',
                                                autoEl: {
                                                    'data-qtip': '창고',
                                                },
                                                queryMode: 'local',
                                                displayField: 'WAREHOUSE_NAME',
                                                valueField: 'WAREHOUSE_CODE',
                                                bind: {
                                                    store: '{panelStore_WareHouse_02}',
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: '적용하기',
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화',
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '품목통합검색',
                                    emptyText: '품목코드, 품목명, 규격',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    flex: 2,
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                    triggers: {
                                        clear: {
                                            cls: 'x-form-clear-trigger',
                                            handler: 'onClearTriggerClick',
                                            hidden: false,
                                        },
                                    },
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
            flex: 1,
            margin: '0 10 0 10',
            activeTab: 0,
            tbar: [
                '->',
                {
                    xtype: 'button',
                    text: replaceLocale('단가 계산 배치 처리'),
                    itemId: 'btnCalc',
                    ui: 'btnCls_other2',
                },
            ],
            items: [
                {
                    xtype: 'panel',
                    title: '품목별',
                    itemId: 'panel_01',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'grid',
                            itemId: 'grid_01',
                            flex: 1,
                            bind: {
                                store: '{store_01}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    text: 'No',
                                    locked: true,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                        return '합계';
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_CODE',
                                    text: '품목코드',
                                    locked: true,
                                    align: 'center',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    text: '품목명',
                                    locked: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_SPEC',
                                    text: '규격',
                                    locked: true,
                                },
                                {
                                    text: '합계',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALQTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTALAMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM01QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM01AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM02QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM02AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM03QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM03AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM04QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM04AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM05QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM05AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM06QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM06AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM07QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM07AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM08QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM08AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM09QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM09AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM10QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM10AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM11QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM11AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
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
                                            dataIndex: 'MM12QTY',
                                            text: '수량',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MM12AMT',
                                            text: '금액',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                // {
                //     xtype: 'panel',
                //     title: 'LOT별 재고현황',
                //     itemId: 'panel_02',
                //     layout: {
                //         type: 'vbox',
                //         align: 'stretch',
                //     },
                //     items: [
                //         {
                //             xtype: 'gridpanel',
                //             flex: 1,
                //             padding: '10 ',
                //             itemId: 'grid_02',
                //             bind: {
                //                 store: '{store_02}',
                //             },
                //             plugins: [
                //                 {
                //                     ptype: 'gridexporter',
                //                 },
                //             ],
                //             viewConfig: {
                //                 emptyText: '<center>데이터가 없습니다.</center>',
                //                 stripeRows: false,
                //                 getRowClass: function (record) {
                //                     if (record.get('GUBUN') == '2') {
                //                         return 'RowBackColor5';
                //                     }
                //                 },
                //                 enableTextSelection: true,
                //             },
                //             columns: [
                //                 {
                //                     xtype: 'rownumberer',
                //                     text: 'No',
                //                     width: 40,
                //                     align: 'center',
                //                 },
                //                 {
                //                     text: 'TYPE',
                //                     dataIndex: 'TYPE_NAME',
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'SEARCH_ITEM_NAME',
                //                     width: 250,
                //                     text: '품목검색명칭',
                //                     hidden: true,
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     dataIndex: 'MATERIAL_FLAG_NAME',
                //                     text: '품목<br>계정',
                //                     width: 50,
                //                     exportStyle: {
                //                         width: 100,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MATERIAL_CODE',
                //                     width: gColdWidth_MaterialCode,
                //                     text: '품목코드',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 140,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MATERIAL_NAME',
                //                     width: gColdWidth_MaterialName,
                //                     text: '품목명',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: gColdWidth_MaterialSpec,
                //                     dataIndex: 'MATERIAL_SPEC',
                //                     text: '규격',
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'PART_NO',
                //                     width: gColdWidth_PartNo,
                //                     text: 'Part No',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },

                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MANUFACTORY',
                //                     width: gColdWidth_Manufactory,
                //                     text: '제조사',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     align: 'center',
                //                     width: gColdWidth_Unit,
                //                     dataIndex: 'MATERIAL_UNIT',
                //                     text: '단위',
                //                     exportStyle: {
                //                         alignment: { horizontal: 'center' },
                //                         width: 100,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: 150,
                //                     dataIndex: 'WAREHOUSE_NAME',
                //                     text: '창고',
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'WL_NAME',
                //                     text: 'LOCATION',
                //                     exportStyle: {
                //                         width: 140,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'SYSTEM_LOT_NO',
                //                     align: 'center',
                //                     text: 'Lot No',
                //                     width: 100,
                //                     exportStyle: {
                //                         alignment: { horizontal: 'center' },
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     align: 'center',
                //                     width: 100,
                //                     dataIndex: 'MANUFACTURE_DATE',
                //                     text: '제조일자',
                //                     hidden: true,
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: 100,
                //                     dataIndex: 'EXPIRATION_DATE',
                //                     text: '유통기한',
                //                     hidden: true,
                //                 },
                //                 {
                //                     xtype: 'numbercolumn',
                //                     style: 'text-align:center;',
                //                     align: 'end',
                //                     width: 80,
                //                     dataIndex: 'CUR_QTY',
                //                     format: '0,000.0',
                //                     text: '재고량',
                //                     exportRenderer: true,
                //                     exportStyle: {
                //                         alignment: { horizontal: 'right' },
                //                         width: 140,
                //                     },
                //                 },
                //             ],
                //         },
                //     ],
                // },
                // {
                //     xtype: 'panel',
                //     title: 'LOCATION 재고현황',
                //     itemId: 'panel_03',
                //     layout: {
                //         type: 'vbox',
                //         align: 'stretch',
                //     },
                //     hidden: false,
                //     items: [
                //         {
                //             xtype: 'gridpanel',
                //             flex: 1,
                //             padding: '10 ',
                //             itemId: 'grid_03',
                //             bind: {
                //                 store: '{store_03}',
                //             },
                //             plugins: [
                //                 {
                //                     ptype: 'gridexporter',
                //                 },
                //             ],
                //             viewConfig: {
                //                 emptyText: '<center>데이터가 없습니다.</center>',
                //                 stripeRows: false,
                //                 getRowClass: function (record) {
                //                     if (record.get('GUBUN') == '2') {
                //                         return 'RowBackColor5';
                //                     }
                //                 },
                //                 enableTextSelection: true,
                //             },
                //             columns: [
                //                 {
                //                     xtype: 'rownumberer',
                //                     text: 'No',
                //                     width: 40,
                //                     align: 'center',
                //                 },
                //                 {
                //                     text: 'TYPE',
                //                     dataIndex: 'TYPE_NAME',
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'SEARCH_ITEM_NAME',
                //                     width: 250,
                //                     text: '품목검색명칭',
                //                     hidden: true,
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     dataIndex: 'MATERIAL_FLAG_NAME',
                //                     text: '품목<br>계정',
                //                     width: 50,
                //                     exportStyle: {
                //                         width: 100,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MATERIAL_CODE',
                //                     width: gColdWidth_MaterialCode,
                //                     text: '품목코드',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 140,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MATERIAL_NAME',
                //                     width: gColdWidth_MaterialName,
                //                     text: '품목명',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: gColdWidth_MaterialSpec,
                //                     dataIndex: 'MATERIAL_SPEC',
                //                     text: '규격',
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'PART_NO',
                //                     width: gColdWidth_PartNo,
                //                     text: 'Part No',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 400,
                //                     },
                //                 },

                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'MANUFACTORY',
                //                     width: gColdWidth_Manufactory,
                //                     text: '제조사',
                //                     hidden: false,
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     align: 'center',
                //                     width: gColdWidth_Unit,
                //                     dataIndex: 'MATERIAL_UNIT',
                //                     text: '단위',
                //                     exportStyle: {
                //                         alignment: { horizontal: 'center' },
                //                         width: 100,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: 150,
                //                     dataIndex: 'WAREHOUSE_NAME',
                //                     text: '창고',
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },

                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'WL_NAME',
                //                     text: 'LOCATION',
                //                     exportStyle: {
                //                         width: 140,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     dataIndex: 'LOT_CNT',
                //                     align: 'right',
                //                     text: 'Lot수',
                //                     width: 80,
                //                     exportRenderer: true,
                //                     exportStyle: {
                //                         alignment: { horizontal: 'right' },
                //                         width: 120,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'numbercolumn',
                //                     style: 'text-align:center;',
                //                     align: 'end',
                //                     width: 90,
                //                     dataIndex: 'CUR_QTY',
                //                     format: '0,000.0',
                //                     text: '현재재고량',
                //                     exportRenderer: true,
                //                     exportStyle: {
                //                         alignment: { horizontal: 'right' },
                //                         width: 140,
                //                     },
                //                 },
                //             ],
                //         },
                //     ],
                // },
                // {
                //     xtype: 'panel',
                //     title: 'Type별 재고현황',
                //     itemId: 'panel_04',
                //     layout: {
                //         type: 'vbox',
                //         align: 'stretch',
                //     },
                //     items: [
                //         {
                //             xtype: 'gridpanel',
                //             flex: 1,
                //             padding: '10 ',
                //             itemId: 'grid_04',
                //             bind: {
                //                 store: '{store_04}',
                //             },
                //             plugins: [
                //                 {
                //                     ptype: 'gridexporter',
                //                 },
                //             ],
                //             viewConfig: {
                //                 emptyText: '<center>데이터가 없습니다.</center>',
                //                 stripeRows: false,
                //                 getRowClass: function (record) {
                //                     if (record.get('GUBUN') == '2') {
                //                         return 'RowBackColor5';
                //                     }
                //                 },
                //                 enableTextSelection: true,
                //             },

                //             columns: [
                //                 {
                //                     xtype: 'rownumberer',
                //                     text: 'No',
                //                     width: 40,
                //                     align: 'center',
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     dataIndex: 'TYPE_NAME',
                //                     text: 'Type',
                //                     width: 80,
                //                     exportStyle: {
                //                         width: 100,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: 150,
                //                     dataIndex: 'WAREHOUSE_NAME',
                //                     text: '창고',
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     xtype: 'gridcolumn',
                //                     style: 'text-align:center;',
                //                     width: 150,
                //                     dataIndex: 'WL_NAME',
                //                     text: '기본LOCATION',
                //                     exportStyle: {
                //                         width: 200,
                //                     },
                //                 },
                //                 {
                //                     text: '재고량',
                //                     menuDisabled: true,
                //                     sortable: false,
                //                     columns: [
                //                         {
                //                             xtype: 'numbercolumn',
                //                             style: 'text-align:center;',
                //                             align: 'end',
                //                             dataIndex: 'IWOL_QTY',
                //                             width: 90,
                //                             format: '0,000.0',
                //                             text: '이월수량',
                //                             exportStyle: {
                //                                 alignment: { horizontal: 'right' },
                //                                 width: 140,
                //                             },
                //                             exportRenderer: true,
                //                         },
                //                         {
                //                             xtype: 'numbercolumn',
                //                             style: 'text-align:center;',
                //                             align: 'end',
                //                             width: 90,
                //                             dataIndex: 'IN_QTY',
                //                             format: '0,000.0',
                //                             text: '당기입고량',
                //                             exportStyle: {
                //                                 alignment: { horizontal: 'right' },
                //                                 width: 140,
                //                             },
                //                             exportRenderer: true,
                //                         },
                //                         {
                //                             xtype: 'numbercolumn',
                //                             style: 'text-align:center;',
                //                             align: 'end',
                //                             width: 90,
                //                             dataIndex: 'OUT_QTY',
                //                             format: '0,000.0',
                //                             text: '당기출고량',
                //                             exportStyle: {
                //                                 alignment: { horizontal: 'right' },
                //                                 width: 140,
                //                             },
                //                             exportRenderer: true,
                //                         },
                //                         {
                //                             xtype: 'numbercolumn',
                //                             style: 'text-align:center;',
                //                             align: 'end',
                //                             width: 90,
                //                             dataIndex: 'CUR_QTY',
                //                             format: '0,000.0',
                //                             text: '당기재고량',
                //                             exportStyle: {
                //                                 alignment: { horizontal: 'right' },
                //                                 width: 140,
                //                             },
                //                             exportRenderer: true,
                //                         },
                //                     ],
                //                 },
                //             ],
                //         },
                //     ],
                // },
            ],
        },
    ],
});
