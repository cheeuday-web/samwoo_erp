/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 매입처별 납기준수현황
 * 파  일  명 : WMA366_VW
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.13
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 매입처별 납기준수현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA360.WMA366_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA366',
    controller: 'WMA366_CT',
    viewModel: 'WMA366_ST',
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
                                    itemId: 'ORDER_YEAR',
                                    fieldLabel: replaceLocale('발주년도'),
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
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('납기일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    hidden: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
                                                emptyText: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_ToDate',
                                                emptyText: 'To',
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
                                                filterPickList: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_WareHouse_In',
                                                emptyText: replaceLocale('입고창고'),
                                                autoEl: {
                                                    'data-qtip': '입고창고',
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
                                                xtype: 'combobox',
                                                itemId: 'ORDER_STATUS',
                                                emptyText: replaceLocale('발주상태'),
                                                autoEl: {
                                                    'data-qtip': '발주상태',
                                                },
                                                queryMode: 'local',
                                                displayField: 'STATUS_GBN_NAME',
                                                valueField: 'STATUS_GBN',
                                                bind: {
                                                    store: '{cboStore_StatusGbn}',
                                                },
                                                forceSelection: true,
                                                editable: true,
                                            },

                                            {
                                                xtype: 'combobox',
                                                itemId: 'AggregationFormat',
                                                emptyText: replaceLocale('집계형식'),
                                                autoEl: {
                                                    'data-qtip': '집계형식',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_AggregationFormat}',
                                                },
                                                forceSelection: true,
                                                editable: true,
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
            items: [
                {
                    xtype: 'panel',
                    title: replaceLocale('매입처별 납기준수 실적'),
                    itemId: 'panel_01',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'cartesian',
                            itemId: 'chart_01',
                            flex: 1,
                            bind: {
                                store: '{chartStore_01}',
                            },
                            background: '#F3F4F5',
                            captions: {
                                title: {
                                    text: '미준수 발주품목건수 상위10개업체(단위:개)',
                                    align: 'center',
                                },
                            },
                            axes: [
                                {
                                    type: 'numeric',
                                    position: 'left',
                                    adjustByMajorUnit: false,
                                    grid: true,
                                    fields: ['TOTM01QTY', 'TOTM02QTY', 'TOTM03QTY'],
                                    renderer: 'onAxisLabelRender',
                                    minimum: 0,
                                },
                                {
                                    type: 'category',
                                    position: 'bottom',
                                    grid: true,
                                    fields: ['CUSTOMER_NAME'],
                                    label: {
                                        fontWeight: 'bold',
                                        fontSize: 11,
                                    },
                                },
                            ],
                            series: [
                                {
                                    type: 'bar',
                                    style: {
                                        minGapWidth: 10,
                                        maxBarWidth: 50,
                                    },
                                    title: ['2023년', '2024년', '2025년'],
                                    xField: 'CUSTOMER_NAME',
                                    yField: ['TOTM01QTY', 'TOTM02QTY', 'TOTM03QTY'],
                                    stacked: false,
                                    tooltip: {
                                        trackMouse: true,
                                        renderer: 'onBarTipRender',
                                    },
                                },
                            ],
                            legend: {
                                docked: 'right',
                            },
                        },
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
                                    text: replaceLocale('No'),
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                                        return replaceLocale('총계');
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    text: replaceLocale('거래처'),
                                    width: 300,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    text: '품목명',
                                    hidden: true,
                                    width: 300,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTALQTY',
                                    text: replaceLocale('합계'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'color:blue;';

                                        if (!value || Math.round(value) == 0) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                        }
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTM01QTY',
                                    text: replaceLocale('2023년'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'color:blue;';

                                        if (!value || Math.round(value) == 0) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                        }
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTM02QTY',
                                    text: replaceLocale('2024년'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'color:blue;';

                                        if (!value || Math.round(value) == 0) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                        }
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'TOTM03QTY',
                                    text: replaceLocale('2025년'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'color:blue;';

                                        if (!value || Math.round(value) == 0) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                        }
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'panel',
                    title: '매입처별 납기준수 세부내역',
                    itemId: 'panel_02',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            padding: '10 ',
                            itemId: 'grid_02',
                            title: '거래처별 납기준수 집계',
                            bind: {
                                store: '{store_02}',
                            },
                            plugins: [
                                {
                                    ptype: 'gridexporter',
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
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                        return replaceLocale('합계');
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    text: replaceLocale('거래처'),
                                    width: 300,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ORDER_CNT',
                                    text: replaceLocale('발주품목건수'),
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
                                    dataIndex: 'OK_CNT',
                                    text: replaceLocale('준수 발주품목건수'),
                                    width: 150,
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'font-weight:bold; color:blue;';

                                        if (!value) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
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
                                    dataIndex: 'NONOK_CNT',
                                    text: replaceLocale('미준수 발주품목건수'),
                                    width: 150,
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'font-weight:bold; color:red;';

                                        if (!value) {
                                            return '';
                                        }

                                        return Math.round(value)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #4e3232ff;color:red';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                        }
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'OK_PER',
                                    text: replaceLocale('준수율(%)'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'font-weight:bold; color:blue;';
                                        if (!value) {
                                            return '';
                                        }
                                        return value
                                            .toFixed(2)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: function (records) {
                                        var okSum = 0,
                                            orderSum = 0;
                                        records.forEach(function (rec) {
                                            okSum += rec.get('OK_CNT') || 0;
                                            orderSum += rec.get('ORDER_CNT') || 0;
                                        });
                                        return orderSum > 0 ? (okSum / orderSum) * 100 : 0;
                                    },
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #4e3232ff;color:#blue';
                                        return Ext.util.Format.number(value, '0,000.00');
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NONOK_PER',
                                    text: replaceLocale('미준수율(%)'),
                                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                        metaData.style = 'font-weight:bold; color:red;';

                                        if (!value) {
                                            return '';
                                        }

                                        return value
                                            .toFixed(2)
                                            .toString()
                                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                    },
                                    summaryType: function (records) {
                                        var nonokSum = 0,
                                            orderSum = 0;
                                        records.forEach(function (rec) {
                                            nonokSum += rec.get('NONOK_CNT') || 0;
                                            orderSum += rec.get('ORDER_CNT') || 0;
                                        });
                                        return orderSum > 0 ? (nonokSum / orderSum) * 100 : 0;
                                    },
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:red';
                                        return Ext.util.Format.number(value, '0,000.00');
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            padding: '10 ',
                            itemId: 'grid_03',
                            title: '발주상세 내역',
                            bind: {
                                store: '{store_03}',
                            },
                            plugins: [
                                {
                                    ptype: 'gridexporter',
                                },
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                                enableTextSelection: true,
                            },
                            tbar: [
                                '->',
                                {
                                    xtype: 'button',
                                    text: replaceLocale('선택건 납기일 변경 저장'),
                                    itemId: 'btnReg',
                                    ui: 'btnCls_other2',
                                },
                                {
                                    xtype: 'button',
                                    text: replaceLocale('발주등록으로 이동'),
                                    itemId: 'btnMove_WMA202_VW',
                                    ui: 'btnCls_other2',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    text: replaceLocale('No'),
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'CHECK_FLAG',
                                    text: replaceLocale('선택'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'ORDER_NO',
                                    text: replaceLocale('발주번호'),
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'ORDER_DATE',
                                    text: replaceLocale('발주일'),
                                    format: 'Y-m-d',
                                    editor: null,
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
                                    dataIndex: 'DRAWING_NO',
                                    text: replaceLocale('도면번호'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ORDER_QTY',
                                    text: replaceLocale('발주수량'),
                                    editor: null,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ORDER_UPRICE',
                                    text: replaceLocale('발주단가'),
                                    editor: null,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'ESTIMATE_UPRICE',
                                    text: replaceLocale('견적단가'),
                                    editor: null,
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'DELIVERY_DATE',
                                    text: replaceLocale('납기일'),
                                    format: 'Y-m-d',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        format: 'Y-m-d',
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'INPUT_QTY',
                                    text: replaceLocale('입고수량'),
                                    editor: null,
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'MIN_INPUT_DATE',
                                    text: replaceLocale('최초입고일'),
                                    format: 'Y-m-d',
                                    editor: null,
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'MAX_INPUT_DATE',
                                    text: replaceLocale('최종입고일'),
                                    format: 'Y-m-d',
                                    editor: null,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'OVER_DATE',
                                    text: replaceLocale('미준수초과일수'),
                                    format: '0,000',
                                    editor: null,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'WAREHOUSE_NAME',
                                    text: replaceLocale('창고명'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'T_ORDER_NO',
                                    text: replaceLocale('생산/개발의뢰No'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'T_ITEM_CODE',
                                    text: replaceLocale('제품코드'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'T_ITEM_NAME',
                                    text: replaceLocale('제품명'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'REMARK',
                                    text: replaceLocale('비고'),
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
