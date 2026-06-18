/***************************************************************************
 * 프로그램명 : 구매자재>장기미입출고품목관리>장기미입출고품목현황
 * 파  일  명 : WMA681_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.23
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : 장기미입출고품목현황
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA680.WMA681_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA681',
    controller: 'WMA681_CT',
    viewModel: {
        type: 'WMA681_ST',
    },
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
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('미사용기준일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
                                                emptyText: 'From',
                                                width: 130,
                                                value: new Date(),
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: '적용하기',
                                            },
                                        ],
                                    },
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
                                                itemId: 'tf_MaterialCode',
                                                emptyText: replaceLocale('품목코드검색'),
                                                autoEl: {
                                                    'data-qtip': '품목코드검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tf_MaterialName',
                                                emptyText: replaceLocale('품목명검색'),
                                                autoEl: {
                                                    'data-qtip': '품목명검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tf_MaterialSpec',
                                                emptyText: replaceLocale('규격검색'),
                                                autoEl: {
                                                    'data-qtip': '규격검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'MANUFACTORY',
                                                emptyText: replaceLocale('제조사검색'),
                                                autoEl: {
                                                    'data-qtip': '제조사검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'PART_NO',
                                                emptyText: replaceLocale('Part No'),
                                                autoEl: {
                                                    'data-qtip': 'Part No',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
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
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cboMatCataGbn',
                                                emptyText: replaceLocale('품목계정'),
                                                autoEl: {
                                                    'data-qtip': '품목계정',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_01}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_WareHouse',
                                                emptyText: replaceLocale('창고'),
                                                autoEl: {
                                                    'data-qtip': '창고',
                                                },
                                                queryMode: 'local',
                                                displayField: 'WAREHOUSE_NAME',
                                                valueField: 'WAREHOUSE_CODE',
                                                bind: {
                                                    store: '{panelStore_WareHouse}',
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboLevel',
                                                emptyText: replaceLocale('등급'),
                                                autoEl: {
                                                    'data-qtip': '변동구분',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                // valueField: 'CODE_ID',
                                                valueField: 'CODE_NAME',
                                                bind: {
                                                    store: '{storeCombo_02}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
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
                                    xtype: 'checkbox',
                                    itemId: 'chk_zeroFlag',
                                    boxLabel: '<span style="color: blue;"></span>' + replaceLocale('0재고 표시'),
                                    checked: true,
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
            xtype: 'panel',
            flex: 1,
            layout: 'fit',
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                    bind: {
                        store: '{store_01}',
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true,
                    },
                    plugins: [
                        {
                            ptype: 'gridexporter', // 플러그인 필수, 그리드 데이터 내보낼때 사용
                        },
                    ],
                    features: [
                        {
                            ftype: 'summary',
                            dock: 'top',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                return '합계';
                            },
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'SELECT_FLAG',
                            text: replaceLocale('선택'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_FLAG_NAME',
                            text: replaceLocale('품목계정'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_CODE',
                            text: replaceLocale('품목코드'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_NAME',
                            text: replaceLocale('품목명'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_SPEC',
                            text: replaceLocale('규격'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MANUFACTORY',
                            text: replaceLocale('제조사'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PART_NO',
                            text: replaceLocale('Part No'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'UNIT_NAME',
                            text: replaceLocale('단위'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'LEVEL_NAME',
                            text: replaceLocale('등급'),
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'SAFE_INVOICE',
                            text: replaceLocale('안전재고'),
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'UNIT_WEIGHT',
                            text: replaceLocale('단중'),
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'UPRICE',
                            text: replaceLocale('기본구매단가'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'WAREHOUSE_CODE',
                            text: replaceLocale('창고코드'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'WAREHOUSE_NAME',
                            text: replaceLocale('창고'),
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'MAX_INPUT_DATE',
                            format: 'Y-m-d',
                            text: replaceLocale('최종입고일'),
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'MAX_OUTPUT_DATE',
                            format: 'Y-m-d',
                            text: replaceLocale('최종출고일'),
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'RATE',
                            text: replaceLocale('금액비중(%)'),
                            renderer: function (value, meta, record) {
                                if (value == 0) {
                                    return '';
                                }
                                return value;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('재고'),
                            columns: [
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NOW_QTY',
                                    format: '0,000.0',
                                    text: replaceLocale('수량'),
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                        }
                                    },
                                    renderer: function (value, meta, record) {
                                        meta.tdStyle = 'font-weight:bold;';
                                        return value;
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'UNIT_UPRICE',
                                    format: '0,000.0',
                                    text: replaceLocale('단가'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NOW_QTY_AMT',
                                    format: '0,000.0',
                                    text: replaceLocale('금액'),
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                        }
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'COMMENT',
                            text: replaceLocale('처리 코맨트'),
                        },
                    ],
                },
            ],
        },
    ],
});
