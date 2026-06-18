// 담당자별 수주진행현황
Ext.define('iPlusERP.view.SA.WSA320.WSA325_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA325_VW',

    controller: 'WSA325_CT',
    viewModel: 'WSA325_ST',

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
                                    text: '접수일',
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
                                                editable: false,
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
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '통합검색',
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
            flex: 1,
            layout: {
                type: 'border',
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'grid',
                    itemId: 'grid_SalesMan',
                    width: 400,
                    bind: {
                        store: '{gridStore_SalesMan}',
                    },
                    region: 'west',
                    split: true,
                    columns: [
                        {
                            xtype: 'gridcolumn',
                            text: '영업담당자',
                            columns: [
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DEPARTMENT_NAME',
                                    text: '부서',
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EMPLOYEE_NO',
                                    align: 'center',
                                    text: '사진',
                                    width: 80,
                                    renderer: function (value, meta, rec) {
                                        var date = new Date();
                                        var dateMsec = date.getTime();

                                        value =
                                            '<img class="setUserImage" src="' +
                                            Ext.manifest.imageUrl +
                                            'userImage/' +
                                            value +
                                            '?' +
                                            dateMsec +
                                            '" width="60" height="60" onError=this.src="resources/images/user.png" />';
                                        return value;
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EMPLOYEE_NO',
                                    text: '임직원번호',
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'BASE_NAME',
                                    text: '이름',
                                    autoSizeColumn: true,
                                },
                            ],
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'CNT1',
                            text: '진행',
                            width: 50,
                            renderer: function (value, meta, record) {
                                meta.tdStyle = 'font-weight:bold;';
                                return value;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'CNT2',
                            text: '완료',
                            width: 50,
                            renderer: function (value, meta, record) {
                                meta.tdStyle = 'font-weight:bold;';
                                return value;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'CNT3',
                            text: '지연',
                            width: 50,
                            renderer: function (value, meta, record) {
                                meta.tdStyle = 'font-weight:bold;color:red;';
                                return value;
                            },
                        },
                    ],
                },
                {
                    xtype: 'grid',
                    itemId: 'grid_Order',
                    flex: 1,
                    bind: {
                        store: '{gridStore_Order}',
                    },
                    region: 'center',
                    features: [
                        {
                            ftype: 'summary',
                            dock: 'bottom',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'ORDER_STATUS',
                            text: '수주상태',
                            locked: true,
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                            renderer: function (value, meta, record) {
                                if (value == '01') {
                                    // 진행
                                    meta.tdStyle = 'background-color:#3867E8;color:#fff';
                                    value = '진행';
                                } else if (value == '02') {
                                    // 종결
                                    meta.tdStyle = 'background-color:#03CF5D;color:#fff';
                                    value = '완료';
                                } else if (value == '03') {
                                    meta.tdStyle = 'background-color:red;color:#fff';
                                    value = '지연';
                                }
                                return value;
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'M_ORDER_NO',
                            width: 120,
                            menuDisabled: true,
                            draggable: false,
                            text: '수주번호',
                            autoSizeColumn: true,
                            locked: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'M_ORDER_GBN',
                            align: 'center',
                            width: 60,
                            menuDisabled: true,
                            draggable: false,
                            text: '수주<br>구분', //'회계<br>구분',
                            renderer: 'onRenderer_OrderGbn',
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            format: 'Y-m-d',
                            dataIndex: 'M_ORDER_DATE',
                            width: 80,
                            menuDisabled: true,
                            draggable: false,
                            text: '수주일',
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'M_CUSTOMER_NAME',
                            width: 120,
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                            text: '수주처',
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'ITEM_CODE',
                            text: '품목코드',
                            align: 'center',
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_NAME',
                            text: '품목명',
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_SPEC',
                            text: '규격',
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PART_NO',
                            text: 'Part No',
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MANUFACTORY',
                            text: '제조사',
                            menuDisabled: true,
                            draggable: false,
                            autoSizeColumn: true,
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'ORDER_UNIT_NAME',
                            menuDisabled: true,
                            draggable: false,
                            width: 50,
                            text: '단위',
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'ORDER_UNIT_QTY',
                            menuDisabled: true,
                            draggable: false,
                            text: '수량',
                            width: 80,
                            editor: {
                                xtype: 'numberfield',
                            },
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'ORDER_PRICE',
                            menuDisabled: true,
                            draggable: false,
                            width: 80,
                            text: '단가',
                            editor: {
                                xtype: 'numberfield',
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'ORDER_AMOUNT',
                            text: '수주금액',
                            width: 80,
                            menuDisabled: true,
                            draggable: false,
                            editor: {
                                xtype: 'numberfield',
                            },
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'VAT_AMOUNT',
                            text: '부가세금액',
                            width: 90,
                            menuDisabled: true,
                            draggable: false,
                            editor: {
                                xtype: 'numberfield',
                            },
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'TOTAL_AMOUNT',
                            text: '합계금액',
                            width: 80,
                            menuDisabled: true,
                            draggable: false,
                            editor: {
                                xtype: 'numberfield',
                            },
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            format: 'Y-m-d',
                            dataIndex: 'DELIVERY_DATE',
                            width: 80,
                            menuDisabled: true,
                            draggable: false,
                            text: '납기일',
                            renderer: function (value, meta, record) {
                                if (record.get('DELIVERY_DATE') < value) {
                                    meta.tdStyle = 'color:red;';
                                }
                                return Ext.util.Format.date(value, 'Y-m-d');
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'VAT_GBN_NAME',
                            width: 90,
                            text: '부가세종류',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'VAT_FLAG_NAME',
                            width: 80,
                            text: '부가세<br>구분',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'VAT_INC_FLAG_NAME',
                            width: 80,
                            text: '부가세<br>포함여부',
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: 'SHIPPING_QTY',
                            width: 80,
                            menuDisabled: true,
                            draggable: false,
                            text: '출하량',
                            eidtor: {
                                xtype: 'numberfield',
                            },
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 250,
                            dataIndex: 'REMARK',
                            menuDisabled: true,
                            draggable: false,
                            text: '비고',
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'M_DEL_CUST_NAME',
                            width: 120,
                            menuDisabled: true,
                            draggable: false,
                            text: '납품처',
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'M_SAL_CUST_NAME',
                            width: 120,
                            menuDisabled: true,
                            draggable: false,
                            text: '매출처',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'OPMAN_NAME',
                            width: 100,
                            menuDisabled: true,
                            draggable: false,
                            text: '최종수정자',
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            dataIndex: 'OPTIME',
                            menuDisabled: true,
                            draggable: false,
                            format: 'Y-m-d',
                            width: 120,
                            text: '최종수정일시',
                        },
                    ],
                },
            ],
        },
    ],
});
