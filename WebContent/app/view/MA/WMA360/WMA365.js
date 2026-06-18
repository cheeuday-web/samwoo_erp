/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>월별 매입집계
 * 파  일  명 : WMA365_VW
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.21
 * 수정이력 
 *    1. 2023.11.21
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 월별 매입집계 view
 ***************************************************************************/
Ext.define("iPlusERP.view.WMA360.WMA365", {
    extend: "Ext.panel.Panel",
    xtype: "WMA365",

    controller: "WMA365",
    viewModel: {
        type: "WMA365",
    },
    layout: {
        type: "vbox",
        align: "stretch",
    },
    dockedItems: [
        {
            xtype: "commonToolbar2",
        },
    ],
    tbar: [
        {
            xtype: "fieldset",
            itemId: 'fs_DetailSearch',
            flex: 1,
            title: replaceLocale("상세검색"),
            collapsible: true,
            layout: {
                type: "hbox",
                align: "stretch",
            },
            defaults: {
                anchor: "100%",
                flex: 1,
                fieldDefaults: {
                    labelSeparator: "",
                },
            },
            items: [
                {
                    xtype: "fieldcontainer",
                    items: [
                        {
                            xtype: "fieldcontainer",
                            layout: "hbox",
                            defaults: {
                                flex: 1,
                                margin: "0 5 0 0",
                            },
                            items: [
                                {
                                    xtype: "fieldcontainer",
                                    layout: "hbox",
                                    items: [
                                        {
                                            xtype: "button",
                                            text: "선택사항",
                                            iconAlign: "right",
                                            // iconCls: 'x-fa fa-caret-down',
                                            ui: "btnCls_other3",
                                            margin: "0 5 0 0",
                                            menu: {
                                                plain: true,
                                                defaults: {
                                                    padding: "5 0 0 0",
                                                },
                                                items: [
                                                    {
                                                        // xtype: "combobox",
                                                        xtype: 'tagfield',
                                                        itemId: 'cbo_Plant',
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
                                                        xtype: "tagfield",
                                                        itemId: "cbo_MaterialFlag",
                                                        emptyText: "품목계정",
                                                        autoEl: {
                                                            "data-qtip": "품목계정",
                                                        },
                                                        queryMode: "local",
                                                        displayField: "CODE_NAME",
                                                        valueField: "CODE_ID",
                                                        bind: {
                                                            store: "{panelStore_MaterialFlag}",
                                                        },
                                                        publishes: "value",
                                                        forceSelection: true,
                                                        filterPickList: true,
                                                        editable: true,
                                                    },
                                                    {
                                                        xtype: "tagfield",
                                                        itemId: "cbo_WareHouse_In",
                                                        emptyText: "입고창고",
                                                        autoEl: {
                                                            "data-qtip": "창고",
                                                        },
                                                        queryMode: "local",
                                                        displayField: "WAREHOUSE_NAME",
                                                        valueField: "WAREHOUSE_CODE",
                                                        bind: {
                                                            store: "{storeCombo_WareHouse_In}",
                                                        },
                                                        publishes: "value",
                                                        forceSelection: true,
                                                        filterPickList: true,
                                                        editable: true,
                                                    },
                                                    {
                                                        xtype: "combobox",
                                                        itemId: "cbo_InputGbn",
                                                        emptyText: replaceLocale("입고구분"),
                                                        autoEl: {
                                                            "data-qtip": replaceLocale("입고구분"),
                                                        },
                                                        queryMode: "local",
                                                        displayField: "CODE_NAME",
                                                        valueField: "CODE_ID",
                                                        bind: {
                                                            store: "{cboStore_InputGbn}",
                                                        },
                                                        value: "2",
                                                    },
                                                    {
                                                        xtype: "toolbar",
                                                        padding: "5 0",
                                                        items: [
                                                            {
                                                                xtype: "button",
                                                                itemId: "btn_OptionApply",
                                                                ui: "btnCls_other2",
                                                                text: "적용하기",
                                                            },
                                                            "->",
                                                            {
                                                                xtype: "button",
                                                                itemId: "btn_OptionReset",
                                                                ui: "btnCls_other3",
                                                                text: "초기화",
                                                            },
                                                        ],
                                                    },
                                                ],
                                            },
                                        },
                                        {
                                            xtype: "combobox",
                                            itemId: "cboFactory",
                                            fieldLabel: "회사명",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "CODE_NAME",
                                            valueField: "CODE_ID",
                                            bind: {
                                                store: "{storeCombo_Factory}",
                                            },
                                            margin: "0 5 0 0",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "fieldcontainer",
                                            itemId: "search_year",
                                            layout: "hbox",
                                            fieldLabel: "조회년도",
                                            margin: "0 5 0 0",
                                            items: [
                                                {
                                                    xtype: "button",
                                                    itemId: "btn_ArrowLeft",
                                                    iconCls: "x-fa fa-angle-left fa-2x",
                                                },
                                                {
                                                    xtype: "datefield",
                                                    itemId: "df_year",
                                                    fieldStyle: "text-align:center;",
                                                    format: "Y",
                                                    width: 50,
                                                    value: new Date(),
                                                    editable: false,
                                                    readOnly: true,
                                                },
                                                {
                                                    xtype: "button",
                                                    itemId: "btn_ArrowRight",
                                                    iconCls: "x-fa fa-angle-right fa-2x",
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "combobox",
                                            itemId: "cboUnit",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            fieldLabel: "금액단위",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "CODE_NAME",
                                            valueField: "CODE_ID",
                                            bind: {
                                                store: "{storeCombo_Unit}",
                                            },
                                            margin: "0 5 0 0",
                                            hidden: true,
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
    items: [
        {
            xtype: "tabpanel",
            flex: 1,
            scrollable: true,
            deferredRender: false,
            activeTab: 0,
            itemId: "tabpanel_01",
            items: [
                {
                    title: "거래처별",
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    itemId: "tab_01",
                    items: [
                        {
                            xtype: "gridpanel",
                            itemId: "grid_01",
                            flex: 1,
                            bind: {
                                store: "{gridStore_01}",
                            },
                            columnLines: true,
                            viewConfig: {
                                emptyText: "<center>데이터가 없습니다.</center>",
                                stripeRows: true,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                            ],
                            plugins: [{ ptype: "gridexporter" }],
                            columns: [
                                {
                                    xtype: "rownumberer",
                                    text: "No",
                                    locked: true,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return "합계";
                                    },
                                },
                                {
                                    dataIndex: "CUSTOMER_CODE",
                                    text: replaceLocale("거래처코드"),
                                    locked: true,
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: replaceLocale("거래처"),
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "합계",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_AMT",
                                            text: "금액",
                                            align: "end",
                                            minWidth: 100,
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "5월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "6월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "7월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "8월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_AMT",
                                            text: "금액",
                                            align: "end",
                                            minWidth: 100,
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "9월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "10월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "11월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "12월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    title: "품목별",
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    itemId: "tab_02",
                    items: [
                        {
                            xtype: "gridpanel",
                            itemId: "grid_02",
                            flex: 1,
                            bind: {
                                store: "{gridStore_02}",
                            },
                            // columnLines: true,
                            viewConfig: {
                                emptyText: "<center>데이터가 없습니다.</center>",
                                stripeRows: true,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                            ],
                            plugins: [{ ptype: "gridexporter" }],
                            columns: [
                                {
                                    xtype: "rownumberer",
                                    text: "No",
                                    locked: true,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return "합계";
                                    },
                                },
                                {
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MATERIAL_NAME",
                                    text: replaceLocale("품목명"),
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MATERIAL_SPEC",
                                    text: replaceLocale("규격"),
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "합계",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_AMT",
                                            text: replaceLocale("금액"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_QTY",
                                            text: replaceLocale("수량"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_AMT",
                                            text: replaceLocale("금액"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_QTY",
                                            text: replaceLocale("수량"),
                                            style: "text-align:center;",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_AMT",
                                            text: replaceLocale("금액"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_QTY",
                                            text: replaceLocale("수량"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_AMT",
                                            text: replaceLocale("금액"),
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "5월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "6월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "7월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "8월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "9월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "10월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "11월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "12월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_AMT",
                                            text: "금액",
                                            align: "end",
                                            minWidth: 100,
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    title: "거래처/품목별",
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    itemId: "tab_03",
                    items: [
                        {
                            xtype: "gridpanel",
                            itemId: "grid_03",
                            flex: 1,
                            bind: {
                                store: "{gridStore_03}",
                            },
                            // columnLines: true,
                            viewConfig: {
                                emptyText: "<center>데이터가 없습니다.</center>",
                                stripeRows: true,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                            ],
                            plugins: [{ ptype: "gridexporter" }],
                            columns: [
                                {
                                    xtype: "rownumberer",
                                    text: "No",
                                    locked: true,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return "합계";
                                    },
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: "거래처",
                                    locked: true,
                                },
                                {
                                    dataIndex: "MATERIAL_CODE",
                                    text: "품목코드",
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MATERIAL_NAME",
                                    text: "품목명",
                                    locked: true,
                                },
                                {
                                    dataIndex: "MATERIAL_SPEC",
                                    text: "규격",
                                    locked: true,
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "합계",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_QTY",
                                            text: "수량",
                                            minWidth: 100,
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "TOTAL_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q1_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q2_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q3_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4Q",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "Q4_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "1월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH1_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "2월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH2_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "3월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH3_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "4월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH4_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "5월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH5_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "6월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH6_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "7월",
                                    align: "center",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH7_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "8월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH8_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "9월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH9_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "10월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH10_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "11월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH11_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridcolumn",
                                    text: "12월",
                                    columns: [
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_QTY",
                                            text: "수량",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
                                        },
                                        {
                                            xtype: "numbercolumn",
                                            dataIndex: "MONTH12_AMT",
                                            text: "금액",
                                            format: "0,000.0",
                                            summaryType: "sum",
                                            summaryRenderer: function (value, summaryData, dataIndex) {
                                                return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                            },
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
