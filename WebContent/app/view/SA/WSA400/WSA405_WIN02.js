/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 거래명세서 발행 (거래명세서 팝업창 
 * 파  일  명 : WSA405_WIN02.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 거래명세서 팝업창 조회
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.SA400.WSA405_WIN02', {
    extend: 'Ext.window.Window',
    xtype: 'WSA405_WIN02',
    title: replaceLocale('거래명세서 조회'),

    controller: 'WSA405_WIN02',
    viewModel: 'WSA405_WIN02',

    width: 820,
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
                                                itemId: 'df_Search01_ToDate',
                                                emptyText: 'From',
                                                width: 130,
                                                // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),

                                                value: new Date(),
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
                                                itemId: 'SearchDepartMent',
                                                emptyText: '처리부서',
                                                autoEl: {
                                                    'data-qtip': '처리부서',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchBaseName',
                                                emptyText: '처리자',
                                                autoEl: {
                                                    'data-qtip': '처리자',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchShippingNo',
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
                                                xtype: 'textfield',
                                                itemId: 'serchCustName',
                                                emptyText: '거래처',
                                                autoEl: {
                                                    'data-qtip': '거래처',
                                                },
                                                valueTag: '',
                                                inputType: 'search',
                                                selectOnFocus: true,
                                                enableKeyEvents: true,
                                                // readOnly: true,
                                                editable: false,
                                                // readOnlyCls: 'fieldReadOnlyCls',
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
                                                itemId: 'serchCustCode',
                                                valueTag: '',
                                                inputType: 'search',
                                                selectOnFocus: true,
                                                // allowBlank: false,
                                                enableKeyEvents: true,
                                                hidden: true,
                                            },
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
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboPrintFlag',
                                                emptyText: '출력여부',
                                                autoEl: {
                                                    'data-qtip': '출력여부',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStorePrintFlag}',
                                                },
                                                value: '0',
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
            // title: replaceLocale(''),
            itemId: 'gridshipOrder',
            stateId: 'WSA405_WIN02_v1',
            flex: 1,
            bind: {
                store: '{storeshipOrder}',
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
                    ptype: 'gridexporter',
                },
            ],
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
                    text: replaceLocale('출력<br>여부'),
                    dataIndex: 'PRINT_TIME_FLAG',
                    disabled: true,
                },
                {
                    align: 'center',
                    dataIndex: 'SHIPPING_NO',
                    width: 110,
                    text: replaceLocale('출고번호'),
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('출고일'),
                    dataIndex: 'SHIPPING_DATE',
                    editor: null,
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('송장일'),
                    dataIndex: 'LEAVE_DATE',
                    editor: null,
                },
                {
                    text: replaceLocale('거래처'),
                    dataIndex: 'CUSTOMER_NAME',
                    width: 200,
                },
                {
                    text: replaceLocale('처리부서'),
                    dataIndex: 'DEPARTMENT_NAME',
                    width: 100,
                },
                {
                    text: replaceLocale('처리자'),
                    dataIndex: 'BASE_NAME',
                    width: 100,
                    align: 'center',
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
