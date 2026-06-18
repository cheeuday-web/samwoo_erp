Ext.define('iPlusERP.view.SA.WSA410.WSA414_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA414_VW',

    controller: 'WSA414_CT',
    viewModel: 'WSA414_ST',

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
            title: '상세검색',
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
                                                emptytext: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                                editable: false,
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
                                                emptytext: 'To',
                                                width: 130,
                                                editable: false,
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
                                                emptytext: 'From',
                                                width: 130,
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate',
                                                emptytext: 'To',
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
                                                itemId: 'SearchDeptName',
                                                emptyText: '실적부서',
                                                autoEl: {
                                                    'data-qtip': '실적부서',
                                                },

                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchCustomerOrderNo',
                                                emptyText: '영업담당자',
                                                autoEl: {
                                                    'data-qtip': '영업담당자',
                                                },

                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchCustomerOrderNo',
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
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'tagfield',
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
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cboOrderGbn2',
                                                emptyText: '수주구분',
                                                autoEl: {
                                                    'data-qtip': '수주구분',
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
                                                emptytext: '영업담당자',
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
                                    emptyText: '출고번호, 수주번호, 영업담당자, 거래처, 품목명, 규격',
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
            xtype: 'grid',
            title: '출하처리현황',
            itemId: 'grid_OutExe3',
            stateId: 'WSA411_grid_OutExe3',
            flex: 1,
            bind: {
                store: '{gridStore_OutExe3}',
            },
            tools: [
                {
                    xtype: 'button',
                    itemId: 'btn_Move_WSA404',
                    ui: 'btnCls_other2',
                    text: replaceLocale('거래명세서 발행으로 이동'),
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    width: 40,
                    dataIndex: 'PRINT',
                    align: 'center',
                    locked: true,
                    headerCheckbox: true,
                    text: replaceLocale('선택'),
                    listeners: {
                        headercheckchange: function (column, checked, e, eOpts) {
                            var grid = column.up('grid');
                            var store = grid.getStore();

                            store.each(function (record) {
                                if (record.get('FIRST_FLAG') == '1') {
                                    record.set('PRINT', checked);
                                } else {
                                    record.set('PRINT', false);
                                }
                            });
                        },
                    },
                    renderer: function (value, meta, record) {
                        if (record.get('FIRST_FLAG') != '1') {
                            meta.tdCls = 'x-item-disabled';
                        }
                        return new Ext.grid.column.Check().renderer(value);
                    },
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('출력<br>여부'),
                    dataIndex: 'PRINT_TIME_FLAG',
                    disabled: true,
                    locked: true,
                },
                {
                    width: 60,
                    align: 'center',
                    dataIndex: 'INSPECT_FLAG',
                    hidden: true,
                    text: replaceLocale('성적서'),
                    locked: true,
                    renderer: function (value, meta, record) {
                        if (value == '1') {
                            meta.tdStyle = 'background-color:#3867E8;color:#fff;';
                            value = '등록';
                        } else {
                            meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
                            value = '미등록';
                        }
                        return value;
                    },
                },
                {
                    dataIndex: 'SHIPPING_NO',
                    width: 120,
                    align: 'center',
                    text: replaceLocale('출고번호'),
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                    locked: true,
                    exportStyle: {
                        width: 200,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'SHIPPING_DATE',
                    text: replaceLocale('출고일'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 140,
                    },
                },
                {
                    dataIndex: 'SHIPPLAN_SEQ',
                    width: 120,
                    align: 'center',
                    text: replaceLocale('출고의뢰번호'),
                    exportStyle: {
                        width: 200,
                    },
                },
                {
                    dataIndex: 'BASE_NAME',
                    align: 'center',
                    width: 90,
                    text: replaceLocale('의뢰자'), //발행자
                    exportStyle: {
                        width: 140,
                    },
                    hidden: true,
                },
                {
                    text: replaceLocale('수주번호'),
                    align: 'center',
                    width: 110,
                    dataIndex: 'ORDER_NO',
                },
                {
                    dataIndex: 'ORDER_GBN_NAME',
                    align: 'center',
                    width: 70,
                    text: replaceLocale('구분'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 140,
                    },
                },
                {
                    dataIndex: 'STATUS_GBN_NAME',
                    align: 'center',
                    width: 70,
                    text: replaceLocale('상태'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 140,
                    },
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'ORDER_DATE',
                    text: replaceLocale('수주일'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 140,
                    },
                },
                {
                    dataIndex: 'CUST_ORDER_NO',
                    text: replaceLocale('고객발주번호'),
                    width: 100,
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    dataIndex: 'CUSTOMER_NAME',
                    text: replaceLocale('거래처'),
                    width: 150,
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    dataIndex: 'SALE_EMP_NAME',
                    align: 'center',
                    width: 90,
                    text: replaceLocale('영업<br>담당'), //발행자
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    dataIndex: 'ITEM_CODE',
                    align: 'center',
                    text: replaceLocale('품목코드'),
                    width: 80,
                    exportStyle: {
                        width: 80,
                    },
                },
                {
                    dataIndex: 'MATERIAL_NAME',
                    text: replaceLocale('품목명'),
                    width: 100,
                    exportStyle: {
                        width: 100,
                    },
                },
                {
                    dataIndex: 'MATERIAL_SPEC',
                    text: replaceLocale('규격'),
                    width: 100,
                    exportStyle: {
                        width: 100,
                    },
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
                            // meta.tdStyle = 'border:1px solid red;color:red;';
                            value = '';
                        } else if (value == '설정됨') {
                            meta.tdStyle = 'background-color:#d9d9d9;color:#000;font-weight:bold;';
                        }
                        return value;
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_QTY',
                    width: 130,
                    text: replaceLocale('수주량'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 130,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIP_ORDER_QTY',
                    width: 130,
                    text: replaceLocale('출고<br>의뢰량'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 130,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_QTY',
                    width: 130,
                    text: replaceLocale('출고량'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_UPRICE',
                    width: 130,
                    text: replaceLocale('단가'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_AMOUNT',
                    width: 130,
                    text: replaceLocale('공급가액'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                    },
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SHIPPING_TAX_AMOUNT',
                    width: 130,
                    text: replaceLocale('세액'),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                    },
                },
                {
                    xtype: 'checkcolumn',
                    dateIndex: 'VAT_INC_FLAG',
                    width: 60,
                    text: replaceLocale('부가세'),
                    disabled: true,
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'DELIVERY_DATE',
                    text: replaceLocale('납기일'),
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 90,
                    },
                },
                {
                    text: replaceLocale('참조사항'),
                    dataIndex: 'REMARK',
                    width: 100,
                },
                {
                    text: replaceLocale('사업장'),
                    dataIndex: 'PLANT_NAME',
                    align: 'center',
                    width: 80,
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
                        '<form id="viewerForm_WSA405">' +
                        '<input name="FACTORY_CODE">' +
                        '<input name="SHIPPING_NO">' +
                        '<input name="SHIPPING_SEQNO">' +
                        '<input name="SHIPPLAN_SEQ">' +
                        '<input name="ORDER_NO">' +
                        '<input name="ORDER_SEQNO">' +
                        '</form>',
                },
            ],
        },
    ],
});
