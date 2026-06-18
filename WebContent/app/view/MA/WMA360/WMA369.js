Ext.define("iPlusERP.view.MA.WMA360.WMA369", {
    extend: "Ext.panel.Panel",
    xtype: "WMA369",
    controller: "WMA369Controller",
    viewModel: {
        type: "WMA369",
    },
    dockedItems: [
        {
            xtype: "commonToolbar2",
        },
    ],
    layout: {
        type: "vbox",
        align: "stretch",
    },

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
                    title: replaceLocale("매입전표현황"),
                    itemId: "tab_01",
                    layout: {
                        type: "hbox",
                        align: "stretch",
                    },
                    items: [
                        {
                            xtype: "gridpanel",
                            flex: 1,
                            itemId: "grid_01",
                            bind: {
                                store: "{store_01}",
                            },
                            plugins: [
                                {
                                    ptype: "gridexporter",
                                },
                            ],
                            stateful: true,
                            stateId: "WMA369_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                            ],
                            tbar: [
                                {
                                    xtype: "fieldset",
                                    itemId: 'fs_DetailSearch01',
                                    title: replaceLocale("상세검색"),
                                    flex: 1,
                                    collapsible: true,
                                    layout: {
                                        type: "vbox",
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
                                            layout: "hbox",
                                            defaults: {
                                                margin: "0 5 0 0",
                                            },
                                            items: [
                                                {
                                                    xtype: "button",
                                                    itemId: "btn_SearchDate01",
                                                    dfLink: "df_Search01",
                                                    text: "회계일",
                                                    iconAlign: "right",
                                                    ui: "btnCls_other3",
                                                    ytype: true,
                                                    menu: {
                                                        plain: true,
                                                        items: [
                                                            {
                                                                text: "기본",
                                                                gubun: "00",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1일",
                                                                gubun: "01",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1주",
                                                                gubun: "02",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1개월",
                                                                gubun: "03",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1년",
                                                                gubun: "04",
                                                                handler: "onBtn_Menu_Click",
                                                            },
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
                                                    itemId: "btn_SearchDate02",
                                                    dfLink: "df_Search02",
                                                    text: "입고일",
                                                    iconAlign: "right",
                                                    ui: "btnCls_other3",
                                                    ytype: true,
                                                    menu: {
                                                        plain: true,
                                                        items: [
                                                            {
                                                                text: "기본",
                                                                gubun: "00",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1일",
                                                                gubun: "01",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1주",
                                                                gubun: "02",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1개월",
                                                                gubun: "03",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            {
                                                                text: "1년",
                                                                gubun: "04",
                                                                handler: "onBtn_Menu_Click",
                                                            },
                                                            { xtype: "menuseparator" },
                                                            { text: "직접입력" },
                                                            {
                                                                xtype: "datefield",
                                                                itemId: "df_Search02_FromDate",
                                                                emptyText: "From",
                                                                padding: "5 0",
                                                                // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),

                                                                width: 130,
                                                            },
                                                            {
                                                                xtype: "datefield",
                                                                itemId: "df_Search02_ToDate",
                                                                emptyText: "To",
                                                                width: 130,
                                                                // value: new Date(),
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
                                                    ui: "btnCls_other3",
                                                    menu: {
                                                        plain: true,
                                                        defaults: {
                                                            padding: "5 0 0 0",
                                                        },
                                                        items: [
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchCustName",
                                                                name: "CUSTOMER_NAME",
                                                                emptyText: "구매처",
                                                                autoEl: {
                                                                    "data-qtip": "구매처",
                                                                },
                                                                inputType: "search",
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
                                                                itemId: "searchItemCode",
                                                                emptyText: "품목코드",
                                                                autoEl: {
                                                                    "data-qtip": "품목코드",
                                                                },
                                                                enableKeyEvents: true,
                                                            },
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchItemName",
                                                                emptyText: "품목명",
                                                                autoEl: {
                                                                    "data-qtip": "품목명",
                                                                },
                                                                enableKeyEvents: true,
                                                            },
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchItemSpec",
                                                                emptyText: "규격",
                                                                autoEl: {
                                                                    "data-qtip": "규격",
                                                                },
                                                                enableKeyEvents: true,
                                                            },
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchOrderNo",
                                                                emptyText: "발주번호",
                                                                autoEl: {
                                                                    "data-qtip": "발주번호",
                                                                },
                                                                enableKeyEvents: true,
                                                            },
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchInputNo",
                                                                emptyText: "입고번호",
                                                                autoEl: {
                                                                    "data-qtip": "입고번호",
                                                                },
                                                                enableKeyEvents: true,
                                                            },
                                                            {
                                                                xtype: "textfield",
                                                                itemId: "searchInputVcNo",
                                                                emptyText: "매입처리번호",
                                                                autoEl: {
                                                                    "data-qtip": "매입처리번호",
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
                                                    ui: "btnCls_other3",
                                                    ytype: true,
                                                    menu: {
                                                        plain: true,
                                                        defaults: {
                                                            padding: "5 0 0 0",
                                                        },
                                                        items: [
                                                            {
                                                                xtype: "tagfield",
                                                                itemId: "cbo_Plant",
                                                                emptyText: replaceLocale("사업장"),
                                                                autoEl: {
                                                                    "data-qtip": replaceLocale("사업장"),
                                                                },
                                                                queryMode: "local",
                                                                displayField: "CODE_NAME_FULL",
                                                                valueField: "CODE_ID2",
                                                                bind: {
                                                                    store: "{storeCombo_Plant}",
                                                                },
                                                                publishes: "value",
                                                                forceSelection: true,
                                                                filterPickList: true,
                                                                editable: true,
                                                            },

                                                            {
                                                                xtype: "tagfield",
                                                                itemId: "cbo_WareHouse",
                                                                emptyText: "창고",
                                                                autoEl: {
                                                                    "data-qtip": "창고",
                                                                },
                                                                queryMode: "local",
                                                                displayField: "WAREHOUSE_NAME",
                                                                valueField: "WAREHOUSE_CODE",
                                                                bind: {
                                                                    store: "{panelStore_WareHouse}",
                                                                },
                                                                publishes: "value",
                                                                forceSelection: true,
                                                                filterPickList: true,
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
                                                    xtype: "tbspacer",
                                                    flex: 1,
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: "textfield",
                                                    itemId: "tf_Search",
                                                    fieldLabel: "품목통합검색",
                                                    flex: 2,
                                                    checkChangeBuffer: 300,
                                                    enableKeyEvents: true,
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                            columns: [
                                {
                                    xtype: "rownumberer",
                                    text: "No",
                                    width: 40,
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        return "합계";
                                    },
                                },
                                {
                                    dataIndex: "INPUT_VC_NO",
                                    text: replaceLocale("매입처리번호"),
                                    width: 110,
                                    align: "center",
                                },
                                {
                                    xtype: "datecolumn",
                                    dataIndex: "ACCOUNT_DATE",
                                    text: replaceLocale("회계일"),
                                    exportStyle: {
                                        alignment: { horizontal: "Center" },
                                        width: 140,
                                    },
                                },
                                {
                                    dataIndex: "REGMAN_NAME",
                                    text: replaceLocale("매입등록자"),
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: replaceLocale("거래처명"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_TOTAL_AMT",
                                    text: replaceLocale("매입총금액"),
                                    format: "0,000",
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000") : 0;
                                    },
                                },
                                {
                                    dataIndex: "INPUT_GBN_NAME",
                                    text: replaceLocale("입고") + "<br>" + replaceLocale("구분"),
                                    width: 45,
                                },
                                {
                                    dataIndex: "ACDFNM",
                                    text: replaceLocale("품목") + "<br>" + replaceLocale("계정"),
                                },
                                {
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                },
                                {
                                    dataIndex: "MATERIAL_NAME",
                                    text: replaceLocale("품목명"),
                                },
                                {
                                    dataIndex: "MATERIAL_SPEC",
                                    text: replaceLocale("규격"),
                                },
                                {
                                    dataIndex: "MATERIAL_SPEC",
                                    text: replaceLocale("제조사"),
                                },
                                {
                                    dataIndex: "DRAWING_NO",
                                    text: replaceLocale("도면번호"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_UNIT_QTY",
                                    text: replaceLocale("결제중량") + "(kg)",
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_QTY",
                                    text: replaceLocale("결제수량"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "INPUT_UPRICE",
                                    text: replaceLocale("입고단가"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_PRICE",
                                    text: replaceLocale("결제금액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "VAT_PRICE",
                                    text: replaceLocale("부가세액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "TOT_PRICE",
                                    text: replaceLocale("합계금액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return parseFloat(value) > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    dataIndex: "ORDER_NO",
                                    text: replaceLocale("발주번호"),
                                    align: "center",
                                    width: 110,
                                },
                                {
                                    dataIndex: "INPUT_NO",
                                    text: replaceLocale("입고번호"),
                                    align: "center",
                                    width: 110,
                                },
                                {
                                    xtype: "datecolumn",
                                    dataIndex: "INPUT_DATE",
                                    text: replaceLocale("입고일"),
                                    exportStyle: {
                                        alignment: { horizontal: "Center" },
                                        width: 140,
                                    },
                                },
                                {
                                    dataIndex: "BIGO",
                                    text: replaceLocale("비고"),
                                },
                                {
                                    dataIndex: "T_ORDER_NO",
                                    text: replaceLocale("수주") + "/" + replaceLocale("생산") + "No",
                                    width: 110,
                                },
                                {
                                    dataIndex: "T_ITEM_NAME",
                                    text: replaceLocale("제품명"),
                                },

                                {
                                    dataIndex: "USE_NAME",
                                    text: replaceLocale("사용") + "<br>" + replaceLocale("용도"),
                                    width: 50,
                                },
                                {
                                    dataIndex: "WAREHOUSE_NAME",
                                    text: replaceLocale("창고명"),
                                },
                            ],
                        },
                    ],
                },

                {
                    title: replaceLocale("거래처별 매입전표집계"),
                    itemId: "tab_02",
                    layout: {
                        type: "hbox",
                        align: "stretch",
                    },
                    tbar: [
                        {
                            xtype: "fieldset",
                            itemId: 'fs_DetailSearch02',
                            title: replaceLocale("상세검색"),
                            flex: 1,
                            collapsible: true,
                            layout: {
                                type: "vbox",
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
                                    layout: "hbox",
                                    defaults: {
                                        margin: "0 5 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "button",
                                            itemId: "btn_SearchDate03",
                                            dfLink: "df_Search03",
                                            text: "회계일",
                                            iconAlign: "right",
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
                                                        itemId: "df_Search03_FromDate",
                                                        emptyText: "From",
                                                        padding: "5 0",
                                                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                        width: 130,
                                                    },
                                                    {
                                                        xtype: "datefield",
                                                        itemId: "df_Search03_ToDate",
                                                        emptyText: "To",
                                                        width: 130,
                                                        value: new Date(),
                                                    },
                                                    {
                                                        xtype: "button",
                                                        itemId: "btn_Apply01",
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
                                            itemId: "btn_SearchDate04",
                                            dfLink: "df_Search04",
                                            text: "입고일",
                                            iconAlign: "right",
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
                                                        itemId: "df_Search04_FromDate",
                                                        emptyText: "From",
                                                        padding: "5 0",
                                                        // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),

                                                        width: 130,
                                                    },
                                                    {
                                                        xtype: "datefield",
                                                        itemId: "df_Search04_ToDate",
                                                        emptyText: "To",
                                                        width: 130,
                                                        // value: new Date(),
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
                                            text: "선택사항",
                                            iconAlign: "right",
                                            ui: "btnCls_other3",
                                            ytype: true,
                                            menu: {
                                                plain: true,
                                                defaults: {
                                                    padding: "5 0 0 0",
                                                },
                                                items: [
                                                    {
                                                        xtype: "tagfield",
                                                        itemId: "cbo_Plant01",
                                                        emptyText: replaceLocale("사업장"),
                                                        autoEl: {
                                                            "data-qtip": replaceLocale("사업장"),
                                                        },
                                                        queryMode: "local",
                                                        displayField: "CODE_NAME_FULL",
                                                        valueField: "CODE_ID2",
                                                        bind: {
                                                            store: "{storeCombo_Plant01}",
                                                        },
                                                        publishes: "value",
                                                        forceSelection: true,
                                                        filterPickList: true,
                                                        editable: true,
                                                    },

                                                    {
                                                        xtype: "tagfield",
                                                        itemId: "cbo_WareHouse01",
                                                        emptyText: "창고",
                                                        autoEl: {
                                                            "data-qtip": "창고",
                                                        },
                                                        queryMode: "local",
                                                        displayField: "WAREHOUSE_NAME",
                                                        valueField: "WAREHOUSE_CODE",
                                                        bind: {
                                                            store: "{panelStore_WareHouse01}",
                                                        },
                                                        publishes: "value",
                                                        forceSelection: true,
                                                        filterPickList: true,
                                                        editable: true,
                                                    },
                                                    {
                                                        xtype: "combobox",
                                                        itemId: "cbo_InputGbn01",
                                                        emptyText: replaceLocale("입고구분"),
                                                        autoEl: {
                                                            "data-qtip": replaceLocale("입고구분"),
                                                        },
                                                        queryMode: "local",
                                                        displayField: "CODE_NAME",
                                                        valueField: "CODE_ID",
                                                        bind: {
                                                            store: "{cboStore_InputGbn01}",
                                                        },
                                                        value: "2",
                                                    },
                                                    {
                                                        xtype: "toolbar",
                                                        padding: "5 0",
                                                        items: [
                                                            {
                                                                xtype: "button",
                                                                itemId: "btn_OptionApply01",
                                                                ui: "btnCls_other2",
                                                                text: "적용하기",
                                                            },
                                                            "->",
                                                            {
                                                                xtype: "button",
                                                                itemId: "btn_OptionReset01",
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
                    items: [
                        {
                            xtype: "gridpanel",
                            flex: 0.45,
                            itemId: "grid_02",
                            columnLines: true,
                            bind: {
                                store: "{store_02}",
                            },
                            plugins: [
                                {
                                    ptype: "gridexporter",
                                },
                            ],
                            viewConfig: {
                                emptyText: "<center>데이터가 없습니다.</center>",
                                stripeRows: false,
                                enableTextSelection: true,
                            },
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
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
                                    text: replaceLocale("선택"),
                                    width: 50,
                                    dataIndex: "SELECT",
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: replaceLocale("거래처"),
                                    width: 150,
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "TOT_PRICE",
                                    text: replaceLocale("공급가액"),
                                    format: "0,000.0",
                                    width: 220,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "gridpanel",
                            flex: 1,
                            itemId: "grid_03",
                            split: true,
                            columnLines: true,
                            bind: {
                                store: "{store_03}",
                            },
                            viewConfig: {
                                emptyText: "<center>데이터가 없습니다.</center>",
                                stripeRows: false,
                                enableTextSelection: true,
                            }, features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                                {
                                    ftype: "grouping",
                                    groupHeaderTpl: new Ext.XTemplate(
                                        '<div style="background-color: #c8c8b4; padding: 5px 10px; border-radius: 4px;">',
                                        '<span style="color:black; font-weight:bold;">',
                                        "{name} ",
                                        "(",
                                        '<span style="color:#1a73e8;">결제금액 : {[this.getSupply(values.children)]}</span>',
                                        " / ",
                                        '<span style="color:#f57c00;">부가세 : {[this.getVat(values.children)]}</span>',
                                        " / ",
                                        '<span style="color:#d32f2f;">합계 : {[this.getSum(values.children)]}</span>',
                                        ")",
                                        "</span>",
                                        "</div>",
                                        {
                                            // 합계 (기존)
                                            getSum: function (records) {
                                                var sum = 0;
                                                Ext.Array.each(records, function (rec) {
                                                    sum += Number(rec.get("TOT_PRICE") || 0);
                                                });
                                                return Ext.util.Format.number(sum, "0,000.0");
                                            },

                                            // 🔥 공급가액 추가
                                            getSupply: function (records) {
                                                var supply = 0;
                                                Ext.Array.each(records, function (rec) {
                                                    supply += Number(rec.get("SETTLE_PRICE") || 0);
                                                });
                                                return Ext.util.Format.number(supply, "0,000.0");
                                            },
                                            // 🔥 부가세 추가
                                            getVat: function (records) {
                                                var vat = 0;
                                                Ext.Array.each(records, function (rec) {
                                                    vat += Number(rec.get("VAT_PRICE") || 0);
                                                });
                                                return Ext.util.Format.number(vat, "0,000.0");
                                            }
                                        }
                                    ),
                                    hideGroupedHeader: true,
                                    enableGroupingMenu: false,
                                    startCollapsed: false,
                                },
                            ],

                            // features: [
                            //     {
                            //         ftype: "summary",
                            //         dock: "top",
                            //     },
                            //     {
                            //         ftype: "grouping",
                            //         groupHeaderTpl: new Ext.XTemplate(
                            //             '<span style="color:black; font-weight:bold;">',
                            //             "{name} (합계 : {[this.getSum(values.children)]})",
                            //             "</span>",
                            //             {
                            //                 getSum: function (records) {
                            //                     var sum = 0;
                            //                     Ext.Array.each(records, function (rec) {
                            //                         sum += Number(rec.get("TOT_PRICE") || 0);
                            //                     });
                            //                     return Ext.util.Format.number(sum, "0,000.0");
                            //                 },
                            //             }
                            //         ),
                            //         hideGroupedHeader: true,
                            //         enableGroupingMenu: false,
                            //         startCollapsed: false,
                            //     },
                            // ],
                            tbar: [
                                "->",
                                {
                                    xtype: "button",
                                    text: replaceLocale("조회"),
                                    itemId: "btn_onView_grid03",
                                    iconCls: "x-fa fa-search",
                                    ui: "btnCls_other2",
                                },
                                {
                                    xtype: "button",
                                    text: replaceLocale("출력"),
                                    itemId: "btn_onPrint_grid03",
                                    iconCls: "x-fa fa-print",
                                    ui: "btnCls_other2",
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'component',
                                            html:
                                                '<form id="viewerForm_WMA369">' +
                                                '<input type="hidden" name="FACTORY_CODE">' +
                                                '<input type="hidden" name="ACCOUNT_DATE_FR">' +
                                                '<input type="hidden" name="ACCOUNT_DATE_TO">' +
                                                '<input type="hidden" name="INPUT_DATE_FR">' +
                                                '<input type="hidden" name="INPUT_DATE_TO">' +
                                                '<input type="hidden" name="CUSTOMER_CODE">' +
                                                '<input type="hidden" name="PLANT_CODE">' +
                                                '<input type="hidden" name="WAREHOUSE_CODE">' +
                                                '<input type="hidden" name="INPUT_GBN">' +
                                                '</form>',
                                        },
                                    ],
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
                                    dataIndex: "INPUT_VC_NO",
                                    text: replaceLocale("매입전표번호"),
                                    width: 110,
                                    align: "center",
                                },
                                {
                                    xtype: "datecolumn",
                                    dataIndex: "ACCOUNT_DATE",
                                    text: replaceLocale("회계일"),
                                    align: "center",
                                },
                                {
                                    dataIndex: "REGMAN_NAME",
                                    text: replaceLocale("매입등록자"),
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: replaceLocale("거래처명"),
                                },
                                {
                                    dataIndex: "INPUT_GBN_NAME",
                                    text: replaceLocale("입고") + "<br>" + replaceLocale("구분"),
                                },
                                {
                                    dataIndex: "ACDFNM",
                                    text: replaceLocale("품목계정"),
                                },
                                {
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                },
                                {
                                    dataIndex: "MATERIAL_NAME",
                                    text: replaceLocale("품목명"),
                                },
                                {
                                    dataIndex: "MATERIAL_SPEC",
                                    text: replaceLocale("규격"),
                                },
                                {
                                    dataIndex: "MANUFACTORY",
                                    text: replaceLocale("제조사"),
                                },
                                {
                                    dataIndex: "DRAWING_NO",
                                    text: replaceLocale("도면번호"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_UNIT_QTY",
                                    format: "0,000.0",
                                    editor: null,
                                    text: replaceLocale("결제중량") + "<br>" + "(kg)",
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_QTY",
                                    editor: null,
                                    text: replaceLocale("결제수량"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "INPUT_UPRICE",
                                    format: "0,000.0",
                                    editor: null,
                                    text: replaceLocale("결제단가"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_PRICE",
                                    editor: null,
                                    text: replaceLocale("결제금액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "VAT_PRICE",
                                    editor: null,
                                    text: replaceLocale("부가세액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "TOT_PRICE",
                                    editor: null,
                                    text: replaceLocale("합계금액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                                {
                                    dataIndex: "ORDER_NO",
                                    text: replaceLocale("발주번호"),
                                },
                                {
                                    dataIndex: "INPUT_NO",
                                    text: replaceLocale("입고번호"),
                                },
                                {
                                    dataIndex: "BIGO",
                                    text: replaceLocale("비고"),
                                },
                                {
                                    dataIndex: "T_ORDER_NO",
                                    text: replaceLocale("수주") + "/" + replaceLocale("생산") + "No",
                                },
                                {
                                    dataIndex: "T_ITEM_CODE",
                                    text: replaceLocale("제품코드"),
                                },
                                {
                                    dataIndex: "T_ITEM_NAME",
                                    text: replaceLocale("제품명"),
                                },
                                {
                                    dataIndex: "USE_NAME",
                                    text: replaceLocale("사용용도"),
                                },
                                {
                                    dataIndex: "WAREHOUSE_NAME",
                                    text: replaceLocale("창고명"),
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
