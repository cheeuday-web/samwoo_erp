/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 품목별 매출원장
 * 파  일  명 : WSA519_VW.js
 * 작  성  자 : 오정연
 * 작  성  일 : 2025.04.07
 * 수정이력
 *    1. 2025.04.07
 *       - 수정자   : 오정연
 *       - 수정내역 :
 * 설      명 : 품목별 매출원장 현황
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA510.WSA519VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA519_VW',

    controller: 'WSA519_CT',
    viewModel: 'WSA519_ST',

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
                                    text: '조회일',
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
                                                padding: '5 0',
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
                                                itemId: 'tfCustName',
                                                emptyText: '거래처',
                                                autoEl: {
                                                    'data-qtip': '구매처',
                                                },
                                                inputType: 'search',
                                                enableKeyEvents: true,
                                                editable: false,
                                                triggers: {
                                                    search: {
                                                        cls: 'x-form-search-trigger',
                                                        handler: 'onOpenWindow',
                                                    },
                                                },
                                            },
                                            {
                                                xtype: 'textfield',
                                                margin: '0 25 0 0',
                                                fieldLabel: '거래처코드',
                                                itemId: 'tfCustCode',
                                                labelAlign: 'right',
                                                labelSeparator: ' ',
                                                labelWidth: 90,
                                                hidden: true,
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
                                                xtype: 'combobox',
                                                itemId: 'combo_01',
                                                emptyText: '사업장',
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}',
                                                },
                                                forceSelection: true,
                                                editable: false,
                                                readOnly: true,
                                                triggerAction: 'none',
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
                                    xtype: 'button',
                                    itemId: 'btn_OptionAllReset',
                                    text: replaceLocale('옵션 초기화'),
                                    iconCls: 'fas fa-sync',
                                    // hidden: true,
                                    ui: 'btnCls_other3',
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1,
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
            xtype: 'gridpanel',
            title: replaceLocale('품목별 매출원장'),
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{store_01}',
            },
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    align: 'center',
                    width: 110,
                    dataIndex: 'CUSTOMER_CODE',
                    text: replaceLocale('거래처코드'),
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 100,
                    },
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    width: 100,
                    text: replaceLocale('거래처명'),
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 70,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'TRDATE',
                    text: replaceLocale('일자'),
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 70,
                    },
                    renderer: function (value, metaData, record) {
                        if (record.get('GUBUN') === '월계') {
                            return '';
                        }
                        return Ext.util.Format.date(value, 'Y-m-d');
                    },
                },
                {
                    dataIndex: 'GUBUN',
                    text: replaceLocale('구분'),
                    align: 'center',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                    renderer: function (value, metaData) {
                        if (value === '월계') {
                            metaData.tdStyle = 'background-color: #f0f0f0; font-weight: bold; color: #000;';
                        } else if (value === '이월') {
                            metaData.style = 'background-color:#fffae6;font-weight:bold;color:#000;';
                        }
                        return value;
                    },
                },
                {
                    width: 100,
                    dataIndex: 'ITEM_CODE',
                    text: replaceLocale('품목코드'),
                    align: 'center',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 120,
                    },
                },
                {
                    width: 150,
                    dataIndex: 'ITEM_NAME',
                    text: replaceLocale('품목명'),
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 120,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'QTY',
                    text: replaceLocale('수량'),
                    align: 'right',
                    width: 90,
                    exportStyle: {
                        width: 140,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'UPRICE',
                    text: replaceLocale('단가'),
                    width: 70,
                    exportStyle: {
                        width: 140,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },
                {
                    xtype: 'numbercolumn',
                    align: 'right',
                    width: 110,
                    dataIndex: 'AMT',
                    text: replaceLocale('공급가액'),
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 110,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'MAECHUL',
                    text: replaceLocale('매출금액'),
                    align: 'right',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'IPGEUM',
                    text: replaceLocale('수금금액'),
                    align: 'right',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'BALANCE',
                    text: replaceLocale('잔액'),
                    align: 'right',
                    width: 120,
                    exportStyle: {
                        width: 140,
                    },
                    renderer: function (value) {
                        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                    },
                },

                {
                    dataIndex: 'REMARK',
                    text: '비고',
                    text: replaceLocale('비고'),
                    align: 'center',
                    width: 200,
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    xtype: 'component',
                    hidden: true,
                    html:
                        '<form id="printForm_WSA519_01">' +
                        '<input name="FROM_DATE">' +
                        '<input name="TO_DATE">' +
                        '<input name="CUSTOMER_CODE">' +
                        '<input name="PLANT_CODE">' +
                        '</form>',
                },
            ],
        },
    ],
});
