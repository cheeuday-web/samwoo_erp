/***************************************************************************
 * 프로그램명 : 출고처리내역 조회
 * 파  일  명 : WSA523_WIN01
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.04.29
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리내역 조회 팝업창 VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA520.WSA523_WIN01', {
    extend: 'Ext.window.Window',
    xtype: 'WSA523_WIN01',

    title: replaceLocale('대기창고이동내역 조회'),

    controller: 'WSA523_WIN01',
    viewModel: 'WSA523_WIN01',

    width: 1300,
    height: '70%',
    minHeight: 500,

    layout: {
        type: 'hbox',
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
                                    text: '이동일',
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
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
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
                                    text: '납기일',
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
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate',
                                                emptyText: 'To',
                                                width: 130,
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
                                    text: '검색어',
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
                                                itemId: 'serchCustName',
                                                emptyText: '거래처통합검색',
                                                autoEl: {
                                                    'data-qtip': '거래처통합검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            // {
                                            //     xtype: 'textfield',
                                            //     itemId: 'SearchItem',
                                            //     emptyText: '품목통합검색', // 품목코드
                                            //     autoEl: {
                                            //         'data-qtip': '품목통합검색',
                                            //     },
                                            //     enableKeyEvents: true,
                                            // },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchItemCode',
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
                                                itemId: 'SearchMaterialSpec',
                                                emptyText: '규격',
                                                autoEl: {
                                                    'data-qtip': '규격',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tfSaleManCode',
                                                emptyText: '영업담당자',
                                                autoEl: {
                                                    'data-qtip': '영업담당자',
                                                },
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchConsignee',
                                                emptyText: '해외 COnsignee',
                                                autoEl: {
                                                    'data-qtip': '해외 COnsignee',
                                                },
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
                                                xtype: 'textfield',
                                                itemId: 'serchShipOrderNo',
                                                emptyText: '출고의뢰번호',
                                                autoEl: {
                                                    'data-qtip': '출고의뢰번호',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchShippingNo',
                                                emptyText: '대기창고처리번호',
                                                autoEl: {
                                                    'data-qtip': '대기창고처리번호',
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
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboPlant',
                                                emptyText: '사업장',
                                                autoEl: {
                                                    'data-qtip': '사업장',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboOrderGbn2',
                                                emptyText: '수주구분',
                                                autoEl: {
                                                    'data-qtip': '수주구분',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_OrderGbn}',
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
            xtype: 'gridpanel',
            itemId: 'grid_ProdShipment',
            flex: 1,
            scrollable: true,
            bind: {
                store: '{storeProdShipment}',
            },
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
            },
            tbar: [
                '->',
                {
                    xtype: 'button',
                    itemId: 'BtnView',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    text: replaceLocale('조회'),
                    handler: 'onView',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    dataIndex: 'SHIPPING_NO',
                    align: 'center',
                    width: 110,
                    text: '대기창고처리번호',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'SHIPPING_DATE',
                    text: '이동일',
                    width: 90,
                },
                {
                    dataIndex: 'SHIPPLAN_SEQ',
                    align: 'center',
                    text: '출고의뢰번호',
                    width: 110,
                },
                {
                    dataIndex: 'ORDER_NO',
                    align: 'center',
                    text: '수주번호',
                    width: 100,
                },
                {
                    dataIndex: 'ORDER_GBN_NAME',
                    align: 'center',
                    text: '구분',
                    width: 70,
                },
                {
                    dataIndex: 'STATUS_GBN_NAME',
                    align: 'center',
                    text: '상태',
                    width: 60,
                },
                {
                    dataIndex: 'CUST_ORDER_NO',
                    text: '고객발주번호',
                    width: 110,
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    text: '거래처',
                    width: 150,
                },
                {
                    dataIndex: 'CONSIGNEE_NAME',
                    text: 'Consignee',
                    width: 150,
                },
                {
                    dataIndex: 'ITEM_CODE',
                    align: 'center',
                    text: '품목코드',
                    width: 80,
                },
                {
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    width: 180,
                },
                {
                    dataIndex: 'MATERIAL_SPEC',
                    align: 'center',
                    text: '규격',
                    width: 100,
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'DIVIDED',
                    text: 'K/D',
                    disabled: true,
                },
                {
                    dataIndex: 'CNT',
                    align: 'center',
                    text: 'K/D정보',
                    width: 80,
                    renderer: function (value, meta, record) {
                        if (value == '미설정') {
                            value = '';
                        } else if (value == '설정됨') {
                            meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
                        }
                        return value;
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_QTY',
                    format: '0,000',
                    text: '수주량',
                    width: 100,
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_QTY',
                    format: '0,000',
                    text: '출고량',
                    width: 100,
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'DELIVERY_DATE',
                    text: '납기일',
                },
                {
                    dataIndex: 'BIGO',
                    text: '참조사항',
                    width: 100,
                },
                {
                    dataIndex: 'PLANT_NAME',
                    align: 'center',
                    text: '사업장',
                    width: 80,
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
