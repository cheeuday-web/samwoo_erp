Ext.define("iPlusERP.view.MA.WMA100.WMA107_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA107_VW",
    controller: "WMA107_CT",
    viewModel: {
        type: "WMA107_ST",
    },
    dockedItems: [
        {
            xtype: "commonToolbar2",
        },
    ],
    tbar: [
        {
            xtype: "fieldset",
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
                                    xtype: "button",
                                    itemId: "btn_SearchDate01",
                                    dfLink: "df_Search01",
                                    text: "구매요청일",
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                                            { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                                            { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                                            { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                                            { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                                            { xtype: "menuseparator" },
                                            { text: "직접입력" },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_FromDate",
                                                emptyText: "From",
                                                padding: "5 0",
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_ToDate",
                                                emptyText: "To",
                                                width: 130,
                                                value: new Date(),
                                            },
                                            {
                                                xtype: "button",
                                                itemId: "btn_Apply",
                                                margin: 5,
                                                gubun: "05",
                                                ui: "btnCls_other2",
                                                text: "적용하기",
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: "button",
                                    ytype: true,
                                    text: "검색어",
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "textfield",
                                                itemId: "tfCustName",
                                                name: "CUSTOMER_NAME",
                                                emptyText: "구매처",
                                                autoEl: {
                                                    "data-qtip": "구매처",
                                                },
                                                enableKeyEvents: true,
                                                triggers: {
                                                    search: {
                                                        cls: "x-form-search-trigger",
                                                        hideOnReadOnly: false,
                                                        handler: "onOpenWindow",
                                                    },
                                                },
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "tfCustCode",
                                                name: "CUSTOMER_CODE",
                                                emptyText: "구매처코드",
                                                autoEl: {
                                                    "data-qtip": "구매처코드",
                                                },
                                                enableKeyEvents: true,
                                                hidden: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "tf_Search",
                                                emptyText: "품목검색",
                                                autoEl: {
                                                    "data-qtip": "품목검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "toolbar",
                                                padding: "5 0",
                                                items: [
                                                    {
                                                        xtype: "button",
                                                        itemId: "btn_Search",
                                                        ui: "btnCls_other2",
                                                        text: "검색",
                                                    },
                                                    "->",
                                                    {
                                                        xtype: "button",
                                                        itemId: "btn_SearchReset",
                                                        ui: "btnCls_other3",
                                                        text: "초기화",
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: "button",
                                    text: "선택사항",
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "combobox",
                                                itemId: "cboFactory",
                                                emptyText: "사업장",
                                                autoEl: {
                                                    "data-qtip": "사업장",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{cboStore_Factory}",
                                                },
                                                forceSelection: true,
                                                hidden: true,
                                            },
                                            {
                                                xtype: "tagfield",
                                                itemId: "cboPlant",
                                                emptyText: replaceLocale("사업장"),
                                                autoEl: {
                                                    "data-qtip": "사업장",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME_FULL",
                                                valueField: "CODE_ID2",
                                                bind: {
                                                    store: "{storeCombo_Plant}",
                                                },
                                                publishes: "value",
                                                forceSelection: true,
                                                editable: true,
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
                            ],
                        },
                    ],
                },
            ],
        },
    ],
    layout: "fit",
    items: [
        {
            xtype: "grid",
            itemId: "grid_01",
            flex: 1,
            bind: {
                store: "{store_01}",
            },
            stateful: true,
            stateId: "WMA107_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
            viewConfig: {
                emptyText: "<center>조회내역이 없습니다.</center>",
                stripeRows: false,
                enableTextSelection: true,
                // getRowClass: function (record) {
                //   return 'boldText';
                // },
            },
            features: [
                {
                    ftype: "summary",
                    dock: "top",
                },
            ],
            plugins: [
                {
                    ptype: "gridexporter",
                },
                {
                    ptype: "cellediting",
                    clicksToEdit: 1,
                },
            ],
            columns: [
                {
                    xtype: "rownumberer",
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return "합계";
                    },
                },
                {
                    xtype: "checkcolumn",
                    dataIndex: "ORDER_CLOSING_FLAG",
                    text: replaceLocale("발주대기<br>마감"),
                    headerCheckbox: false,
                    readOnly: true,
                    // locked: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PURCHASE_CNFRM_NO",
                    text: replaceLocale("구매확정번호"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 140,
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "CNFRM_DATE",
                    text: replaceLocale("확정일"),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CNFRM_EMP_NAME",
                    text: replaceLocale("확정자"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PURCHASE_REQ_NO",
                    text: replaceLocale("구매요청번호"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REQ_EMP_NAME",
                    text: replaceLocale("요청자"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REQ_DEPT_NAME",
                    text: replaceLocale("요청부서"),
                    exportStyle: {
                        width: 160,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CUSTOMER_NAME",
                    text: replaceLocale("구매처"),
                    exportStyle: {
                        width: 200,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_FLAG_NAME",
                    text: replaceLocale("품목<br>계정"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_CODE",
                    text: replaceLocale("품목코드"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_NAME",
                    text: replaceLocale("품목명"),
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_SPEC",
                    text: replaceLocale("규격"),
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PART_NO",
                    text: replaceLocale("Part No"),
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MANUFACTORY",
                    text: replaceLocale("제조사"),
                    exportStyle: {
                        width: 200,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "UNIT_NAME",
                    text: replaceLocale("단위"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 100,
                    },
                    width: 50,
                },

                {
                    xtype: "datecolumn",
                    dataIndex: "DELIVERY_DATE",
                    text: replaceLocale("요청납기일"),
                    editor: null,
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "CNFRM_DELIVERY_DATE",
                    text: replaceLocale("확정납기일"),
                    editor: null,
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                    cls: "columnCls01",
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "REQ_QTY",
                    text: replaceLocale("요청수량"),
                    editor: null,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "color:#32404E";
                            return value > 0 ? value : "";
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = value;
                        } else {
                            value = "0";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PURCHASE_QTY",
                    text: replaceLocale("확정수량"),
                    editor: null,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "color:#32404E";
                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = value;
                        } else {
                            value = "0";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            return value > 0 ? value : "";
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PURCHASE_UPRICE",
                    text: replaceLocale("단가"),
                    editor: null,
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 160,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = value;
                        } else {
                            value = "0";
                        }
                        return value;
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_QTY",
                    text: replaceLocale("발주량"),
                    editor: null,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "color:#32404E";
                            return value > 0 ? value : "";
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = value;
                        } else {
                            value = "0";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            return value > 0 ? value : "";
                        }
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "USE_NAME",
                    text: replaceLocale("사용용도"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CURRENCY_NAME",
                    text: replaceLocale("통화명"),
                    hidden: true,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PURCHASE_FUPRICE",
                    text: replaceLocale("외화단가"),
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CURRENCY_NAME",
                    text: replaceLocale("외화금액"),
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "WAREHOUSE_NAME",
                    text: replaceLocale("창고명"),
                    exportStyle: {
                        width: 160,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REFERENCE",
                    text: replaceLocale("비고(요청)"),
                    exportStyle: {
                        width: 290,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CNFRM_REFERENCE",
                    text: replaceLocale("비고(확정)"),
                    exportStyle: {
                        width: 290,
                    },
                },
            ],
        },
    ],
});
