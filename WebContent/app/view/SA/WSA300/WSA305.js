/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적서 작성
 * 파  일  명 : WSA305
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.26
 * 테  이  블 : TSA301, TSA302
 * 참조 테이블: TIN114, TCO403
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적서 작성 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA300.WSA305', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA305',

    controller: 'WSA305',
    viewModel: {
        type: 'WSA305',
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
                                    text: '작성일',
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
                                    itemId: 'btn_SearchDate02',
                                    dfLink: 'df_Search02',
                                    text: '제출일',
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
                                                // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate',
                                                emptyText: 'To',
                                                width: 130,
                                                // value: new Date()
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
                                                emptyText: '거래처통합검색',
                                                autoEl: {
                                                    'data-qtip': '거래처통합검색',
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
                                    itemId: 'btn_OptionAllReset',
                                    text: replaceLocale('옵션 초기화'),
                                    iconCls: 'fas fa-sync',
                                    // hidden: true,
                                    ui: 'btnCls_other3',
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
            flex: 1,
            layout: {
                type: 'border',
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'gridEstimateInfor',
                    width: 360,
                    region: 'west',
                    split: true,
                    bind: {
                        store: '{storeEstimateInfor}',
                    },
                    selModel: 'cellmodel',
                    //columnLines: true,
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                        overItemCls: 'row-over-color-none',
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
                    columns: [
                        {
                            xtype: 'rownumberer',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'ESTIMATE_NO',
                            width: 120,
                            text: replaceLocale('견적번호'),
                            renderer: function (value, meta, record) {
                                meta.tdCls = 'fontImpotantCls';
                                return value;
                            },
                        },
                        {
                            dataIndex: 'ESTIMATE_HISTNO',
                            hidden: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            align: 'left',
                            dataIndex: 'CUSTOMER_NAME',
                            width: 200,
                            text: replaceLocale('거래처'),
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            dataIndex: 'ESTIMATE_DATE',
                            width: 90,
                            text: replaceLocale('등록일'),
                            editor: null,
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            dataIndex: 'EST_APP_DATE',
                            width: 90,
                            text: replaceLocale('견적일'),
                            editor: null,
                        },
                        {
                            dataIndex: 'SALE_CHARGE_NAME',
                            align: 'center',
                            text: replaceLocale('견적담당자'),
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('견적금액'),
                            dataIndex: 'ESTIMATE_AMOUNT',
                            editor: null,
                        },
                        {
                            dataIndex: 'CUST_CHARGE',
                            hidden: true,
                        },
                        {
                            dataIndex: 'EMPLOYEE_NAME_FULL',
                            hidden: true,
                        },
                    ],
                },
                {
                    flex: 1,
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    region: 'center',
                    scrollable: true,
                    items: [
                        {
                            xtype: 'form',
                            itemId: 'formMain',
                            title: replaceLocale('견적서 등록및 변경'),
                            minWidth: 1200,
                            bodyPadding: 5,
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'ESTIMATE_NO',
                                                            itemId: 'ESTIMATE_NO',
                                                            fieldLabel: replaceLocale('견적번호'),
                                                            flex: 1,
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            readOnly: true,
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'ESTIMATE_HISTNO',
                                                            itemId: 'ESTIMATE_HISTNO',
                                                            hidden: true,
                                                            value: '1', // 기본값 1로 셋팅
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'combobox',
                                                            name: 'PLANT_CODE',
                                                            itemId: 'PLANT_CODE',
                                                            fieldLabel: replaceLocale('사업장'),
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            readOnly: true,
                                                            flex: 1,
                                                            queryMode: 'local',
                                                            displayField: 'CODE_NAME',
                                                            valueField: 'CODE_ID',
                                                            bind: {
                                                                store: '{cboStorePlantCode}',
                                                            },
                                                            emptyText: replaceLocale(''),
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'checkboxfield',
                                                            name: 'CONFORM',
                                                            itemId: 'cbfConform',
                                                            boxLabel: replaceLocale('결재란 포함'),
                                                            // flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'datefield',
                                                            name: 'ESTIMATE_DATE',
                                                            fieldLabel: replaceLocale('견적작성일'),
                                                            flex: 1,
                                                            value: new Date(),
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            readOnly: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'datefield',
                                                            name: 'EST_APP_DATE',
                                                            fieldLabel: replaceLocale('견적제출일'),
                                                            flex: 1,
                                                            value: new Date(),
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'checkboxfield',
                                                            name: 'ENG_VERSION',
                                                            itemId: 'cbfEngVersion',
                                                            boxLabel: replaceLocale('영문 버전'),
                                                            // flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'SALE_CHARGE_NAME', //SALE_CHARGE_NAME
                                                            itemId: 'SALE_CHARGE_NAME',
                                                            fieldLabel: replaceLocale('담당자'),
                                                            flex: 1,
                                                            beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                                            triggers: {
                                                                search: {
                                                                    cls: 'x-form-search-trigger',
                                                                    hideOnReadOnly: false,
                                                                    handler: 'onOpenWindow',
                                                                },
                                                            },
                                                            allowBlank: false,
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'SALE_CHARGE',
                                                            itemId: 'SALE_CHARGE',
                                                            hidden: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'E_MAIL',
                                                            itemId: 'E_MAIL',
                                                            flex: 2,
                                                            fieldLabel: replaceLocale('E-MAIL'),
                                                            vtype: 'email', // 이메일 형식 검증
                                                            vtypeText: '올바른 이메일 주소를 입력하세요 (예: example@domain.com)',
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'SALE_CHARGE_HP',
                                                            itemId: 'SALE_CHARGE_HP',
                                                            fieldLabel: replaceLocale('견적담당자HP'),
                                                            // beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                                            flex: 1,
                                                            // allowBlank: false,
                                                            maskRe: /[0-9\-]/, // 숫자와 하이픈만 입력 가능
                                                            regex: /^01[016789]-\d{3,4}-\d{4}$/, // 형식 검증 (010-1234-5678)
                                                            regexText: '올바른 휴대폰 번호를 입력하세요 (예: 010-1234-5678)',
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'CUSTOMER_NAME',
                                                            itemId: 'CUSTOMER_NAME',
                                                            fieldLabel: replaceLocale('거래처'), // 돋보기
                                                            beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                                            flex: 1,
                                                            triggers: {
                                                                search: {
                                                                    cls: 'x-form-search-trigger',
                                                                    hideOnReadOnly: false,
                                                                    handler: 'onOpenWindow',
                                                                },
                                                            },
                                                            allowBlank: false,
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'CUSTOMER_CODE',
                                                            itemId: 'CUSTOMER_CODE',
                                                            hidden: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'CUST_CHARGE',
                                                            itemId: 'CUST_CHARGE',
                                                            flex: 1,
                                                            fieldLabel: replaceLocale('참조'),
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'combo',
                                                            name: 'INCOTERMS',
                                                            itemId: 'INCOTERMS',
                                                            fieldLabel: replaceLocale('Incoterms'),
                                                            flex: 1,
                                                            queryMode: 'local',
                                                            displayField: 'CODE_NAME',
                                                            valueField: 'CODE_ID',
                                                            bind: {
                                                                store: '{cboStoreIncoterms}',
                                                            },
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'PAY_METHOD',
                                                            itemId: 'PAY_METHOD',
                                                            fieldLabel: replaceLocale('결제조건'),
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'VALID_TERM',
                                                            itemId: 'VALID_TERM',
                                                            flex: 1,
                                                            fieldLabel: replaceLocale('견적유효기간'),
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'combo',
                                                            name: 'CURRENCY_CODE',
                                                            itemId: 'CURRENCY_CODE',
                                                            fieldLabel: replaceLocale('화폐단위'),
                                                            flex: 1,
                                                            queryMode: 'local',
                                                            displayField: 'CODE_NAME',
                                                            valueField: 'CODE_ID',
                                                            bind: {
                                                                store: '{cboStoreCurrencyCode}',
                                                            },
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 3,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textareafield',
                                                            name: 'BIGO',
                                                            flex: 1,
                                                            fieldLabel: replaceLocale('비고'),
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            flex: 1,
                                            layout: {
                                                type: 'hbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'ESTIMATE_AMT',
                                                            itemId: 'ESTIMATE_AMT',
                                                            fieldLabel: replaceLocale('공급가액'),
                                                            flex: 1,
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            decimalPrecision: 0,
                                                            readOnly: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'VAT_AMT',
                                                            itemId: 'VAT_AMT',
                                                            fieldLabel: replaceLocale('부가세액'),
                                                            flex: 1,
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            decimalPrecision: 0,
                                                            readOnly: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'TOTAL_AMT',
                                                            itemId: 'TOTAL_AMT',
                                                            fieldLabel: replaceLocale('견적총액'),
                                                            flex: 1,
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            decimalPrecision: 0,
                                                            readOnly: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 2,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    defaults: {
                                                        margin: '0 10 0 0',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'checkboxfield',
                                                            name: 'VAT_INC_FLAG',
                                                            itemId: 'cfVatIncFlag',
                                                            boxLabel: replaceLocale('부가세 포함'),
                                                            flex: 1,
                                                        },
                                                        {
                                                            xtype: 'checkboxfield',
                                                            name: 'FOR_FLAG',
                                                            itemId: 'cfForFlag',
                                                            boxLabel: replaceLocale('외화여부'),
                                                            flex: 1,
                                                            // hidden: true,
                                                        },
                                                        {
                                                            xtype: 'checkboxfield',
                                                            name: 'TOTAL_AMT_FLAG',
                                                            itemId: 'cfTotalAmtFlag',
                                                            boxLabel: replaceLocale('합계금액 포함'),
                                                            flex: 1,
                                                            // hidden: true,
                                                        },
                                                    ],
                                                },
                                                // {
                                                //     xtype: 'fieldcontainer',
                                                //     flex: 1,
                                                //     layout: {
                                                //         type: 'hbox',
                                                //         align: 'stretch',
                                                //     },
                                                //     defaults: {
                                                //         margin: '0 10 0 0',
                                                //     },
                                                // },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            title: replaceLocale('품목 추가'),
                            itemId: 'gridMaterial',
                            flex: 1,
                            margin: '10 0 0 0',
                            bind: {
                                store: '{storeMaterial}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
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
                            tools: [
                                {
                                    xtype: 'button',
                                    text: replaceLocale('행추가'),
                                    handler: 'onAddMaterial',
                                    ui: 'btnCls_other2',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'SELECT',
                                    text: replaceLocale('삭제'),
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();

                                            if (record.crudState == 'C') {
                                                if (
                                                    !record.get('ITEM_NAME') ||
                                                    !record.get('ESTIMATE_QTY') ||
                                                    !record.get('ESTIMATE_UPRICE') ||
                                                    !record.get('ESTIMATE_AMOUNT')
                                                ) {
                                                    store.remove(record);
                                                }
                                            }
                                        },
                                    },
                                },
                                {
                                    text: replaceLocale('품목코드'),
                                    dataIndex: 'ITEM_CODE',
                                    width: 80,
                                    align: 'center',
                                    renderer: function (value, meta, record) {
                                        meta.tdCls = 'fontImpotantCls';
                                        return value;
                                    },
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                },
                                {
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('품목명'),
                                    dataIndex: 'ITEM_NAME',
                                    width: 200,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        enableKeyEvents: true,
                                        selectOnFocus: true,
                                        editable: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onSearchMaterial',
                                            },
                                        },
                                        // listeners: {
                                        //     keyup: 'onKeyUpMaterial',
                                        //     change: function (field, value) {
                                        //         if (field.getValue().length == 0) {
                                        //             field.setCodeValue('');
                                        //         }
                                        //     }
                                        // }
                                    },
                                },
                                {
                                    text: replaceLocale('규격'),
                                    dataIndex: 'ITEM_SPEC',
                                    cls: 'editColumnCls',
                                    width: 200,
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                },
                                {
                                    text: replaceLocale('단위'),
                                    dataIndex: 'ITEM_UNIT', //UNIT
                                    cls: 'editColumnCls',
                                    align: 'center',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_NAME', //단위명으로 저장하기 위해서
                                        editable: false,
                                        //allowBlank: false,
                                        bind: {
                                            store: '{cboStoreItemUnit}',
                                        },
                                    },
                                    // renderer: 'onRenderer_ItemUnit',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('견적수량'),
                                    dataIndex: 'ESTIMATE_QTY',
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: replaceLocale('표준단가'),
                                    dataIndex: 'STANDARD_PRICE',
                                    editor: null,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('견적단가'),
                                    dataIndex: 'ESTIMATE_UPRICE',
                                    format: '#,###.###', //최대 소수점 3자리
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('견적금액'),
                                    dataIndex: 'ESTIMATE_AMOUNT',
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: replaceLocale('비고'),
                                    dataIndex: 'BIGO',
                                    width: 150,
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            xtype: 'fieldcontainer',
            layout: 'hbox',
            hidden: true,
            items: [
                {
                    xtype: 'component',
                    html:
                        '<form id="viewerForm_WSA305">' +
                        '<input name="FACTORY_CODE">' +
                        '<input name="ESTIMATE_DATE_FROM">' +
                        '<input name="ESTIMATE_DATE_TO">' +
                        '<input name="EST_APP_DATE_FROM">' +
                        '<input name="EST_APP_DATE_TO">' +
                        '<input name="CUSTOMER_NAME">' +
                        '<input name="ESTIMATE_NO">' +
                        '<input name="ESTIMATE_HISTNO">' +
                        '<input name="CONFORM">' +
                        '<input name="VAT_INC_FLAG">' +
                        '<input name="TOTAL_AMT">' +
                        '<input name="ENG_VERSION">' +
                        '<input name="TOTAL_AMT_FLAG">' +
                        '</form>',
                },
            ],
        },
    ],
});
