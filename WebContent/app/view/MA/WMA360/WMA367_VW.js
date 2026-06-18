/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 매입처별 부적합 현황
 * 파  일  명 : WMA367_VW
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.14
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 :매입처별 부적합 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA360.WMA367_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA367',
    controller: 'WMA367_CT',
    viewModel: 'WMA367_ST',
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
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('입고일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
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
                                                editable: true,
                                                filterPickList: true,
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
                                                itemId: 'AggregationCriteria',
                                                emptyText: replaceLocale('집계기준'),
                                                autoEl: {
                                                    'data-qtip': '집계기준',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{store_AggregationCriteria}',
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
            xtype: 'grid',
            flex: 1,
            itemId: 'grid_01',
            bind: {
                store: '{store_01}',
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
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
            },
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
                    dataIndex: 'CUSTOMER_CODE',
                    text: replaceLocale('거래처코드'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY_CUSTOMER_CODE',
                    text: replaceLocale('거래처코드'),
                    width: 200,
                    hidden: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_NAME',
                    width: 200,
                    text: replaceLocale('거래처'),
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'FAKE_INPUT_CNT',
                    text: replaceLocale('가입고건수'),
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
                    dataIndex: 'FAKE_INPUT_QTY',
                    text: replaceLocale('가입고수량'),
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
                    dataIndex: 'GD_QTY',
                    text: replaceLocale('양품수량'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:blue;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(0)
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
                    dataIndex: 'NGD_QTY',
                    text: replaceLocale('부적합수량'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:red;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(0)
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
                    dataIndex: 'NG_CNT',
                    text: replaceLocale('부적합건수'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:red;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(0)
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
                    dataIndex: 'NGD_PER',
                    text: replaceLocale('불합격률(%)'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:red;';

                        if (value == null || value === undefined) return '';
                        return value
                            .toFixed(2)
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    },
                    summaryType: function (records) {
                        var sumFakeCnt = 0;
                        var sumNgCnt = 0;
                        var totalAvg = 0;

                        for (var i = 0; i < records.length; i++) {
                            var record = records[i];
                            sumFakeCnt += record.get('FAKE_INPUT_CNT');
                            sumNgCnt += record.get('NG_CNT');
                        }

                        if (sumFakeCnt !== 0) {
                            totalAvg = (sumNgCnt / sumFakeCnt) * 100;
                        }
                        return totalAvg;
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000.00');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'NGD_PER2',
                    text: replaceLocale('불량율(%)'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:red;';

                        if (value == null || value === undefined) return '';
                        return value
                            .toFixed(2)
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    },
                    summaryType: function (records) {
                        var sumFakeQty = 0;
                        var sumNgQty = 0;
                        var totalAvg = 0;

                        for (var i = 0; i < records.length; i++) {
                            var record = records[i];
                            sumFakeQty += record.get('FAKE_INPUT_QTY');
                            sumNgQty += record.get('NGD_QTY');
                        }

                        if (sumFakeQty !== 0) {
                            totalAvg = (sumNgQty / sumFakeQty) * 100;
                        }
                        return totalAvg;
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000.00');
                    },
                },
            ],
        },
        {
            xtype: 'grid',
            flex: 1,
            padding: '10 ',
            itemId: 'grid_02',
            title: '가입고상세 내역',
            bind: {
                store: '{store_02}',
            },
            plugins: [
                {
                    ptype: 'gridexporter',
                },
            ],
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
            },
            columns: [
                {
                    xtype: 'rownumberer',
                    text: replaceLocale('No'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'FAKE_INPUT_NO',
                    text: replaceLocale('가입고번호'),
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'FAKE_INPUT_DATE',
                    text: replaceLocale('가입고일'),
                    format: 'Y-m-d',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'REGMAN_NAME',
                    text: replaceLocale('가입고<br/>등록자'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_NAME',
                    text: replaceLocale('구매처'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ORDER_NO',
                    text: replaceLocale('발주번호'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ACDFNM',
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
                    dataIndex: 'MANUFACTORY_CUSTOMER_NAME',
                    text: replaceLocale('제조업체'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_UNIT',
                    text: replaceLocale('단위'),
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_QTY',
                    text: replaceLocale('발주수량'),
                    format: '0,000.0',
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'FAKE_INPUT_QTY',
                    text: replaceLocale('가입고수량'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(1)
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'GD_QTY',
                    text: replaceLocale('합격량'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:blue;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(1)
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'NGD_QTY',
                    text: replaceLocale('부적합량'),
                    renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                        metaData.style = 'font-weight:bold; color:red;';

                        if (!value || parseInt(value) == 0) {
                            return '';
                        }

                        return Math.round(value)
                            .toFixed(1)
                            .toString()
                            .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'INPUT_QTY',
                    text: replaceLocale('입고수량'),
                    format: '0,000.0',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'WAREHOUSE_NAME',
                    text: replaceLocale('창고명'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'T_ORDER_NO',
                    text: replaceLocale('수주/생산No'),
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
                    dataIndex: 'BIGO',
                    text: replaceLocale('비고'),
                },
            ],
        },
    ],
});
