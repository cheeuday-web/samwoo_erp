/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주등록
 * 파  일  명 : WSA311_VW.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2019.09.06
 *       - 수정자   : 김기형
 *       - 수정내역 : 화면 UI 변경
 *    3. 2019.09.24
 *       - 수정자   : 김기형
 *       - 수정내역 : 조회조건 인터페이스 변경
 *    4. 2024.12.17
 *       - 수정자   : 김유진
 *       - 수정내역 : 컬럼 추가

 * 설      명 : 수주등록 화면 
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA310.WSA311_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA311_VW',

    controller: 'WSA311',
    viewModel: 'WSA311',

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
                                    text: '수주일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                text: '기본',
                                                gubun: '00',
                                                handler: 'onBtn_Menu_Click',
                                            },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            {
                                                text: '1개월',
                                                gubun: '03',
                                                handler: 'onBtn_Menu_Click',
                                            },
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
                                    text: '납기일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                text: '기본',
                                                gubun: '00',
                                                handler: 'onBtn_Menu_Click',
                                            },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            {
                                                text: '1개월',
                                                gubun: '03',
                                                handler: 'onBtn_Menu_Click',
                                            },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_ToDate',
                                                emptyText: 'From',
                                                padding: '5 0',
                                                width: 130,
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
                                    itemId: 'btn_SearchDate03',
                                    dfLink: 'df_Search03',
                                    text: '반입일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    hidden: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                text: '기본',
                                                gubun: '00',
                                                handler: 'onBtn_Menu_Click',
                                            },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            {
                                                text: '1개월',
                                                gubun: '03',
                                                handler: 'onBtn_Menu_Click',
                                            },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search03_ToDate',
                                                emptyText: 'To',
                                                padding: '5 0',
                                                width: 130,
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search03_FromDate',
                                                emptyText: 'From',
                                                format: 'Y/m/d',
                                                width: 130,
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply3',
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
                                                xtype: 'textfield',
                                                itemId: 'serchSaleCustName',
                                                emptyText: '품목통합검색',
                                                autoEl: {
                                                    'data-qtip': '품목통합검색',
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
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_OrderGubun1',
                                                emptyText: '수주구분(대)',
                                                autoEl: {
                                                    'data-qtip': '수주구분(대)',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_GBN4}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                filterPickList: true,
                                                editable: true,
                                                hidden: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_OrderGubun2',
                                                emptyText: '수주구분(중)',
                                                autoEl: {
                                                    'data-qtip': '수주구분(중)',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_GBN5}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                filterPickList: true,
                                                editable: true,
                                                hidden: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_OrderGubun3',
                                                emptyText: '수주구분(소)',
                                                autoEl: {
                                                    'data-qtip': '수주구분(소)',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_GBN6}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                filterPickList: true,
                                                editable: true,
                                                hidden: true,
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
                                                xtype: 'combobox',
                                                itemId: 'cf_Expansion',
                                                emptyText: '확장여부',
                                                autoEl: {
                                                    'data-qtip': '확장여부',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_Expansion}',
                                                },
                                                value: false,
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
                    xtype: 'grid',
                    itemId: 'mainGrid',
                    region: 'west',
                    width: 360,
                    split: true,
                    excelTitle: '수주전체현황',
                    bind: {
                        store: '{gridStore_MainList}',
                    },
                    selModel: 'cellmodel',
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
                    columns: [
                        {
                            xtype: 'rownumberer',
                        },
                        {
                            xtype: 'checkcolumn',
                            width: 50,
                            dataIndex: 'PRINT_CHECK',
                            text: '인쇄',
                            hidden: true,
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
                            align: 'left',
                            dataIndex: 'M_CUSTOMER_NAME',
                            width: 200,
                            text: '거래처',
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'M_ORDER_DATE',
                            text: '수주일자',
                        },
                        {
                            align: 'center',
                            dataIndex: 'M_SALE_CHARGE_NAME',
                            width: 100,
                            text: '영업담당',
                        },
                        {
                            dataIndex: 'M_DEL_CUST_NAME',
                            width: 200,
                            text: '납품처',
                            hidden: true,
                        },
                    ],
                },
                // form 수주등록 및 변경
                {
                    flex: 1,
                    region: 'center',
                    scrollable: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    bodyPadding: '5 5 0 5',
                    items: [
                        {
                            xtype: 'form',
                            itemId: 'formMain',
                            minWidth: 1200,
                            //trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                            items: [
                                {
                                    xtype: 'fieldset',
                                    title: '수주 등록 및 변경',
                                    collapsible: true,
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '수주번호',
                                                    name: 'M_ORDER_NO',
                                                    itemId: 'regOrderNo',
                                                    readOnly: true,
                                                    //allowBlank: false,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '영업담당',
                                                    name: 'M_SALE_CHARGE_NAME',
                                                    itemId: 'regChargeName',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    enableKeyEvents: true,
                                                    allowBlank: false,
                                                    triggers: {
                                                        search: {
                                                            cls: 'x-form-search-trigger',
                                                            hideOnReadOnly: false,
                                                            handler: 'onOpenWindow',
                                                        },
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: false,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '영업담당코드',
                                                    itemId: 'regChargeCode',
                                                    name: 'M_SALE_CHARGE',
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '영업담당부서코드',
                                                    itemId: 'regDeptCode',
                                                    name: 'M_SALE_CHARGE_DEPT',
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '사업장',
                                                    itemId: 'cboRegPlant',
                                                    name: 'PLANT_CODE',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    allowBlank: false,
                                                    bind: {
                                                        store: '{storeCombo_Plant}',
                                                    },
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '수주구분',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    itemId: 'cboOrderGbn',
                                                    name: 'M_ORDER_GBN',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    editable: false,
                                                    allowBlank: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{cboStoreOrderGbn}',
                                                    },
                                                    value: '1',
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            text: replaceLocale('생산 CPPA'),
                                                            ui: 'btnCls_other2',
                                                            handler: 'onOpenWindowCAPA',
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            hidden: true,
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'combobox',
                                                    itemId: 'cbo_ORDER_GUBUN1',
                                                    name: 'ORDER_GUBUN1',
                                                    fieldLabel: '수주구분(대)',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{cboStore_GBN1}',
                                                    },
                                                    value: '001',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    //allowBlank: false,
                                                    forceSelection: true,
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'ORDER_GUBUN2',
                                                    fieldLabel: '수주구분(중)',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{cboStore_GBN2}',
                                                    },
                                                    value: '002',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    //allowBlank: false,
                                                    forceSelection: true,
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'ORDER_GUBUN3',
                                                    itemId: 'cbo_ORDER_GUBUN3',
                                                    fieldLabel: '수주구분(소)',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{cboStore_GBN3}',
                                                    },
                                                    value: '002',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    //allowBlank: false,
                                                    forceSelection: true,
                                                },
                                                // {
                                                // 	xtype: 'combobox',
                                                // 	fieldLabel: '수주구분',
                                                // 	beforeLabelTextTpl: [
                                                // 		'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                // 	],
                                                // 	itemId: 'cboOrderGbn',
                                                // 	name: 'M_ORDER_GBN',
                                                // 	readOnlyCls: 'fieldReadOnlyCls',
                                                // 	editable: false,
                                                // 	allowBlank: false,
                                                // 	queryMode: 'local',
                                                // 	displayField: 'CODE_NAME',
                                                // 	valueField: 'CODE_ID',
                                                // 	bind: {
                                                // 		store: '{storeCombo_OrderGbn}'
                                                // 	},
                                                // 	value: '1'
                                                // }
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'datefield',
                                                    fieldLabel: '수주일',
                                                    format: 'Y/m/d',
                                                    name: 'M_ORDER_DATE',
                                                    itemId: 'dtOrderDate',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    editable: false,
                                                    allowBlank: false,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    value: new Date(),
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    name: 'PO_DATE',
                                                    fieldLabel: 'PO일자',
                                                    format: 'Y/m/d',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    name: 'M_CUST_ORDER_NO',
                                                    fieldLabel: 'PO/No',
                                                },
                                                {
                                                    xtype: 'checkboxfield',
                                                    boxLabel: replaceLocale('PDF 출력'),
                                                    itemId: 'checkPdf',
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    fieldLabel: '납기일',
                                                    name: 'M_DELIVERY_DATE',
                                                    itemId: 'dtDeliveryDate',
                                                    format: 'Y/m/d',
                                                    editable: false,
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '거래처',
                                                    itemId: 'regCustName',
                                                    name: 'M_CUSTOMER_NAME',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    enableKeyEvents: true,
                                                    allowBlank: false,
                                                    triggers: {
                                                        search: {
                                                            cls: 'x-form-search-trigger',
                                                            hideOnReadOnly: false,
                                                            handler: 'onOpenWindow',
                                                        },
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: true,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '수주처 코드',
                                                    itemId: 'regCustCode',
                                                    name: 'M_CUSTOMER_CODE',
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '납품처',
                                                    itemId: 'regDelCustName',
                                                    name: 'M_DEL_CUST_NAME',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    // allowBlank: false,
                                                    enableKeyEvents: true,
                                                    triggers: {
                                                        search: {
                                                            cls: 'x-form-search-trigger',
                                                            hideOnReadOnly: false,
                                                            handler: 'onOpenWindow',
                                                        },
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: true,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    hidden: true,
                                                    name: 'M_DEL_CUST_CODE',
                                                    itemId: 'regDelCustCode',
                                                    fieldLabel: '납품처코드',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '출하처',
                                                    name: 'M_OUTPUT_CUST_NAME',
                                                    enableKeyEvents: true,
                                                    // allowBlank: false,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    itemId: 'regOutputCustName',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    triggers: {
                                                        search: {
                                                            cls: 'x-form-search-trigger',
                                                            hideOnReadOnly: false,
                                                            handler: 'onOpenWindow',
                                                        },
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: true,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    hidden: true,
                                                    name: 'M_OUTPUT_CUST_CODE',
                                                    itemId: 'regOutputCustCode',
                                                    fieldLabel: '출하처코드',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '매출처',
                                                    name: 'M_SAL_CUST_NAME',
                                                    itemId: 'regSelCustName',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    enableKeyEvents: true,
                                                    // allowBlank: false,
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    triggers: {
                                                        search: {
                                                            cls: 'x-form-search-trigger',
                                                            hideOnReadOnly: false,
                                                            handler: 'onOpenWindow',
                                                        },
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: true,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    hidden: true,
                                                    name: 'M_SAL_CUST_CODE',
                                                    itemId: 'regSelCustCode',
                                                    fieldLabel: '매출처코드',
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '담당자명',
                                                    name: 'M_CUST_CHARGE_NAME',
                                                    itemId: 'regCustChargeName',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '전화번호',
                                                    name: 'M_CUST_CHARGE_TEL_NO',
                                                    itemId: 'regChargeTelNo',
                                                    maskRe: /[0-9\-]/, // 숫자와 하이픈만 입력 가능
                                                    regex: /^\d{2,3}-\d{3,4}-\d{4}$/, // 형식 검증 (02-123-4567)
                                                    regexText: '올바른 전화번호를 입력하세요 (예: 02-123-4567)',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '핸드폰',
                                                    name: 'M_CUST_CHARGE_MP_NO',
                                                    itemId: 'regChargeMPNo',

                                                    maskRe: /[0-9\-]/, // 숫자와 하이픈만 입력 가능
                                                    regex: /^01[016789]-\d{3,4}-\d{4}$/, // 형식 검증 (010-1234-5678)
                                                    regexText: '올바른 휴대폰 번호를 입력하세요 (예: 010-1234-5678)',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: '메모',
                                                    name: 'M_CUST_CHARGE_MEMO',
                                                    itemId: 'regChargeMemo',
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '배송방법',
                                                    // beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                                    itemId: 'cboShipGbn',
                                                    name: 'M_SHIP_GBN',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    editable: false,
                                                    // allowBlank: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{storeCombo_ShipGbn}',
                                                    },
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '접수방법',
                                                    itemId: 'cboOrderMethod',
                                                    name: 'ORDER_FILE_TYPE',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    editable: false,
                                                    allowBlank: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    value: '001',
                                                    bind: {
                                                        store: '{storeCombo_OrderMethod}',
                                                    },
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    name: 'OPMAN_NAME',
                                                    itemId: 'OPMAN_NAME',
                                                    fieldLabel: '작성자',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    name: 'OPTIME',
                                                    fieldLabel: replaceLocale('작성일시'),
                                                    format: 'Y/m/d H:i',
                                                    value: new Date(),
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    readOnly: true,
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'textarea',
                                                    name: 'M_BIGO',
                                                    width: 1060,
                                                    height: 50,
                                                    fieldLabel: '비고',
                                                    allowBlank: true,
                                                },
                                            ],
                                        },
                                        // {
                                        // 	xtype: 'panel',
                                        // 	flex: 1,
                                        // 	bodyPadding: '0 10',
                                        // 	layout: {
                                        // 		type: 'vbox',
                                        // 		align: 'middle',
                                        // 		pack: 'middle'
                                        // 	},
                                        // 	items: [
                                        // 		{
                                        // 			xtype: 'image',
                                        // 			itemId: 'image_User',
                                        // 			style: 'border-radius:50%; border:5px solid #fff; box-shadow:0px 2px 2px rgba(0, 0, 0, 0.2);',
                                        // 			width: 110,
                                        // 			height: 110,
                                        // 			src: 'resources/images/user.png'
                                        // 		},
                                        // 		{
                                        // 			xtype: 'panel',
                                        // 			itemId: 'panel_UserInfo',
                                        // 			height: '100%',
                                        // 			bodyPadding: '10 0 0 15',
                                        // 			bodyStyle: 'background:rgba(0,0,0,0);',
                                        // 			layout: {
                                        // 				type: 'vbox',
                                        // 				align: 'stretch'
                                        // 			}
                                        // 		}
                                        // 	]
                                        // }
                                    ],
                                },
                                {
                                    xtype: 'fieldset',
                                    title: '부가정보',
                                    collapsible: true,
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            hidden: true,
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'datefield',
                                                    itemId: 'df_SHIPMENT_DATE',
                                                    name: 'SHIPMENT_DATE',
                                                    fieldLabel: '선적일',
                                                    format: 'Y/m/d',
                                                    altFormats: 'Ymd',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    value: new Date(),
                                                    maxValue: new Date(),
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    itemId: 'df_SHIPPING_PLAN_DATE',
                                                    name: 'SHIPPING_PLAN_DATE',
                                                    fieldLabel: '환율적용일',
                                                    format: 'Y/m/d',
                                                    altFormats: 'Ymd',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    value: new Date(),
                                                    maxValue: new Date(),
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    fieldLabel: '외화통화',
                                                    itemId: 'cboCurrency',
                                                    name: 'CURRENCY_CODE',
                                                    editable: false,
                                                    queryMode: 'local',
                                                    displayField: 'CURRENCY_NAME',
                                                    valueField: 'CURRENCY_CODE',
                                                    bind: {
                                                        store: '{storeCombo_Currency}',
                                                    },
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    triggers: {
                                                        clear: {
                                                            cls: 'x-form-clear-trigger',
                                                            hidden: true,
                                                            hideOnReadOnly: true,
                                                            handler: 'onClearTrigger',
                                                        },
                                                    },
                                                },
                                                {
                                                    xtype: 'numberfield',
                                                    fieldLabel: '환율',
                                                    itemId: 'nf_CURRENCY_RATE',
                                                    name: 'CURRENCY_RATE',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    fieldStyle: 'text-align:right;',
                                                },
                                                {
                                                    xtype: 'displayfield',
                                                    itemId: 'df_Currency',
                                                    value: '<font color="#FF696A"><i class="fa fa-info-circle" aria-hidden="true"></i> 선적일의 한국수출입은행 고시 환율을 실시간으로 취득한 결과입니다.</font>',
                                                    margin: '0 0 -8 25',
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'combo',
                                                    fieldLabel: '계산서구분',
                                                    itemId: 'cboVatGbn',
                                                    name: 'M_VAT_GBN',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    editable: false,
                                                    allowBlank: false,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{storeCombo_VatGbn}',
                                                    },
                                                    value: '0',
                                                },
                                                {
                                                    xtype: 'combo',
                                                    fieldLabel: '부가세여부',
                                                    itemId: 'cboVatInFlag',
                                                    name: 'M_VAT_INC_FLAG',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    editable: false,
                                                    allowBlank: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    // readOnlyCls: 'fieldReadOnlyCls',
                                                    bind: {
                                                        store: '{storeCombo_VatInFlag}',
                                                    },
                                                    value: '1',
                                                },
                                                {
                                                    xtype: 'combo',
                                                    fieldLabel: '부가세구분',
                                                    itemId: 'cboVatFlag',
                                                    name: 'M_VAT_FLAG',
                                                    beforeLabelTextTpl: [
                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                    ],
                                                    editable: false,
                                                    allowBlank: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    // readOnlyCls: 'fieldReadOnlyCls',
                                                    bind: {
                                                        store: '{storeCombo_VatFlag}',
                                                    },
                                                    value: '1',
                                                },
                                                {
                                                    xtype: 'combo',
                                                    fieldLabel: replaceLocale('영업정보-업종'),
                                                    itemId: 'cboCustItemCode',
                                                    name: 'CUST_ITEM_CODE',
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{cboStoreCustItemcode}',
                                                    },
                                                    listeners: {
                                                        focus: 'onBeforeQuery_CUST_ITEM_CODE',
                                                    },
                                                },
                                                {
                                                    xtype: 'button',
                                                    text: replaceLocale('설정'),
                                                    margin: '0 0 0 5',
                                                    ui: 'btnCls_other2',
                                                    handler: 'onSettingCustItem',
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 10 0 0',
                                            },
                                            items: [
                                                {
                                                    xtype: 'numberfield',
                                                    fieldLabel: '공급가액',
                                                    labelStyle: 'font-weight:bold;color:blue;',
                                                    name: 'M_ORDER_AMOUNT',
                                                    fieldStyle: 'text-align:right;border-color:red;',
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    decimalPrecision: 0,
                                                },
                                                {
                                                    xtype: 'numberfield',
                                                    labelStyle: 'font-weight:bold;color:red;',
                                                    fieldLabel: '부가세액',
                                                    name: 'M_VAT_AMOUNT',
                                                    selectOnFocus: true,
                                                    fieldStyle: 'text-align:right;',
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    decimalPrecision: 0,
                                                },
                                                {
                                                    xtype: 'numberfield',
                                                    fieldLabel: '합계액',
                                                    name: 'M_TOTAL_AMOUNT',
                                                    fieldStyle: 'text-align:right;',
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    decimalPrecision: 0,
                                                },
                                                {
                                                    xtype: 'numberfield',
                                                    fieldLabel: '미수잔액',
                                                    itemId: 'misuAmt',
                                                    name: 'MISU_AMT',
                                                    fieldStyle: 'text-align:right;',
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: 'tabpanel',
                            itemId: 'tabpanel_Main',
                            flex: 1,
                            minHeight: 300,
                            activeTab: 0,
                            items: [
                                {
                                    xtype: 'grid',
                                    title: '수주별 품목정보',
                                    excelTitle: '수주세부현황',
                                    itemId: 'detailGrid',
                                    flex: 1,
                                    bind: {
                                        store: '{gridStore_DetailList}',
                                    },
                                    selModel: 'cellmodel',
                                    columnLines: true,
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
                                    tbar: [
                                        {
                                            xtype: 'textfield',
                                            itemId: 'txtCustItemCode',
                                            fieldLabel: '거래처품목코드',
                                            emptyText: '코드입력후 엔터치면 품목이 추가됩니다',
                                            labelAlign: 'right',
                                            labelWidth: 90,
                                            flex: 1,
                                            enableKeyEvents: true,
                                            hidden: true,
                                            labelSeparator: ' ',
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'dfDeliveryDate',
                                            name: 'DELIVERY_DATE',
                                            fieldLabel: '납기일',
                                            listeners: {
                                                afterrender: function (value) {
                                                    var now = new Date();
                                                    this.setValue(now);
                                                },
                                            },
                                            margin: '0 5 0 0',
                                        },
                                        {
                                            xtype: 'textfield',
                                            itemId: 'tf_WareCode',
                                            fieldLabel: '창고',
                                            inputType: 'search',
                                            // editable: false,
                                            triggers: {
                                                search: {
                                                    cls: 'x-form-search-trigger',
                                                    hideOnReadOnly: false,
                                                    handler: 'onOpenWindow',
                                                },
                                                clear: {
                                                    cls: 'x-form-clear-trigger',
                                                    hidden: true,
                                                    hideOnReadOnly: false,
                                                    handler: 'onClearTrigger',
                                                },
                                            },
                                            margin: '0 5 0 0',
                                        },
                                        {
                                            xtype: 'button',
                                            text: replaceLocale('일괄적용'),
                                            itemId: 'btn_DeliveryDate',
                                            ui: 'btnCls_other2',
                                        },
                                        {
                                            xtype: 'checkboxfield',
                                            boxLabel: replaceLocale(
                                                '<span style ="color:red;">자동 생성된 Sub Ass y 품목 안보이기</span>',
                                            ),
                                            name: 'SUB_ASSY_FLAG',
                                            itemId: 'SUB_ASSY_FLAG',
                                            listeners: {
                                                render: function (cf) {
                                                    cf.setValue('1'); // 기본상태: 체크된 상태
                                                },
                                            },
                                        },
                                        '->',
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_AddMaterial',
                                            text: '품목추가',
                                            ui: 'btnCls_other2',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_StockInfor',
                                            text: '자재재고현황',
                                            ui: 'btnCls_other2',
                                            hidden: true,
                                        },
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            text: 'No',
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            text: replaceLocale('선택'),
                                            headerCheckbox: true,
                                            dataIndex: 'SELECT',
                                        },
                                        {
                                            dataIndex: 'ITEM_KIND_NAME1',
                                            align: 'center',
                                            text: '대분류',
                                            width: 90,
                                        },
                                        {
                                            dataIndex: 'MATERIAL_CODE',
                                            align: 'center',
                                            text: '품목코드',
                                            width: 90,
                                            renderer: function (value, meta, record) {
                                                meta.tdCls = 'fontImpotantCls';
                                                return value;
                                            },
                                            exportStyle: {
                                                width: 140,
                                            },
                                        },
                                        {
                                            dataIndex: 'MATERIAL_NAME',
                                            text: '<font color="#FF006C">*</font>품목명',
                                            cls: 'editColumnCls',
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
                                            dataIndex: 'PART_NO',
                                            text: 'Part No',
                                            width: 150,
                                            exportStyle: {
                                                width: 400,
                                            },
                                            hidden: true,
                                        },
                                        {
                                            dataIndex: 'MANUFACTORY',
                                            text: '제조사',
                                            width: 150,
                                            exportStyle: {
                                                width: 140,
                                            },
                                            hidden: true,
                                        },
                                        {
                                            width: 50,
                                            dataIndex: 'UNIT',
                                            text: '단위',
                                            align: 'center',
                                            exportRenderer: true,
                                            renderer: 'onRenderer_Unit',
                                            exportStyle: {
                                                alignment: { horizontal: 'center' },
                                                width: 100,
                                            },
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            text: replaceLocale('K/D'),
                                            dataIndex: 'DIVIDED',
                                        },
                                        {
                                            text: replaceLocale('K/D정보'),
                                            dataIndex: 'CNT',
                                            align: 'center',
                                            width: 70,
                                            renderer: function (value, meta, record) {
                                                if (value === '미설정') {
                                                    // meta.tdStyle = 'border:1px solid red;color:red;';
                                                    value = '';
                                                } else if (value === '설정됨') {
                                                    meta.tdStyle =
                                                        'background-color:#d9d9d9;color:#000;font-weight:bold;';
                                                }
                                                return value;
                                            },
                                        },
                                        {
                                            text: replaceLocale('현재고량(의뢰시점)'),
                                            columns: [
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('CNT'),
                                                    dataIndex: 'NOW_QTY1',
                                                    width: 70,
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        meta.tdCls = 'fontImpotantCls';
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('CAB'),
                                                    dataIndex: 'NOW_QTY2',
                                                    width: 70,
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        meta.tdCls = 'fontImpotantCls';
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('EVC'),
                                                    dataIndex: 'NOW_QTY3',
                                                    width: 70,
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        meta.tdCls = 'fontImpotantCls';
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'ORDER_UNIT_QTY',
                                            text: '<font color="#FF006C">*</font>수주량',
                                            cls: 'editColumnCls',
                                            width: 80,
                                            editor: {
                                                xtype: 'numberfield',
                                                listeners: {
                                                    change: 'onChange_ORDER_UNIT_QTY',
                                                },
                                            },
                                            exportStyle: {
                                                alignment: { horizontal: 'right' },
                                                width: 140,
                                            },
                                            exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                if (parseFloat(value) > 0) {
                                                    value = Ext.util.Format.number(value, '0,000.0');
                                                } else {
                                                    value = '0.0';
                                                }
                                                return value;
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'STD_UPRICE',
                                            text: '표준단가',
                                            editor: null,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'ORDER_PRICE',
                                            text: '수주단가',
                                            cls: 'editColumnCls',
                                            width: 80,
                                            editor: {
                                                xtype: 'numberfield',
                                                decimalPrecision: 0,
                                                renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                    return Ext.util.Format.number(value, '0,000');
                                                },
                                            },
                                            decimalPrecision: 0,
                                            renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                return Ext.util.Format.number(value, '0,000');
                                            },
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'ORDER_AMOUNT',
                                            text: '공급가액',
                                            width: 130,
                                            renderer: function (value) {
                                                if (value === null || value === undefined || value === '') return '';

                                                var num = parseFloat(value);
                                                if (isNaN(num)) return value;

                                                // 값 그대로 + 천단위 콤마만
                                                return Ext.util.Format.number(num, '0,000');
                                            },
                                            editor: {
                                                xtype: 'numberfield',
                                            },
                                            // editor: {
                                            //   xtype: 'numberfield',
                                            //   decimalPrecision: 2,
                                            //   renderer: function (
                                            //     value,
                                            //     meta,
                                            //     record,
                                            //     rowIndex,
                                            //     colIndex,
                                            //     store
                                            //   ) {
                                            //     return Ext.util.Format.number(
                                            //       parseFloat(value).toFixed(2),
                                            //       '0,000.##'
                                            //     );
                                            //   },
                                            // },
                                            // decimalPrecision: 2,
                                            // renderer: function (
                                            //   value,
                                            //   meta,
                                            //   record,
                                            //   rowIndex,
                                            //   colIndex,
                                            //   store
                                            // ) {
                                            //   return Ext.util.Format.number(
                                            //     parseFloat(value).toFixed(2),
                                            //     '0,000.##'
                                            //   );
                                            // },
                                            // editor: null,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'VAT_AMOUNT',
                                            text: '세액',
                                            width: 130,
                                            editor: {
                                                xtype: 'numberfield',
                                                decimalPrecision: 2,
                                                renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                    return Ext.util.Format.number(
                                                        parseFloat(value).toFixed(2),
                                                        '0,000',
                                                    );
                                                },
                                            },
                                            decimalPrecision: 2,
                                            renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                return Ext.util.Format.number(parseFloat(value).toFixed(2), '0,000');
                                            },
                                            editor: null,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'TOTAL_AMOUNT',
                                            text: '합계액',
                                            width: 130,
                                            editor: {
                                                xtype: 'numberfield',
                                                decimalPrecision: 2,
                                                renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                    return Ext.util.Format.number(
                                                        parseFloat(value).toFixed(2),
                                                        '0,000',
                                                    );
                                                },
                                            },
                                            decimalPrecision: 2,
                                            renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                return Ext.util.Format.number(parseFloat(value).toFixed(2), '0,000');
                                            },
                                            editor: null,
                                        },
                                        {
                                            xtype: 'datecolumn',
                                            dataIndex: 'DELIVERY_DATE',
                                            text: '<font color="#FF006C">*</font> 납기일',
                                            cls: 'editColumnCls',
                                            exportRenderer: true,
                                            exportStyle: {
                                                alignment: { horizontal: 'center' },
                                                width: 140,
                                            },
                                        },
                                        {
                                            dataIndex: 'CHANGE_CNT',
                                            text: replaceLocale('변경<br>차수'),
                                            width: 80,
                                        },
                                        {
                                            dataIndex: 'PROD_DEPT_NAME',
                                            text: '<font color="#FF006C">*</font>' + '생산/개발부서',
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'textfield',
                                                itemId: 'PROD_DEPT_NAME',
                                                triggers: {
                                                    search: {
                                                        cls: 'x-form-search-trigger',
                                                        hideOnReadOnly: false,
                                                        handler: 'onOpenWindow',
                                                    },
                                                    clear: {
                                                        cls: 'x-form-clear-trigger',
                                                        hidden: true,
                                                        hideOnReadOnly: false,
                                                        handler: 'onClearTrigger',
                                                    },
                                                },
                                            },
                                        },
                                        {
                                            dataIndex: 'WAREHOUSE_NAME',
                                            text: '<font color="#FF006C">*</font> ' + '창고',
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'textfield',
                                                itemId: 'WAREHOUSE_NAME',
                                                triggers: {
                                                    search: {
                                                        cls: 'x-form-search-trigger',
                                                        hideOnReadOnly: false,
                                                        handler: 'onOpenWindow',
                                                    },
                                                    clear: {
                                                        cls: 'x-form-clear-trigger',
                                                        // hidden: true,
                                                        hideOnReadOnly: false,
                                                        handler: 'onClearTrigger',
                                                    },
                                                },
                                            },
                                        },
                                        {
                                            dataIndex: 'PR',
                                            text: 'PR',
                                            width: 80,
                                            cls: 'editColumnCls',
                                            exportRenderer: true,
                                            editor: {
                                                xtype: 'textfield',
                                                editor: null,
                                            },
                                            exportStyle: {
                                                width: 200,
                                            },
                                            hidden: true,
                                        },
                                        {
                                            dataIndex: 'CUST_ITEM_CODE',
                                            text: '업체품목코드',
                                            width: 100,
                                            cls: 'editColumnCls',
                                            exportRenderer: true,
                                            editor: {
                                                xtype: 'textfield',
                                                editor: null,
                                            },
                                            hidden: true,
                                            exportStyle: {
                                                width: 200,
                                            },
                                        },
                                        // {
                                        // 	xtype: 'gridcolumn',
                                        // 	dataIndex: 'VAT_GBN',
                                        // 	text: '계산서구분',
                                        // 	menuDisabled: true,
                                        // 	editor: {
                                        // 		xtype: 'combo',
                                        // 		queryMode: 'local',
                                        // 		itemId: 'detailVatGbn',
                                        // 		displayField: 'CODE_NAME',
                                        // 		valueField: 'CODE_ID',
                                        // 		editable: false,
                                        // 		allowBlank: false,
                                        // 		bind: {
                                        // 			store: '{storeCombo_VatGbn}'
                                        // 		}
                                        // 	},
                                        // 	renderer: 'onRenderer_VatGbn',
                                        // 	exportRenderer: true
                                        // },
                                        // {
                                        // 	xtype: 'gridcolumn',
                                        // 	dataIndex: 'VAT_INC_FLAG',
                                        // 	text: '부가세<br>포함여부',
                                        // 	width: 70,
                                        // 	menuDisabled: true,
                                        // 	editor: {
                                        // 		xtype: 'combo',
                                        // 		queryMode: 'local',
                                        // 		itemId: 'detailVatInFlag',
                                        // 		displayField: 'CODE_NAME',
                                        // 		valueField: 'CODE_ID',
                                        // 		editable: false,
                                        // 		allowBlank: false,
                                        // 		bind: {
                                        // 			store: '{storeCombo_VatInFlag}'
                                        // 		}
                                        // 	},
                                        // 	renderer: 'onRenderer_VatInFlag',
                                        // 	exportRenderer: true
                                        // },
                                        // {
                                        // 	xtype: 'gridcolumn',
                                        // 	dataIndex: 'VAT_FLAG',
                                        // 	text: '부가세<br>구분',
                                        // 	width: 60,
                                        // 	menuDisabled: true,
                                        // 	editor: {
                                        // 		xtype: 'combo',
                                        // 		queryMode: 'local',
                                        // 		itemId: 'detailVatFlag',
                                        // 		displayField: 'CODE_NAME',
                                        // 		valueField: 'CODE_ID',
                                        // 		editable: false,
                                        // 		allowBlank: false,
                                        // 		bind: {
                                        // 			store: '{storeCombo_VatFlag}'
                                        // 		}
                                        // 	},
                                        // 	renderer: 'onRenderer_VatFlag',
                                        // 	exportRenderer: true
                                        // },
                                        {
                                            dataIndex: 'DEL_CUSTOMER_NAME',
                                            Width: 60,
                                            align: 'center',
                                            text: '납품처', //'<font color="#FF006C">*</font>
                                            // cls: 'editColumnCls',
                                            // editor: {
                                            //     xtype: 'textfield',
                                            //     itemId: 'col_delcustName',
                                            //     name: 'col_delcustName',
                                            //     enableKeyEvents: true,
                                            //     triggers: {
                                            //         search: {
                                            //             cls: 'x-form-search-trigger',
                                            //             hideOnReadOnly: false,
                                            //             handler: 'onOpenWindow',
                                            //         },
                                            //         clear: {
                                            //             cls: 'x-form-clear-trigger',
                                            //             hidden: true,
                                            //             hideOnReadOnly: false,
                                            //             handler: 'onClearTrigger',
                                            //         },
                                            //     },
                                            // },
                                            exportStyle: {
                                                width: 400,
                                            },
                                            hidden: true,
                                        },
                                        //										{
                                        //											xtype: 'numbercolumn',
                                        //											style: 'text-align:center;',
                                        //											width: 60,
                                        //											align: 'end',
                                        //											format: '0,000',
                                        //											dataIndex: 'BOXCAN_QTY',
                                        //											text: '박스<br>캔수량',
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'numberfield',
                                        //												selectOnFocus: true,
                                        //												hideTrigger: true,
                                        //												keyNavEnabled: false,
                                        //												decimalPrecision: 0,
                                        //												mouseWheelEnabled: false
                                        //											}
                                        //										},
                                        //										{
                                        //											xtype: 'numbercolumn',
                                        //											style: 'text-align:center;',
                                        //											width: 65,
                                        //											align: 'end',
                                        //											format: '0,000',
                                        //											dataIndex: 'PALLETE_QTY',
                                        //											text: '파렛트<br>수량',
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'numberfield',
                                        //												selectOnFocus: true,
                                        //												hideTrigger: true,
                                        //												keyNavEnabled: false,
                                        //												decimalPrecision: 0,
                                        //												mouseWheelEnabled: false
                                        //											}
                                        //										},
                                        //										{
                                        //											xtype: 'numbercolumn',
                                        //											style: 'text-align:center;',
                                        //											width: 70,
                                        //											align: 'end',
                                        //											format: '0,000.000',
                                        //											dataIndex: 'KG_QTY',
                                        //											text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>KG<br>수량",
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'numberfield',
                                        //												selectOnFocus: true,
                                        //												hideTrigger: true,
                                        //												decimalPrecision: 3,
                                        //												keyNavEnabled: false,
                                        //												mouseWheelEnabled: false
                                        //											}
                                        //										},
                                        //										{
                                        //											xtype: 'gridcolumn',
                                        //											style: 'text-align:center;',
                                        //											dataIndex: 'SHIP_GBN',
                                        //											text: '배송방법',
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'combo',
                                        //												itemId: 'detailShipGbn',
                                        //												queryMode: 'local',
                                        //												displayField: 'CODE_NAME',
                                        //												valueField: 'CODE_ID',
                                        //												editable: false,
                                        //												allowBlank: false,
                                        //												bind: {
                                        //													store: '{storeCombo_ShipGbn}'
                                        //												}
                                        //											},
                                        //											renderer: 'onRenderer_ShipGbn',
                                        //											exportRenderer: true
                                        //										},
                                        //                                                {
                                        //                                                    xtype: 'gridcolumn',
                                        //                                                    style: 'text-align:center;',
                                        //                                                    width: 70,
                                        //                                                    dataIndex: 'ORDER_UPRICE_UNIT',
                                        //                                                    text: '단가단위',
                                        //                                                    editor: {
                                        //                                						xtype: 'combo',
                                        //                                						itemId : 'detailOrderUpriceUnit',
                                        //                                						queryMode: 'local',
                                        //                                						displayField: 'CODE_NAME',
                                        //                                						valueField: 'CODE_ID',
                                        //                                						editable: false,
                                        //                                						allowBlank: false,
                                        //                                						bind: {
                                        //                                							store: '{storeCombo_Unit}'
                                        //                                						}
                                        //                                					},
                                        //                                					renderer: 'onRenderer_Unit',
                                        //                                				    exportRenderer: true,
                                        //                                				    hidden: true
                                        //                                                },
                                        //										{
                                        //											xtype: 'numbercolumn',
                                        //											style: 'text-align:center;',
                                        //											align: 'end',
                                        //											format: '0,000.000',
                                        //											dataIndex: 'ORDER_UPRICE_QTY',
                                        //											text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>단가단위<br>수량",
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'numberfield',
                                        //												selectOnFocus: true,
                                        //												hideTrigger: true,
                                        //												keyNavEnabled: false,
                                        //												decimalPrecision: 3,
                                        //												mouseWheelEnabled: false
                                        //											}
                                        //										},
                                        {
                                            dataIndex: 'SAL_CUSTOMER_NAME',
                                            Width: 60,
                                            align: 'center',
                                            text: '매출처', //'<font color="#FF006C">*</font>
                                            // cls: 'editColumnCls',
                                            // editor: {
                                            //     xtype: 'textfield',
                                            //     itemId: 'col_salcustName',
                                            //     name: 'col_salcustName',
                                            //     enableKeyEvents: true,
                                            //     triggers: {
                                            //         search: {
                                            //             cls: 'x-form-search-trigger',
                                            //             hideOnReadOnly: false,
                                            //             handler: 'onOpenWindow',
                                            //         },
                                            //         clear: {
                                            //             cls: 'x-form-clear-trigger',
                                            //             hidden: true,
                                            //             hideOnReadOnly: false,
                                            //             handler: 'onClearTrigger',
                                            //         },
                                            //     },
                                            // },
                                            exportStyle: {
                                                width: 400,
                                            },
                                            hidden: true,
                                        },
                                        {
                                            dataIndex: 'SALES_CUSTOMER_CODE',
                                            text: replaceLocale('매출처코드'),
                                            hidden: true,
                                        },
                                        // {
                                        //     xtype: 'numbercolumn',
                                        //     align: 'end',
                                        //     dataIndex: 'striSAVE_TIME_STOCK_QTYng',
                                        // 	text: '저장시</br>재고량',
                                        // 	format: '0,000',
                                        // 	width: 80,
                                        // 	menuDisabled: true,

                                        // },
                                        // {
                                        // 	xtype: 'numbercolumn',
                                        // 	align: 'end',
                                        // 	dataIndex: 'SHIP_UNIT_QTY',
                                        // 	text: '출하량',
                                        // 	format: '0,000',
                                        // 	width: 80,
                                        // 	menuDisabled: true
                                        // },
                                        //										{
                                        //											xtype: 'numbercolumn',
                                        //											style: 'text-align:center;',
                                        //											align: 'end',
                                        //											dataIndex: 'SALES_QTY',
                                        //											text: '매출량',
                                        //											format: '0,000.000',
                                        //											sortable: false,
                                        //											menuDisabled: true
                                        //										},
                                        //										{
                                        //											xtype: 'gridcolumn',
                                        //											style: 'text-align:center;',
                                        //											width: 150,
                                        //											dataIndex: 'CUST_ITEM_CODE',
                                        //											text: '거래처품목코드',
                                        //											sortable: false,
                                        //											menuDisabled: true,
                                        //											editor: {
                                        //												xtype: 'textfield',
                                        //												selectOnFocus: true
                                        //											}
                                        //										},
                                        {
                                            xtype: 'checkcolumn',
                                            width: 90,
                                            dataIndex: 'TAXBILL_FLAG',
                                            text: '계산서발행</br>여부',
                                            hidden: true,
                                        },
                                        {
                                            text: replaceLocale('포장방법'),
                                            dataIndex: 'BOX_METHOD',
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'textfield',
                                                editor: null,
                                            },
                                        },

                                        {
                                            width: 150,
                                            dataIndex: 'REMARK',
                                            text: '비고',
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'textfield',
                                                editor: null,
                                            },
                                            exportStyle: {
                                                width: 200,
                                            },
                                        },
                                        {
                                            text: replaceLocale('직접제조원가'),
                                            columns: [
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('합계'),
                                                    dataIndex: 'SUM_COST',
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        meta.tdCls = 'fontImpotantCls';
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('%'),
                                                    dataIndex: 'COST_RATE',
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('재료비'),
                                                    dataIndex: 'LABOR_COST',
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('조립비'),
                                                    dataIndex: 'LABOR_COST1',
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    text: replaceLocale('기타노무비'),
                                                    dataIndex: 'LABOR_COST2',
                                                    format: '#,##0.#',
                                                    editor: null,
                                                    renderer: function (value, meta, record) {
                                                        return Ext.util.Format.number(value, '#,##0.#');
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('출고의뢰수량'),
                                            dataIndex: 'SHIP_ORDER_QTY',
                                            editor: null,
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            text: replaceLocale('SUB_ASSY <br>FLAG'),
                                            width: 100,
                                            disabled: true,
                                            dataIndex: 'SUB_ASSY_FLAG',
                                        },
                                        {
                                            align: 'center',
                                            dataIndex: 'OPMAN_NAME',
                                            text: '최종수정자',
                                            width: 90,
                                            exportStyle: {
                                                alignment: { horizontal: 'center' },
                                                width: 140,
                                            },
                                        },
                                        {
                                            xtype: 'datecolumn',
                                            width: 130,
                                            dataIndex: 'OPTIME',
                                            text: '최종수정일시',
                                            format: 'Y/m/d H:i',
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            dataIndex: 'PRODPLAN_FLAG',
                                            disabled: true,
                                            text: '생산<br>계획',
                                            // renderer: function (value, metaData, record, rowIndex, colIndex, store) {
                                            //     return '<input type="checkbox" ' + (value ? 'checked' : '') + ' disabled>';
                                            // },
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            dataIndex: 'SHIPPLAN_FLAG',
                                            disabled: true,
                                            text: '출고<br>의뢰',
                                            // renderer: function (value, metaData, record, rowIndex, colIndex, store) {
                                            //     return '<input type="checkbox" ' + (value ? 'checked' : '') + ' disabled>';
                                            // },
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            width: 40,
                                            dataIndex: 'CHECK_FLAG',
                                            align: 'center',
                                            headerCheckbox: true,
                                            text: '삭제',
                                            listeners: {
                                                headercheckchange: function (column, checked, e, eOpts) {
                                                    var grid = column.up('grid');
                                                    var store = grid.getStore();

                                                    store.each(function (record) {
                                                        if (record.get('SHIPPING_FLAG') != '1') {
                                                            record.set('CHECK_FLAG', checked);
                                                        } else {
                                                            record.set('CHECK_FLAG', false);
                                                        }
                                                    });
                                                },
                                                beforecheckchange: function (column, rowIndex, checked, record) {
                                                    var grid = column.up('grid');
                                                    var store = grid.getStore();

                                                    if (!record.get('ORDER_NO')) {
                                                        store.remove(record);
                                                    }
                                                },
                                            },
                                            renderer: function (value, meta, record) {
                                                if (record.get('SHIPPING_FLAG') == '1') {
                                                    meta.tdCls = 'x-item-disabled';
                                                }
                                                return new Ext.grid.column.Check().renderer(value);
                                            },
                                        },
                                    ],
                                },
                                {
                                    flex: 1,
                                    title: '계산서 발행예정',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    disabled: true,
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            flex: 1,
                                            itemId: 'grid_TaxPlan',
                                            bind: {
                                                store: '{gridStore_TaxPlan}',
                                            },
                                            selModel: 'cellmodel',
                                            columnLines: true,
                                            viewConfig: {
                                                enableTextSelection: true,
                                                emptyText:
                                                    '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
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
                                            features: [
                                                {
                                                    ftype: 'summary',
                                                },
                                            ],
                                            tbar: [
                                                {
                                                    xtype: 'textfield',
                                                    itemId: 'tf_TaxCustomerName',
                                                    fieldLabel: '공급받는 거래처',
                                                    labelAlign: 'right',
                                                    labelSeparator: '',
                                                    labelWidth: 90,
                                                    readOnly: true,
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                },
                                                '->',
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn_RegTax',
                                                    ui: 'btnCls_other2',
                                                    text: '저장',
                                                },
                                            ],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    text: 'No',
                                                    summaryRenderer: function (
                                                        value,
                                                        summaryData,
                                                        dataIndex,
                                                        metaData,
                                                    ) {
                                                        return '합계';
                                                    },
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    text: '<font color="#FF006C">*</font> 발행예정일',
                                                    cls: 'editColumnCls',
                                                    dataIndex: 'TAX_PLAN_DATE',
                                                    editor: {
                                                        xtype: 'datefield',
                                                        format: 'Ymd',
                                                        allowBlank: false,
                                                        selectOnFocus: true,
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'TAX_PLAN_AMOUNT',
                                                    text: '<font color="#FF006C">*</font> 예정금액',
                                                    cls: 'editColumnCls',
                                                    width: 80,
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                    summaryType: 'sum',
                                                    summaryRenderer: function (
                                                        value,
                                                        summaryData,
                                                        dataIndex,
                                                        metaData,
                                                    ) {
                                                        if (value > 0) {
                                                            metaData.style =
                                                                'border-bottom:2px solid #32404E;color:#32404E';
                                                            return value > 0
                                                                ? Ext.util.Format.number(value, '0,000.0')
                                                                : '';
                                                        }
                                                    },
                                                },
                                                {
                                                    width: 200,
                                                    dataIndex: 'TAX_PLAN_BIGO',
                                                    text: '비고',
                                                    editor: {
                                                        xtype: 'textfield',
                                                        selectOnFocus: true,
                                                    },
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    flex: 1,
                                    title: '담당자통보',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    bodyPadding: 5,
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 5 0 0',
                                            },
                                            defaults: {
                                                labelWidth: 90,
                                            },
                                            items: [
                                                {
                                                    xtype: 'button',
                                                    itemId: 'AL_SET',
                                                    text: '통보설정',
                                                    ui: 'btnCls_other2',
                                                },
                                                {
                                                    xtype: 'checkboxfield',
                                                    itemId: 'AL_COMPLETE',
                                                    boxLabel: '통보완료',
                                                    labelAlign: 'right',
                                                    disabled: true,
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            defaults: {
                                                margin: '0 1 0 0',
                                            },
                                            defaults: {
                                                labelWidth: 90,
                                            },
                                            items: [
                                                {
                                                    xtype: 'textareafield',
                                                    fieldLabel: '통보메세지',
                                                    itemId: 'ALARM_MESSEGE',
                                                    labelAlign: 'top',
                                                    flex: 1,
                                                    labelSeparator: ' ',
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'ALARM',
                                                    text: '통보',
                                                    margin: '25 0 0 0',
                                                    width: 60,
                                                    height: 60,
                                                    ui: 'btnCls_other2',
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    xtype: 'form',
                                    itemId: 'form_Docu',
                                    flex: 1,
                                    title: '접수방법',
                                    layout: 'fit',
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            itemId: 'fileMethodGrid',
                                            excelTitle: '접수방법',
                                            bind: {
                                                store: '{gridStore_FileList}',
                                            },
                                            viewConfig: {
                                                emptyText: '<center>접수방법 내역이 없습니다.</center>',
                                                stripeRows: false,
                                                enableTextSelection: false,
                                            },
                                            plugins: [
                                                {
                                                    ptype: 'gridexporter',
                                                },
                                            ],
                                            tbar: [
                                                '->',

                                                {
                                                    xtype: 'combobox',
                                                    margin: '0 25 0 0',
                                                    fieldLabel: '접수방법',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 100,
                                                    itemId: 'cboFileType',
                                                    editable: false,
                                                    queryMode: 'local',
                                                    displayField: 'CODE_NAME',
                                                    valueField: 'CODE_ID',
                                                    bind: {
                                                        store: '{storeCombo_OrderMethod}',
                                                    },
                                                },
                                                {
                                                    xtype: 'filefield',
                                                    itemId: 'filefield',
                                                    name: 'uploadFile',
                                                    cls: 'fielsetF003_02',
                                                    labelSeparator: '',
                                                    labelAlign: 'right',
                                                    emptyText: '첨부파일을 선택해주세요.',
                                                    buttonText: '파일선택',
                                                    buttonOnly: true,
                                                    ui: 'btnCls_other2',
                                                    listeners: {
                                                        afterrender: 'uploadAfterrender',
                                                        change: 'uploadChange',
                                                    },
                                                },
                                                {
                                                    // DOCU_CODE
                                                    xtype: 'textfield',
                                                    itemId: 'ffDocuCode',
                                                    hidden: true,
                                                },
                                            ],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    text: 'No',
                                                },
                                                {
                                                    text: '*접수방법',
                                                    dataIndex: 'FILE_TYPE',
                                                    align: 'left',
                                                    width: 100,
                                                    editor: {
                                                        xtype: 'combo',
                                                        queryMode: 'local',
                                                        displayField: 'CODE_NAME',
                                                        valueField: 'CODE_ID',
                                                        itemId: 'cboOrderMethod',
                                                        editable: false,
                                                        allowBlank: false,
                                                        bind: {
                                                            store: '{storeCombo_OrderMethod}',
                                                        },
                                                        renderer: 'onRenderer_OrderMethod',
                                                        exportRenderer: true,
                                                    },
                                                },
                                                {
                                                    text: '파일명',
                                                    flex: 1,
                                                    align: 'left',
                                                    menuDisabled: true,
                                                    dataIndex: 'ATTACH_FILE_NAME',
                                                    renderer: function (value, meta, record) {
                                                        var FILE_EXT = record.get('FILE_EXTENTION');
                                                        if (FILE_EXT == 'pdf') {
                                                            value =
                                                                '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
                                                            value =
                                                                '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (FILE_EXT == 'zip') {
                                                            value =
                                                                '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
                                                            value =
                                                                '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
                                                            value =
                                                                '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (FILE_EXT == 'txt') {
                                                            value =
                                                                '<i class="far fa-file-alt" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else if (
                                                            FILE_EXT == 'jpg' ||
                                                            FILE_EXT == 'jpeg' ||
                                                            FILE_EXT == 'png' ||
                                                            FILE_EXT == 'bmp' ||
                                                            FILE_EXT == 'gif'
                                                        ) {
                                                            value =
                                                                '<i class="far fa-file-image" style="font-size:14px;"></i> ' +
                                                                value;
                                                        } else {
                                                            value =
                                                                '<i class="far fa-file" style="font-size:14px;"></i> ' +
                                                                value;
                                                        }

                                                        return '<div class="docuLink_css">' + value + '</div>';
                                                    },
                                                    exportRenderer: true,
                                                },
                                                {
                                                    text: '등록자',
                                                    width: 80,
                                                    align: 'center',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                    dataIndex: 'BASE_NAME',
                                                },
                                                {
                                                    text: '등록일',
                                                    width: 100,
                                                    align: 'center',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                    dataIndex: 'OPTIME',
                                                },
                                                {
                                                    xtype: 'actioncolumn',
                                                    width: 40,
                                                    align: 'center',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                    items: [
                                                        {
                                                            iconCls: 'x-fas fa-minus-square',
                                                            tooltip: '파일삭제',
                                                            style: 'margin:0 5px 0 0;',
                                                            handler: 'onDelDocu',
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    xtype: 'panel',
                                    flex: 1,
                                    title: '수주이력',
                                    layout: 'fit',
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            flex: 1,
                                            itemId: 'historyGrid',
                                            excelTitle: '수주이력',
                                            bind: {
                                                store: '{gridStore_OrderHistory}',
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
                                                listeners: {
                                                    refresh: function (dataview) {
                                                        Ext.each(dataview.panel.columns, function (column) {
                                                            column.autoSize();
                                                        });
                                                    },
                                                },
                                            },
                                            tbar: [
                                                {
                                                    xtype: 'fieldset',
                                                    flex: 1,
                                                    collapsible: true,
                                                    layout: {
                                                        type: 'vbox',
                                                        align: 'stretch',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            defaults: {
                                                                labelWidth: 90,
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: 'datefield',
                                                                    itemId: 'dtFromdate2',
                                                                    fieldLabel: '수주일',
                                                                    labelAlign: 'right',
                                                                    format: 'Y/m/d',
                                                                    labelSeparator: ' ',
                                                                    listeners: {
                                                                        afterrender: function (value) {
                                                                            var now = new Date();
                                                                            this.setValue(
                                                                                new Date(
                                                                                    now.getFullYear(),
                                                                                    now.getMonth() - 1,
                                                                                    0,
                                                                                ),
                                                                            );
                                                                        },
                                                                    },
                                                                },
                                                                {
                                                                    xtype: 'label',
                                                                    padding: '5 7 0 7',
                                                                    text: '~',
                                                                },
                                                                {
                                                                    xtype: 'datefield',
                                                                    itemId: 'dtTodate2',
                                                                    format: 'Y/m/d',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    listeners: {
                                                                        afterrender: function (value) {
                                                                            this.setValue(new Date());
                                                                        },
                                                                    },
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    fieldLabel: '품목명',
                                                                    itemId: 'txt_itemName',
                                                                    labelAlign: 'right',
                                                                    margin: '0 1 0 0',
                                                                    labelSeparator: ' ',
                                                                },
                                                                {
                                                                    xtype: 'button',
                                                                    itemId: 'btn_HistoryView',
                                                                    margin: '0 1 0 0',
                                                                    text: '조회',
                                                                },
                                                                {
                                                                    xtype: 'button',
                                                                    itemId: 'btn_HisitemAdd',
                                                                    margin: '0 1 0 0',
                                                                    text: '수주품목으로추가',
                                                                    ui: 'btnCls_other2',
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                            ],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    text: 'No',
                                                },
                                                {
                                                    xtype: 'checkcolumn',
                                                    width: 50,
                                                    dataIndex: 'CHECK_FLAG',
                                                    align: 'center',
                                                    //                                    				headerCheckbox: true,
                                                    //                                                    locked: true,
                                                    text: '선택',
                                                },
                                                {
                                                    dataIndex: 'ORDER_NO',
                                                    //                                                    locked: true,
                                                    text: '수주번호',
                                                },
                                                {
                                                    dataIndex: 'MATERIAL_NAME',
                                                    minWidth: 150,
                                                    text: '품목명',
                                                },
                                                {
                                                    minWidth: 150,
                                                    dataIndex: 'MATERIAL_SPEC',
                                                    text: '규격',
                                                    //sortable: false,
                                                    menuDisabled: true,
                                                    autoSizeColumn: true,
                                                },
                                                /*{
													xtype: 'gridcolumn',
													minWidth: 150,
													dataIndex: 'MANUFACTORY',
													text: '제조사',
													//sortable: false,
													menuDisabled: true,
													autoSizeColumn: true
												},
												{
													xtype: 'gridcolumn',
													minWidth: 150,
													dataIndex: 'PART_NO',
													text: 'Part No',
													//sortable: false,
													menuDisabled: true,
													autoSizeColumn: true
												},*/
                                                {
                                                    width: 70,
                                                    dataIndex: 'UNIT',
                                                    text: '단위',
                                                    align: 'center',
                                                    exportRenderer: true,
                                                    renderer: 'onRenderer_Unit',
                                                },
                                                //										{
                                                //											xtype: 'gridcolumn',
                                                //											style: 'text-align:center;',
                                                //											width: 70,
                                                //											dataIndex: 'ORDER_UNIT',
                                                //											text: '수주단위',
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'combo',
                                                //												itemId: 'detailOrderUnit',
                                                //												queryMode: 'local',
                                                //												displayField: 'CODE_NAME',
                                                //												valueField: 'CODE_ID',
                                                //												editable: false,
                                                //												allowBlank: false,
                                                //												bind: {
                                                //													store: '{storeCombo_Unit}'
                                                //												}
                                                //											},
                                                //											renderer: 'onRenderer_Unit',
                                                //											exportRenderer: true
                                                //										},
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											format: '0,000.000',
                                                //											align: 'end',
                                                //											dataIndex: 'ITEM_STOCK_QTY',
                                                //											text: "재고수량<br>(Kg)",
                                                //											width: 80,
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'numberfield',
                                                //												selectOnFocus: true,
                                                //												hideTrigger: true,
                                                //												keyNavEnabled: false,
                                                //												decimalPrecision: 3,
                                                //												mouseWheelEnabled: false,
                                                //												listeners: {
                                                //													change: 'onChange_ORDER_UNIT_QTY'
                                                //												}
                                                //											}
                                                //										},
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'ORDER_UNIT_QTY',
                                                    text: '수량',
                                                    width: 80,
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'ORDER_PRICE',
                                                    text: '단가',
                                                    width: 100,
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'ORDER_AMOUNT',
                                                    text: '수주금액',
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'VAT_AMOUNT',
                                                    text: '부가세금액',
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    dataIndex: 'TOTAL_AMOUNT',
                                                    text: '합계금액',
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                {
                                                    dataIndex: 'VAT_GBN',
                                                    text: '계산서구분',
                                                    renderer: 'onRenderer_VatGbn',
                                                    exportRenderer: true,
                                                },
                                                {
                                                    dataIndex: 'VAT_FLAG',
                                                    text: '부가세<br>구분',
                                                    width: 60,
                                                    renderer: 'onRenderer_VatFlag',
                                                    exportRenderer: true,
                                                },
                                                {
                                                    dataIndex: 'VAT_INC_FLAG',
                                                    text: '부가세<br>포함여부',
                                                    width: 70,
                                                    renderer: 'onRenderer_VatInFlag',
                                                    exportRenderer: true,
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    format: 'Y/m/d',
                                                    dataIndex: 'DELIVERY_DATE',
                                                    align: 'center',
                                                    text: '납기일',
                                                    width: 100,
                                                    exportRenderer: true,
                                                },
                                                {
                                                    width: 150,
                                                    dataIndex: 'REMARK',
                                                    text: '비고',
                                                },
                                                {
                                                    dataIndex: 'DEL_CUSTOMER_NAME',
                                                    Width: 60,
                                                    align: 'center',
                                                    text: '납품처',
                                                },
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											width: 60,
                                                //											align: 'end',
                                                //											format: '0,000',
                                                //											dataIndex: 'BOXCAN_QTY',
                                                //											text: '박스<br>캔수량',
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'numberfield',
                                                //												selectOnFocus: true,
                                                //												hideTrigger: true,
                                                //												keyNavEnabled: false,
                                                //												decimalPrecision: 0,
                                                //												mouseWheelEnabled: false
                                                //											}
                                                //										},
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											width: 65,
                                                //											align: 'end',
                                                //											format: '0,000',
                                                //											dataIndex: 'PALLETE_QTY',
                                                //											text: '파렛트<br>수량',
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'numberfield',
                                                //												selectOnFocus: true,
                                                //												hideTrigger: true,
                                                //												keyNavEnabled: false,
                                                //												decimalPrecision: 0,
                                                //												mouseWheelEnabled: false
                                                //											}
                                                //										},
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											width: 70,
                                                //											align: 'end',
                                                //											format: '0,000.000',
                                                //											dataIndex: 'KG_QTY',
                                                //											text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>KG<br>수량",
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'numberfield',
                                                //												selectOnFocus: true,
                                                //												hideTrigger: true,
                                                //												decimalPrecision: 3,
                                                //												keyNavEnabled: false,
                                                //												mouseWheelEnabled: false
                                                //											}
                                                //										},
                                                //										{
                                                //											xtype: 'gridcolumn',
                                                //											style: 'text-align:center;',
                                                //											dataIndex: 'SHIP_GBN',
                                                //											text: '배송방법',
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'combo',
                                                //												itemId: 'detailShipGbn',
                                                //												queryMode: 'local',
                                                //												displayField: 'CODE_NAME',
                                                //												valueField: 'CODE_ID',
                                                //												editable: false,
                                                //												allowBlank: false,
                                                //												bind: {
                                                //													store: '{storeCombo_ShipGbn}'
                                                //												}
                                                //											},
                                                //											renderer: 'onRenderer_ShipGbn',
                                                //											exportRenderer: true
                                                //										},
                                                //                                                {
                                                //                                                    xtype: 'gridcolumn',
                                                //                                                    style: 'text-align:center;',
                                                //                                                    width: 70,
                                                //                                                    dataIndex: 'ORDER_UPRICE_UNIT',
                                                //                                                    text: '단가단위',
                                                //                                                    editor: {
                                                //                                						xtype: 'combo',
                                                //                                						itemId : 'detailOrderUpriceUnit',
                                                //                                						queryMode: 'local',
                                                //                                						displayField: 'CODE_NAME',
                                                //                                						valueField: 'CODE_ID',
                                                //                                						editable: false,
                                                //                                						allowBlank: false,
                                                //                                						bind: {
                                                //                                							store: '{storeCombo_Unit}'
                                                //                                						}
                                                //                                					},
                                                //                                					renderer: 'onRenderer_Unit',
                                                //                                				    exportRenderer: true,
                                                //                                				    hidden: true
                                                //                                                },
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											align: 'end',
                                                //											format: '0,000.000',
                                                //											dataIndex: 'ORDER_UPRICE_QTY',
                                                //											text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>단가단위<br>수량",
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'numberfield',
                                                //												selectOnFocus: true,
                                                //												hideTrigger: true,
                                                //												keyNavEnabled: false,
                                                //												decimalPrecision: 3,
                                                //												mouseWheelEnabled: false
                                                //											}
                                                //										},
                                                {
                                                    dataIndex: 'SAL_CUSTOMER_NAME',
                                                    Width: 60,
                                                    align: 'center',
                                                    text: '매출처',
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    align: 'end',
                                                    dataIndex: 'striSAVE_TIME_STOCK_QTYng',
                                                    text: '저장시</br>재고량',
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    align: 'end',
                                                    dataIndex: 'SHIP_UNIT_QTY',
                                                    text: '출하량',
                                                    editor: {
                                                        xtype: 'numberfield',
                                                    },
                                                },
                                                //										{
                                                //											xtype: 'numbercolumn',
                                                //											style: 'text-align:center;',
                                                //											align: 'end',
                                                //											dataIndex: 'SALES_QTY',
                                                //											text: '매출량',
                                                //											format: '0,000.000',
                                                //											sortable: false,
                                                //											menuDisabled: true
                                                //										},
                                                //										{
                                                //											xtype: 'gridcolumn',
                                                //											style: 'text-align:center;',
                                                //											width: 150,
                                                //											dataIndex: 'CUST_ITEM_CODE',
                                                //											text: '거래처품목코드',
                                                //											sortable: false,
                                                //											menuDisabled: true,
                                                //											editor: {
                                                //												xtype: 'textfield',
                                                //												selectOnFocus: true
                                                //											}
                                                //										},
                                                {
                                                    align: 'center',
                                                    dataIndex: 'OPMAN_NAME',
                                                    text: '최종수정자',
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    width: 130,
                                                    dataIndex: 'OPTIME',
                                                    text: '최종수정일시',
                                                    format: 'Y/m/d H:i',
                                                },
                                            ],
                                        },
                                    ],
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
                        '<form id="viewerForm_WSA311">' +
                        '<input name="ORDER_NO">' +
                        '<input name="SUB_ASSY_FLAG">' +
                        '</form>',
                },
            ],
        },
    ],
});
