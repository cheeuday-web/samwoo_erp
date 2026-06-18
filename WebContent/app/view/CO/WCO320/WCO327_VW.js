/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 변동현황
 * 파  일  명 : WCO327_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.23
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : 구매단가 변동현황
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO320.WCO327_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO327',
    controller: 'WCO327_CT',
    viewModel: {
        type: 'WCO327_ST',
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
                                    text: replaceLocale('변동일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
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
                                                itemId: 'CUSTOMER_NAME',
                                                emptyText: replaceLocale('거래처검색'),
                                                autoEl: {
                                                    'data-qtip': '거래처검색',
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
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                autoEl: {
                                                    'data-qtip': '사업장',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                                filterPickList: true,
                                            },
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
                                                xtype: 'combobox',
                                                itemId: 'cboFluctuationsGbn',
                                                emptyText: replaceLocale('변동구분'),
                                                autoEl: {
                                                    'data-qtip': '변동구분',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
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
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'CHECK_FLAG',
                            text: replaceLocale('확인'),
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'REVISION_DATE',
                            format: 'Y-m-d',
                            text: replaceLocale('적용일'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'FLUCTUATIONS',
                            text: replaceLocale('변동구분'),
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
                            dataIndex: 'PLANT_NAME',
                            text: replaceLocale('사업장'),
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'DEFAULT_CUST',
                            text: replaceLocale('기본'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'CUSTOMER_NAME',
                            text: replaceLocale('거래처'),
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'ID_AMOUNT',
                            text: replaceLocale('증감액'),
                            renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                if (!value || parseInt(value) == 0) {
                                    return '';
                                }
                                if (value > 0) {
                                    metaData.style = 'color:red;';
                                    return value;
                                }

                                return Math.round(value)
                                    .toFixed(1)
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            dataIndex: 'RATE',
                            text: replaceLocale('변동률(%)'),
                            renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                if (!value || parseInt(value) == 0) {
                                    return '';
                                }
                                if (value > 0) {
                                    metaData.style = 'color:red;';
                                    return value;
                                }

                                return Math.round(value)
                                    .toFixed(2)
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('변동정보'),
                            columns: [
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NOW_UPRICE',
                                    format: '0,000.0',
                                    text: replaceLocale('원화단가'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'NOW_CURRENCY_NAME',
                                    text: replaceLocale('통화명'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NOW_FOR_UPRICE',
                                    format: '0,000.0',
                                    text: replaceLocale('외화단가'),
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'NOW_TIME',
                                    format: 'Y-m-d',
                                    text: replaceLocale('적용일'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'NOW_OPMAN',
                                    text: replaceLocale('처리자'),
                                },
                            ],
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('이전정보'),
                            columns: [
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'PRE_UPRICE',
                                    format: '0,000.0',
                                    text: replaceLocale('원화단가'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PRE_CURRENCY_NAME',
                                    text: replaceLocale('통화명'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'PRE_FOR_UPRICE',
                                    format: '0,000.0',
                                    text: replaceLocale('외화단가'),
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
