/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > Order 현황 WIN
 * 파  일  명 : WSA327_WIN
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.05
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA327_WIN', {
    extend: 'Ext.window.Window',
    xtype: 'WSA327_WIN',
    title: replaceLocale('Order 내역'),

    controller: 'WSA327_WIN',
    viewModel: 'WSA327_WIN',

    width: 1500,
    height: '70%',
    minHeight: 500,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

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
                                    text: replaceLocale('수주일'),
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
                                    text: replaceLocale('납기일'),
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
                                                itemId: 'serchBuyer',
                                                emptyText: 'Buyer',
                                                autoEl: {
                                                    'data-qtip': 'Buyer',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchConsignee',
                                                emptyText: 'Consignee',
                                                autoEl: {
                                                    'data-qtip': 'Consignee',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchMaterialCode',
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
                                                xtype: 'textfield',
                                                itemId: 'serchSaleDeptName',
                                                emptyText: '실적부서',
                                                autoEl: {
                                                    'data-qtip': '실적부서',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchCustOrderNo',
                                                emptyText: '고객발주번호',
                                                autoEl: {
                                                    'data-qtip': '고객발주번호',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchOrderNo',
                                                emptyText: '수주번호',
                                                autoEl: {
                                                    'data-qtip': '수주번호',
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
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                inputAttrTpl: "data-qtip='사업장'",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStorePlantCode}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboOrderGbn2',
                                                emptyText: '수주구분',
                                                inputAttrTpl: "data-qtip='수주구분'",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStoreOrderGbn}',
                                                },
                                                value: '3',
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboStatusGbn',
                                                emptyText: '수주상태',
                                                autoEl: {
                                                    'data-qtip': '수주상태',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStoreOrderStatus}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tfSaleManName',
                                                name: 'SALE_MAN_NAME',
                                                emptyText: '영업담당자',
                                                autoEl: {
                                                    'data-qtip': '영업담당자',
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
                                                emptyText: '영업담당자',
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
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '통합검색',
                                    emptyText: '수주번호, 영업담당자, 품목코드, 품목명, 규격',
                                    flex: 2,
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
            title: replaceLocale('Order현황'),
            itemId: 'gridOrderItem',
            stateId: 'WSA327_grid_01',
            flex: 1,
            bind: {
                store: '{storeOrderItem}',
            },
            //selModel: 'cellmodel',
            //columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter',
                },
            ],
            // features: [{
            //     ftype: 'summary',
            //     dock: 'bottom'
            // }],
            tools: [
                {
                    xtype: 'button',
                    text: replaceLocale('조회'),
                    itemId: 'btn_Move_WSA312',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    handler: 'onView',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    dataIndex: 'SELECT',
                    headerCheckbox: true,
                },
                {
                    align: 'center',
                    dataIndex: 'ORDER_NO',
                    width: 110,
                    text: replaceLocale('수주번호'),
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    dataIndex: 'ORDER_HISTNO',
                    hidden: true,
                },
                {
                    dataIndex: 'ORDER_SEQNO',
                    hidden: true,
                },
                {
                    text: replaceLocale('구분'),
                    width: 60,
                    dataIndex: 'ORDER_GBN',
                    align: 'center',
                    renderer: 'onRenderer_ORDER_GBN',
                },
                {
                    text: replaceLocale('상태'),
                    width: 60,
                    dataIndex: 'STATUS_GBN_NAME',
                    align: 'center',
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('수주일'),
                    dataIndex: 'ORDER_DATE',
                    width: 90,
                    editor: null,
                },
                {
                    text: replaceLocale('사업장'),
                    dataIndex: 'PLANT_CODE',
                    align: 'center',
                    width: 80,
                    editor: null,
                    renderer: 'onRenderer_PLANT_CODE',
                },
                {
                    text: replaceLocale('고객발주번호'),
                    dataIndex: 'CUST_ORDER_NOD',
                    width: 140,
                    editor: null,
                },
                {
                    text: replaceLocale('P/I No'),
                    dataIndex: 'PI_NO',
                    width: 120,
                    editor: null,
                },
                {
                    text: replaceLocale('Buyer'),
                    dataIndex: 'CUSTOMER_ENG_NAME',
                    width: 180,
                    editor: null,
                },
                {
                    text: replaceLocale('Consignee'),
                    dataIndex: 'CONSIGNEE_ENG_NAME',
                    width: 180,
                    editor: null,
                },
                {
                    text: replaceLocale('실적부서'),
                    dataIndex: 'SALE_DEPT_NAME',
                    align: 'center',
                    width: 90,
                    editor: null,
                },
                {
                    text: replaceLocale('영업' + '<br>담당'),
                    dataIndex: 'SALE_MAN_NAME',
                    align: 'center',
                    editor: null,
                },
                {
                    text: replaceLocale('통보' + '<br>횟수'),
                    dataIndex: 'WF_CNT',
                    align: 'center',
                    width: 50,
                    editor: null,
                },
                {
                    text: replaceLocale('첨부' + '<br>문서'),
                    dataIndex: 'DOCU_CNT',
                    align: 'center',
                    width: 50,
                    editor: null,
                },
                {
                    text: replaceLocale('품목코드'),
                    dataIndex: 'ITEM_CODE',
                    width: 80,
                    align: 'center',
                },
                {
                    text: replaceLocale('품목명'),
                    dataIndex: 'MATERIAL_NAME',
                    width: 200,
                },
                {
                    text: replaceLocale('규격'),
                    dataIndex: 'MATERIAL_SPEC',
                    width: 200,
                },
                {
                    dataIndex: 'UNIT',
                    hidden: true,
                },
                {
                    dataIndex: 'UNIT_NAME',
                    hidden: true,
                },
                {
                    dataIndex: 'DESC1',
                    hidden: true,
                },
                {
                    dataIndex: 'DESC2',
                    hidden: true,
                },
                {
                    text: replaceLocale('출하' + '<br>Inter-Lock'),
                    dataIndex: 'INTER_LOCK_FLAG_NAME',
                    align: 'center',
                    width: 100,
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('K/D'),
                    dataIndex: 'DIVIDED',
                    disabled: true,
                },
                {
                    text: replaceLocale('K/D정보'),
                    dataIndex: 'CNT',
                    align: 'center',
                    width: 70,
                    renderer: function (value, meta, record) {
                        if (value == '미설정') {
                            value = '';
                        } else if (value == '설정됨') {
                            meta.tdStyle = 'background-color:#03CF5D;;color:#fff;';
                        }
                        return value;
                    },
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('수주량'),
                    dataIndex: 'ORDER_QTY',
                    editor: null,
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('원화단가'),
                    dataIndex: 'STD_UPRICE',
                    editor: null,
                },
                {
                    text: replaceLocale('직접제조원가'),
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('합계'),
                            dataIndex: 'SUM_COST',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('%'),
                            dataIndex: 'COST_RATE',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('재료비'),
                            dataIndex: 'LABOR_COST',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('조립비'),
                            dataIndex: 'LABOR_COST1',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('기타노무비'),
                            dataIndex: 'LABOR_COST2',
                            editor: null,
                        },
                    ],
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('원화금액'),
                    dataIndex: 'ORDER_AMOUNT',
                    editor: null,
                },
                {
                    text: replaceLocale('Buyer'),
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('외화단가'),
                            dataIndex: 'F_UPRICE',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('외화금액'),
                            dataIndex: 'F_AMOUNT',
                            editor: null,
                        },
                    ],
                },
                {
                    text: replaceLocale('Consignee'),
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('외화단가'),
                            dataIndex: 'F_UPRICE2',
                            editor: null,
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('외화금액'),
                            dataIndex: 'F_AMOUNT',
                            editor: null,
                        },
                    ],
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('납기일'),
                    dataIndex: 'DELIVERY_DATE',
                    editor: null,
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('변경' + '<br>차수'),
                    dataIndex: 'CHANGE_CNT',
                    align: 'center',
                    width: 50,
                    editor: null,
                },
                {
                    text: replaceLocale('고객발주번호'),
                    columns: [
                        {
                            text: replaceLocale('Buyer'),
                            dataIndex: 'CUST_ORDER_NOD',
                            editor: null,
                        },
                        {
                            text: replaceLocale('Consignee'),
                            dataIndex: 'CONSIGNEE_ORDER_NOD',
                            editor: null,
                        },
                        {
                            dataIndex: 'CONSIGNEE_NAME',
                            hidden: true,
                        },
                    ],
                },
                {
                    text: replaceLocale('주문개요'),
                    name: 'BIGO',
                    width: 120,
                },
                {
                    text: replaceLocale('포장방법'),
                    dataIndex: 'BOX_METHOD',
                    width: 120,
                },
                {
                    text: replaceLocale('비고'),
                    dataIndex: 'REMARK',
                    width: 300,
                    editor: null,
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('등록일'),
                    dataIndex: 'OPTIME',
                },
                {
                    dataIndex: 'WAREHOUSE_CODE',
                    hidden: true,
                },
                {
                    dataIndex: 'WAREHOUSE_NAME',
                    hidden: true,
                },
            ],
        },
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
            {
                xtype: 'button',
                text: replaceLocale('적용'),
                itemId: 'btn_SelectApply',
                margin: '0 5 0 0',
            },
            {
                xtype: 'button',
                text: replaceLocale('닫기'),
                ui: 'btnCls_other5',
                listeners: {
                    click: function (btn) {
                        btn.up('window').close();
                    },
                },
            },
        ],
    },
});
