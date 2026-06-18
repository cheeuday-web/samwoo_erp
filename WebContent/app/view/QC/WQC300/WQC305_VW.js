Ext.define('iPlusERP.view.QC.WQC300.WQC305', {
    extend: 'Ext.panel.Panel',
    xtype: 'WQC305',

    controller: 'WQC305_CT',
    viewModel: {
        type: 'WQC305_ST',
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
                    layout: 'hbox',
                    defaults: {
                        margin: '0 5 5 0',
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: replaceLocale('조회년도'),
                            layout: 'hbox',
                            width: 250,
                            defaults: {
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowLeft',
                                    iconCls: 'x-fa fa-angle-left fa-2x',
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_year',
                                    fieldStyle: 'text-align:center;',
                                    format: 'Y',
                                    width: 80,
                                    value: new Date(),
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowRight',
                                    iconCls: 'x-fa fa-angle-right fa-2x',
                                },
                            ],
                        },
                        {
                            xtype: 'datefield',
                            name: 'DATE',
                            itemId: 'df_Search_Month',
                            margin: '0 5 0 0',
                            fieldLabel: replaceLocale('수불마감월'),
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 60,
                            format: 'Y-m',
                            fieldStyle: 'text-align:center;',
                            readOnly: true,
                            readOnlyCls: 'fieldReadOnlyCls',
                            value: new Date(),
                            width: 140,
                            hidden: true,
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
                                        itemId: 'searchItem',
                                        emptyText: replaceLocale('품목통합검색'),
                                        autoEl: {
                                            'data-qtip': '품목통합검색',
                                        },
                                        enableKeyEvents: true,
                                    },
                                    {
                                        xtype: 'toolbar',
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
                            text: replaceLocale('선택사항'),
                            iconAlign: 'right',
                            // iconCls: 'x-7fa fa-caret-down',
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
                                        editable: true,
                                        forceSelection: true,
                                        filterPickList: true,
                                    },
                                    {
                                        xtype: 'tagfield',
                                        itemId: 'cbo_WareHouse',
                                        emptyText: replaceLocale('창고'),
                                        autoEl: {
                                            'data-qtip': '창고',
                                        },
                                        queryMode: 'local',
                                        displayField: 'WAREHOUSE_NAME',
                                        valueField: 'WAREHOUSE_CODE',
                                        bind: {
                                            store: '{panelStore_WareHouse}',
                                        },
                                        publishes: 'value',
                                        editable: true,
                                        forceSelection: true,
                                        filterPickList: true,
                                    },
                                    {
                                        xtype: 'textfield',
                                        itemId: 'serchCustomer',
                                        name: 'CUSTOMER_NAME',
                                        emptyText: replaceLocale('거래처'),
                                        autoEl: {
                                            'data-qtip': '거래처',
                                        },
                                        enableKeyEvents: true,
                                        editable: false,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onSearchCustomer',
                                            },
                                        },
                                    },
                                    {
                                        xtype: 'textfield',
                                        itemId: 'serchCustomerCode',
                                        name: 'CUSTOMER_CODE',
                                        emptyText: '거래처코드',
                                        hidden: true,
                                    },
                                    {
                                        xtype: 'textfield',
                                        itemId: 'SearchMaterialCode',
                                        emptyText: replaceLocale('품목코드'),
                                        autoEl: {
                                            'data-qtip': '품목코드',
                                        },
                                        enableKeyEvents: true,
                                        editable: false,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onSearchMaterial',
                                            },
                                        },
                                    },
                                    {
                                        xtype: 'textfield',
                                        itemId: 'SearchTOrderNo',
                                        emptyText: replaceLocale('수주/생산No'),
                                        autoEl: {
                                            'data-qtip': '수주/생산No',
                                        },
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
                                        xtype: 'combobox',
                                        itemId: 'combo_01',
                                        emptyText: replaceLocale('마감기준'),
                                        autoEl: {
                                            'data-qtip': '마감기준',
                                        },
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        bind: {
                                            store: '{storeCombo_01}',
                                        },
                                        value: '1',
                                    },
                                    {
                                        xtype: 'toolbar',
                                        padding: '5 0',
                                        items: [
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_OptionApply',
                                                ui: 'btnCls_other2',
                                                text: replaceLocale('적용하기'),
                                            },
                                            '->',
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_OptionReset',
                                                ui: 'btnCls_other3',
                                                text: replaceLocale('초기화'),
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
    items: [
        {
            xtype: 'tabpanel',
            itemId: 'tabpanel_Main',
            flex: 1,
            scrollable: true,
            deferredRender: false,
            activeTab: 0,
            items: [
                {
                    title: '거래처별',
                    itemId: 'tabpanel_01',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_01',
                            flex: 1,
                            bind: {
                                store: '{gridStore_01}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:red';
                                        return '총계';
                                    },
                                },
                                {
                                    dataIndex: 'CUSTOMER_CODE',
                                    align: 'center',
                                    text: replaceLocale('거래처코드'),
                                },
                                {
                                    dataIndex: 'CUSTOMER_NAME',
                                    text: replaceLocale('거래처'),
                                },
                                {
                                    text: replaceLocale('합계'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTALGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTALGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value != 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value != 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTALNGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTALNGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value != 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value != 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale(Ext.util.Format.date(new Date(), 'Y') - 1 + '년 12월'),
                                    itemId: 'grid_01_column',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'PMM12GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'PMM01GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'PMM12NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'PMM01NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('01월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM01GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM01GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM01NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM01NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('02월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM02GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM02GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM02NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM02NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('03월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM03GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM03GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM03NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM03NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('04월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM04GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM04GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM04NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM04NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('05월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM05GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM05GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM05NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM05NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('06월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM06GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM06GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM06NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM06NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('07월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM07GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM07GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM07NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM07NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('08월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM08GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM08GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM08NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM08NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('09월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM09GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM09GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM09NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM09NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('10월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM10GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM10GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM10NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM10NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('11월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM11GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM11GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM11NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM11NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('12월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM12GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM12GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM12NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM12NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('1분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI1GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI1GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI1NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI1NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('2분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI2GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI2GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI2NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI2NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('3분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI3GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI3GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI3NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI3NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('4분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI4GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI4GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI4NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI4NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    title: '품목별',
                    itemId: 'tabpanel_02',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_02',
                            flex: 1,
                            bind: {
                                store: '{gridStore_02}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        metaData.style = 'border-bottom:2px solid #32404E;color:red';
                                        return '총계';
                                    },
                                },
                                {
                                    dataIndex: 'MATERIAL_CODE',
                                    align: 'center',
                                    text: replaceLocale('품목코드'),
                                },
                                {
                                    dataIndex: 'MATERIAL_NAME',
                                    text: replaceLocale('품목명'),
                                },
                                {
                                    dataIndex: 'MATERIAL_SPEC',
                                    text: replaceLocale('규격'),
                                },
                                {
                                    text: replaceLocale('합계'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTALGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            format: '0,000',
                                            dataIndex: 'TOTALGAMT',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value != 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value != 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTALNGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            format: '0,000',
                                            dataIndex: 'TOTALNGAMT',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value != 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value != 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale(Ext.util.Format.date(new Date(), 'Y') - 1 + '년 12월'),
                                    itemId: 'grid_02_column',
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'PMM12GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'PMM01GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'PMM12NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'PMM01NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('01월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM01GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM01GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM01NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM01NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('02월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM02GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM02GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM02NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM02NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('03월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM03GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM03GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM03NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM03NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('04월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM04GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM04GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM04NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM04NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('05월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM05GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM05GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM05NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM05NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('06월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM06GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM06GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM06NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM06NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('07월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM07GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM07GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM07NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM07NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('08월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM08GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM08GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM05NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM08NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('09월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM09GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM09GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM09NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM09NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('10월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM10GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM10GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM10NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM10NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('11월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM11GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM11GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM11NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM11NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('12월'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'TOTM12GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'TOTM12GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'TOTM12NGAMT',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'TOTM12NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('1분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI1GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI1GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI1NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI1NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('2분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI2GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI2GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI2NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI2NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('3분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI3GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI3GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI3NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI3NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                    ],
                                },
                                {
                                    text: replaceLocale('4분기'),
                                    columns: [
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격량'),
                                            dataIndex: 'BUNGI4GQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('합격금액'),
                                            dataIndex: 'BUNGI4GAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합량'),
                                            dataIndex: 'BUNGI4NGQTY',
                                            format: '0,000',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #32404E;color:red;';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                                }
                                            },
                                            renderer: 'onRenderer',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            text: replaceLocale('부적합금액'),
                                            dataIndex: 'BUNGI4NGAMT',
                                            format: '0,000',
                                            renderer: 'onRenderer',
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
});
