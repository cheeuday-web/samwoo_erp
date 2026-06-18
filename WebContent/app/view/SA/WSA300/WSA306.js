/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적현황
 * 파  일  명 : WSA306
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.17
 * 테  이  블 : TSA301 
 * 참조 테이블: TSA302, TIN114
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적현황 View
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA300.WSA306', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA306',

    controller: 'WSA306',
    viewModel: 'WSA306',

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
                                    text: replaceLocale('견적 작성일'),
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
                                                itemId: 'df_Search01_ToDate',
                                                emptyText: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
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
                                    text: replaceLocale('견적 제출일'),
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
                                                itemId: 'btn_Apply2',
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
                                    text: replaceLocale('검색어'),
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
                                                xtype: 'textfield',
                                                itemId: 'searchSaleCharge',
                                                emptyText: '견적담당자',
                                                autoEl: {
                                                    'data-qtip': '견적담당자',
                                                },
                                                enableKeyEvents: true,
                                                listeners: {
                                                    render: function (tf) {
                                                        tf.setValue(gBaseName);
                                                    },
                                                },
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchCustomer',
                                                emptyText: '거래처',
                                                autoEl: {
                                                    'data-qtip': '거래처',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchItemCode',
                                                emptyText: '품목코드',
                                                autoEl: {
                                                    'data-qtip': '품목코드',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchMaterialName',
                                                emptyText: '품목명',
                                                autoEl: {
                                                    'data-qtip': '품목명',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchMaterialSpec',
                                                emptyText: '규격',
                                                autoEl: {
                                                    'data-qtip': '규격',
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
                                                xtype: 'combobox',
                                                itemId: 'cboForFlag',
                                                emptyText: replaceLocale('외화여부'),
                                                inputAttrTpl: "data-qtip='외화여부'",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboForFlag}',
                                                },
                                                listeners: {
                                                    render: function (cbo) {
                                                        cbo.setValue('999');
                                                    },
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboEngVersion',
                                                emptyText: replaceLocale('영문 버전'),
                                                inputAttrTpl: "data-qtip='영문 버전'",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboEngVersion}',
                                                },
                                                listeners: {
                                                    render: function (cbo) {
                                                        cbo.setValue('999');
                                                    },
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
                                    xtype: 'button',
                                    itemId: 'btn_OptionAllReset',
                                    text: replaceLocale('옵션 초기화'),
                                    iconCls: 'fas fa-sync',
                                    // hidden: true,
                                    ui: 'btnCls_other3',
                                },
                                // {
                                //     xtype: 'tbspacer',
                                //     flex: 1
                                // },
                                // {
                                //     xtype: 'textfield',
                                //     itemId: 'tf_Search',
                                //     fieldLabel: '통합검색',
                                //     emptyText: '수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격, Part No, 제조사, S/No, C/S No, PO/No',
                                //     flex: 2,
                                //     inputType: 'search',
                                //     checkChangeBuffer: 300,
                                //     enableKeyEvents: true
                                // }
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
            title: replaceLocale('견적현황'),
            itemId: 'gridEstimateItem',
            stateful: true,
            stateId: 'WSA306_VW_gridEstimateItem_V1' +  window.sessionStorage.getItem('loginFlagUser'),
            flex: 1,
            bind: {
                store: '{storeEstimateItem}',
            },
            stateful: true,
            enableLocking: true,
            tools: [
                {
                    xtype: 'button',
                    itemId: 'btn_Move_WSA305',
                    text: '견적서로 이동',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    text: replaceLocale('거래처'),
                    width: 150,
                },
                {
                    align: 'center',
                    dataIndex: 'ESTIMATE_NO',
                    width: 120,
                    text: replaceLocale('견적번호'),
                    // renderer: function (value, meta, record) {
                    //     meta.tdCls = 'fontImpotantCls';
                    //     return value;
                    // },
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('견적작성일'),
                    dataIndex: 'ESTIMATE_DATE',
                    width: 90,
                    editor: null,
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('견적제출일'),
                    dataIndex: 'EST_APP_DATE',
                    width: 90,
                    editor: null,
                },
                {
                    text: replaceLocale('견적담당자'),
                    dataIndex: 'EST_CHARGE',
                    align: 'center',
                    width: 90,
                },
                {
                    text: replaceLocale('참조'),
                    dataIndex: 'CUST_CHARGE',
                    width: 120,
                },
                {
                    text: replaceLocale('품목코드'),
                    dataIndex: 'ITEM_CODE',
                    align: 'center',
                },
                {
                    text: replaceLocale('품목명'),
                    dataIndex: 'ITEM_NAME',
                    width: 180,
                },
                {
                    text: replaceLocale('규격'),
                    dataIndex: 'ITEM_SPEC',
                    width: 180,
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('수량'),
                    dataIndex: 'ESTIMATE_QTY',
                    editor: null,
                    exportStyle: {
                        format: '#,##0;-#,##0',
                    },
                },
                {
                    text: replaceLocale('외화' + '<br>여부'),
                    dataIndex: 'CURRENCY_NAME',
                    align: 'center',
                    // renderer: 'onRendererForFlag',
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('단가'),
                    dataIndex: 'ESTIMATE_UPRICE',
                    editor: null,
                    renderer: function (value, meta, record) {
                        var format;
                        if (record.get('FOR_FLAG') == '1') {
                            format = Ext.util.Format.number(value, '#,###.000');
                        } else {
                            format = Ext.util.Format.number(value, '#,###.##');
                        }
                        return format;
                    },
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('공급가액'),
                    dataIndex: 'ESTIMATE_AMOUNT',
                    width: 180,
                    editor: null,
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('영문<br>버전'),
                    dataIndex: 'ENG_VERSION',
                    width: 70,
                    disabled: true,
                },
            ],
        },
    ],
});
