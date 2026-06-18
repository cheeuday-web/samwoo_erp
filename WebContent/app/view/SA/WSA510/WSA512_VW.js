/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 미발행 세금계산서 현황
 * 파  일  명 : WSA512_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 :
 *    2. 2023.06.23
 *       - 수정자   : 김기형
 *       - 수정내역 : 레이아웃 수정
 *    3. 202.02.03
 *       - 수정자   : 김유진
 *       - 수정내역 : VB와 동일한 레이아웃으로 변경
 *
 * 설      명 : 미발행 세금계산서 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA510.WSA512_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA512_VW',

    controller: 'WSA512_CT',
    viewModel: 'WSA512_ST',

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
                                    text: '출고일',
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
                                    itemId: 'btn_SearchDate02',
                                    dfLink: 'df_Search02',
                                    text: '송장일',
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
                                                itemId: 'df_Search02_ToDate',
                                                emptyText: 'From',
                                                width: 130,
                                                //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate',
                                                emptyText: 'To',
                                                width: 130,
                                                //value: new Date()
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
                                                itemId: 'serchCustName',
                                                emptyText: '거래처',
                                                autoEl: {
                                                    'data-qtip': '거래처',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchItem',
                                                emptyText: '품목코드',
                                                autoEl: {
                                                    'data-qtip': '품목코드',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchItemName',
                                                emptyText: '품목명',
                                                autoEl: {
                                                    'data-qtip': '품목명',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchItemSpec',
                                                emptyText: '규격',
                                                autoEl: {
                                                    'data-qtip': '규격',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchDept',
                                                emptyText: '실적부서',
                                                autoEl: {
                                                    'data-qtip': '실적부서',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchOrderNo',
                                                emptyText: '수주번호',
                                                autoEl: {
                                                    'data-qtip': '수주번호',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchShippingNo',
                                                emptyText: '출고번호',
                                                autoEl: {
                                                    'data-qtip': '출고번호',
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
                                                        iconCls: 'x-fa fa-refresh',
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
                                                itemId: 'cboPlantCode',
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
                                                itemId: 'cboOrderGbn2',
                                                emptyText: '수주구분',
                                                autoEl: {
                                                    'data-qtip': replaceLocale('수주구분'),
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStoreOrderGbn}',
                                                },
                                                // value: '3',
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tfSaleManName',
                                                name: 'SALE_MAN_NAME',
                                                emptyText: '담당자',
                                                autoEl: {
                                                    'data-qtip': '담당자',
                                                },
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
                                                itemId: 'tfSaleManCode',
                                                name: 'SALE_MAN_CODE',
                                                emptyText: '담당자',
                                                hidden: true,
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
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '통합검색',
                                    emptyText: '거래처, 수주번호, 담당자, 품목명, 규격',
                                    flex: 1,
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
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
            title: replaceLocale('미발행 세금계산서 현황'),
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{store_01}',
            },
            features: [
                {
                    ftype: 'summary',
                    dock: 'top',
                },
            ],
            tools: [
                {
                    xtype: 'button',
                    itemId: 'moveIssue',
                    text: '세금계산서발행이동',
                    ui: 'btnCls_other2',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    locked: true,
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return '합계';
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return '합계';
                    },
                },
                {
                    align: 'center',
                    width: 110,
                    dataIndex: 'ORDER_NO',
                    text: '수주번호',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 100,
                    },
                },
                {
                    dataIndex: 'ORDER_GBN_NAME',
                    align: 'center',
                    width: 70,
                    text: '수주<br>구분',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 70,
                    },
                },
                {
                    dataIndex: 'STATUS_GBN_NAME',
                    align: 'center',
                    width: 70,
                    text: '상태',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 70,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'ORDER_DATE',
                    text: '수주일',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                },
                {
                    width: 120,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '거래처',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 120,
                    },
                },
                {
                    width: 120,
                    dataIndex: 'CUST_ORDER_NO',
                    text: '고객발주번호',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 120,
                    },
                },
                {
                    dataIndex: 'SALE_DEPT_NAME',
                    text: '실적부서',
                    align: 'center',
                    width: 90,
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    dataIndex: 'SALE_MAN_NAME',
                    text: '담당자',
                    align: 'center',
                    width: 70,
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    align: 'center',
                    width: 110,
                    dataIndex: 'SHIPPING_NO',
                    text: '출고번호',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 110,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'SHIPPING_DATE',
                    text: '출고일',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'LEAVE_DATE',
                    text: '송장일',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 140,
                    },
                },
                {
                    dataIndex: 'ITEM_CODE',
                    text: '품목코드',
                    align: 'center',
                    width: 90,
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    width: 150,
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    width: 150,
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    align: 'center',
                    width: 50,
                    dataIndex: 'UNIT_NAME',
                    text: '단위',
                    exportStyle: {
                        alignment: { horizontal: 'Center' },
                        width: 100,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_QTY',
                    width: 80,
                    text: '출고량',
                    summaryType: 'sum',
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000');
                    },
                    exportRenderer: true,
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'ISSUED_QTY',
                    width: 80,
                    text: '기발행량',
                    summaryType: 'sum',
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000');
                    },
                    exportRenderer: true,
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'UNISSUED_QTY',
                    width: 80,
                    text: '미발행량',
                    summaryType: 'sum',
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000');
                    },
                    exportRenderer: true,
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_UPRICE',
                    width: 120,
                    text: '단가',
                    exportRenderer: true,
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_AMOUNT',
                    width: 120,
                    text: '공급가액',
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000.0');
                    },
                    exportRenderer: true,
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_TAX_AMOUNT',
                    width: 120,
                    text: '부가세액',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000');
                    },
                    exportRenderer: true,
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_TOT_AMOUNT',
                    width: 120,
                    text: '총금액',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return Ext.util.Format.number(value, '0,000');
                    },
                    exportRenderer: true,
                    exportStyle: {
                        format: '#,##0;-#,##0',
                        autoFitWidth: true,
                        alignment: {
                            horizontal: 'Right',
                        },
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return Ext.util.Format.number(value, '0,000');
                    },
                },
            ],
        },
    ],
});
