Ext.define("iPlusERP.view.MA.WMA200.WMA202_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA202_VW",
    requires: ["iPlusERP.controller.MA.WMA200.WMA202_CT", "iPlusERP.store.MA.WMA200.WMA202_ST"],
    controller: "WMA202_CT",
    viewModel: {
        type: "WMA202_ST",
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
                    layout: "hbox",
                    defaults: {
                        // flex: 1,
                        margin: "0 5 5 0",
                    },
                    items: [
                        {
                            xtype: "button",
                            itemId: "btn_SearchDate01",
                            dfLink: "df_Search01",
                            text: "발주일",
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
                            itemId: "btn_SearchDate02",
                            dfLink: "df_Search02",
                            text: "납기일",
                            iconAlign: "right",
                            // iconCls: 'x-fa fa-caret-down',
                            ui: "btnCls_other3",
                            ytype: true,
                            hidden: true,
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
                                        itemId: "df_Search02_FromDate",
                                        emptyText: "From",
                                        padding: "5 0",
                                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                        width: 130,
                                    },
                                    {
                                        xtype: "datefield",
                                        itemId: "df_Search02_ToDate",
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
                            itemId: "btn_SearchDate03",
                            dfLink: "df_Search03",
                            text: "반입일",
                            iconAlign: "right",
                            // iconCls: 'x-fa fa-caret-down',
                            ui: "btnCls_other3",
                            ytype: true,
                            hidden: true,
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
                                        itemId: "searchCustName",
                                        emptyText: "거래처통합검색",
                                        autoEl: {
                                            "data-qtip": "거래처통합검색",
                                        },
                                        enableKeyEvents: true,
                                    },
                                    {
                                        xtype: "textfield",
                                        itemId: "searchChargeName",
                                        emptyText: "발주자통합검색",
                                        autoEl: {
                                            "data-qtip": "발주자통합검색",
                                        },
                                        enableKeyEvents: true,
                                    },

                                    {
                                        xtype: "textfield",
                                        itemId: "searchOrderNo",
                                        emptyText: "발주번호검색",
                                        autoEl: {
                                            "data-qtip": "발주번호검색",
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
                                        xtype: "tagfield",
                                        itemId: "cbo_Plant",
                                        emptyText: "사업장",
                                        autoEl: {
                                            "data-qtip": "사업장",
                                        },
                                        queryMode: "local",
                                        displayField: "CODE_NAME",
                                        valueField: "CODE_ID",
                                        bind: {
                                            store: "{storeCombo_Plant}",
                                        },
                                        publishes: "value",
                                        filterPickList: true,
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
                        {
                            xtype: "tbspacer",
                            flex: 1,
                        },
                        {
                            xtype: "textfield",
                            itemId: "searchItem",
                            flex: 0.5,
                            fieldLabel: "품목통합검색",
                            labelWidth: 70,
                            emptyText: "계정, 품목코드, 품목명, 규격, 제조사",
                            enableKeyEvents: true,
                        },
                    ],
                },
            ],
        },
        {
            xtype: "component",
            hidden: true,
            html:
                '<form id="printForm_WMA202">' +
                '<input name="FACTORY_CODE">' +
                '<input name="ORDER_NO">' +
                '<input name="EMPLOYEE_NO">' +
                '<input name="TITLE">' +
                "</form>",
        },
        {
            xtype: "fieldcontainer",
            layout: "hbox",
            hidden: true,
            items: [
                {
                    xtype: "component",
                    html: '<form id="viewerForm_WSA311">' + '<input name="ORDER_NO">' + "</form>",
                },
            ],
        },
    ],
    layout: {
        type: "hbox",
        align: "stretch",
    },

    items: [
        {
            xtype: "gridpanel",
            region: "center",
            split: false,
            itemId: "OrderMainList",
            bind: {
                store: "{gridStore_OrderMainList}",
            },
            flex: 1,
            padding: 0,
            style: "text-align:center;",
            stateful: true,
            stateId: "WMA202_VW_OrderMainList_v1" + window.sessionStorage.getItem("loginFlagUser"),
            columns: [
                {
                    xtype: "rownumberer",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORDER_NO",
                    text: replaceLocale("발주번호"),
                    width: 110,
                    renderer: function (value, meta, record) {
                        meta.tdCls = "fontImpotantCls";
                        return value;
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_NAME",
                    text: replaceLocale("품목"),
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "ORDER_DATE",
                    text: replaceLocale("발주일"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CF_CHARGE_NAME",
                    text: replaceLocale("발주자"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CUSTOMER_NAME",
                    text: replaceLocale("구매처"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_CODE",
                    text: replaceLocale("MATERIAL_CODE"),
                    hidden: true,
                },

                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_TOTAL_AMT",
                    text: replaceLocale("<strong>발주총금액</strong>"),
                    hidden: true,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ADV_PAY",
                    text: replaceLocale("선급금액"),
                    hidden: true,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_TOTAL_QTY",
                    text: replaceLocale("총발주량"),
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CURRENCY_NAME",
                    text: replaceLocale("외화통화"),
                    hidden: true,
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "OPMAN_NAME",
                    text: replaceLocale("발주작성자"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "STATUS_GBN_NAME",
                    text: replaceLocale("발주상태"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "BUSINESS_NO",
                    text: replaceLocale("구매처사업자번호"),
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PLANT_NAME",
                    text: replaceLocale("사업장"),
                    hidden: true,
                },
            ],
        },
        {
            xtype: "tabpanel",
            flex: 3,
            split: true,
            dockedItems: [
                {
                    xtype: "form",
                    itemId: "form_Main",
                    trackResetOnLoad: true,
                    flex: 1,
                    hideLabel: true,
                    margin: 0,
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    items: [
                        {
                            xtype: "fieldset",
                            flex: 1,
                            margin: "0 0 1 0",
                            style: "border:2px solid " + gPointColor2,
                            layout: {
                                type: "vbox",
                                align: "stretch",
                            },
                            collapsible: true,
                            items: [
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "발주번호",
                                            name: "ORDER_NO",
                                            itemId: "regOrderNo",
                                            readOnly: true,
                                            readOnlyCls: "fieldReadOnlyCls",
                                        },
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "수입구분",
                                            name: "IMPORT_FLAG",
                                            bind: {
                                                store: "{cboStore_ImportGbn}",
                                            },
                                            itemId: "cboImport",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "IMPORT_FLAG_NAME",
                                            valueField: "IMPORT_FLAG",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            renderer: "onRenderer_Import",
                                            readOnlyCls: "fieldReadOnlyCls",
                                            value: 0,
                                        },
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "발주상태",
                                            name: "STATUS_GBN",
                                            bind: {
                                                store: "{cboStore_StatusGbn}",
                                            },
                                            itemId: "cboStatus",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "STATUS_GBN_NAME",
                                            valueField: "STATUS_GBN",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            renderer: "onRenderer_Status",
                                            readOnlyCls: "fieldReadOnlyCls",
                                            value: 1,
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "작성자",
                                            itemId: "regOpmanName",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "작성자코드",
                                            itemId: "regOpmanCode",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "datefield",
                                            fieldLabel: "발주일",
                                            name: "ORDER_DATE",
                                            itemId: "regOrderDate",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            readOnlyCls: "fieldReadOnlyCls",
                                            editable: false,
                                            value: new Date(),
                                        },
                                        // {
                                        //   xtype: "combobox",
                                        //   fieldLabel: "결제조건",
                                        //   name: "SETTLE_COON_CODE",
                                        //   bind: {
                                        //     store: "{cbostore_Settle}",
                                        //   },
                                        //   itemId: "combo_01",
                                        //   editable: false,
                                        //   queryMode: "local",
                                        //   displayField: "CODE_NAME",
                                        //   valueField: "CODE_ID",
                                        //   beforeLabelTextTpl: [
                                        //     '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                        //   ],
                                        //   renderer: "onRenderer_Settle",
                                        //   // readOnlyCls: "fieldReadOnlyCls",
                                        //   // value: "002",
                                        // },
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "결제조건",
                                            name: "SETTLE_COND_CODE",
                                            bind: {
                                                store: "{cbostore_Settle}",
                                            },
                                            itemId: "combo_01",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "CODE_NAME_FULL",
                                            valueField: "CODE_ID2",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            renderer: "onRenderer_Settle",
                                            value: "002",
                                            readOnlyCls: "fieldReadOnlyCls",
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "",
                                            name: "SETTLE_COND_NAME",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "",
                                            name: "SETTLE_COND_CODE2",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "",
                                            name: "SETTLE_COND_CODE1",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "작성부서",
                                            name: "Department_Name",
                                            itemId: "regDeptName",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            inpuyType: "search",
                                            triggers: {
                                                search: {
                                                    cls: "x-form-search-trigger",
                                                    hideOnReadOnly: false,
                                                    handler: "onOpenWindow",
                                                },
                                            },
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "작성부서코드",
                                            name: "Department_Code",
                                            itemId: "regDeptCode",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            name: "OPTIME2",
                                            fieldLabel: "변경일시",
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "구매처",
                                            name: "CUSTOMER_NAME",
                                            itemId: "regCustName",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            enableKeyEvents: true,
                                            inpuyType: "search",
                                            triggers: {
                                                search: {
                                                    cls: "x-form-search-trigger",
                                                    hideOnReadOnly: true,
                                                    handler: "onOpenWindow",
                                                },
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                            editable: false,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "구매처코드",
                                            name: "CUSTOMER_CODE",
                                            itemId: "regCustCode",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "입고창고",
                                            name: "WAREHOUSE_NAME",
                                            itemId: "regWareHouseName",
                                            enableKeyEvents: true,
                                            inpuyType: "search",
                                            triggers: {
                                                search: {
                                                    cls: "x-form-search-trigger",
                                                    hideOnReadOnly: true,
                                                    handler: "onOpenWindow",
                                                },
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "사용용도",
                                            itemId: "txtUseName",
                                            enableKeyEvents: true,
                                            inpuyType: "search",
                                            triggers: {
                                                search: {
                                                    cls: "x-form-search-trigger",
                                                    hideOnReadOnly: true,
                                                    handler: "onOpenWindow",
                                                },
                                            },
                                            value: "생산",
                                            readOnlyCls: "fieldReadOnlyCls",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "사용용도코드",
                                            itemId: "txtUseCode",
                                            hidden: true,
                                            enableKeyEvents: true,
                                            value: "001",
                                        },
                                        {
                                            xtype: "combobox",
                                            itemId: "cboOrderGbn",
                                            name: "ORDER_GBN_CODE",
                                            fieldLabel:
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                                replaceLocale("발주구분"),
                                            queryMode: "local",
                                            displayField: "GBN_NAME",
                                            valueField: "GBN_CODE",

                                            bind: {
                                                store: "{cboStore_OrderGBN}",
                                            },
                                            editable: false,
                                            enableKeyEvents: true,
                                            readOnlyCls: "fieldReadOnlyCls",
                                        },
                                        {
                                            xtype: "checkboxfield",
                                            name: "PRINT_FLAG",
                                            boxLabel: "업체송부여부",
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "입고창고코드",
                                            name: "WAREHOUSE_CODE",
                                            itemId: "regWareHouseCode",
                                            hidden: true,
                                        },
                                        {
                                            xtype: "button",
                                            itemId: "WMA202_btnAcc",
                                            text: "선급금전표처리",
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "납품처",
                                            itemId: "WMA202_tfVendor",
                                            name: "GETSPOT",
                                            inputType: "search",
                                            triggers: {
                                                search: {
                                                    cls: "x-form-search-trigger",
                                                    hideOnReadOnly: true,
                                                    handler: "onOpenWindow",
                                                },
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                            editable: true,
                                        },
                                        {
                                            xtype: "textfield",
                                            itemId: "WMA202_tfVendor_Addr",
                                            fieldLabel: "납품처주소",
                                            name: "GETADD",
                                            width: 560,
                                            readOnlyCls: "fieldReadOnlyCls",
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "textfield",
                                            width: 845,
                                            fieldLabel: "참고사항",
                                            name: "REFERENCE",
                                            itemId: "tf_Refference",
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: "fieldset",
                            layout: {
                                type: "vbox",
                                align: "stretch",
                            },
                            style: "border:2px solid " + gPointColor2,
                            collapsible: true,
                            hidden: false,
                            items: [
                                {
                                    xtype: "fieldcontainer",
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: "hbox",
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    hidden: false,
                                    items: [
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "외화통화",
                                            itemId: "cboCurrency",
                                            name: "CURRENCY_CODE",
                                            editable: false,
                                            queryMode: "local",
                                            displayField: "CURRENCY_NAME",
                                            valueField: "CURRENCY_CODE",
                                            bind: {
                                                store: "{storeCombo_Currency}",
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                            inputType: "search",
                                            editable: true,
                                        },
                                        {
                                            xtype: "numberfield",
                                            fieldLabel: "환율",
                                            itemId: "nf_CURRENCY_RATE",
                                            name: "CURRENCY_RATE",
                                            value: 0,
                                            decimalPrecision: 2,
                                            fieldStyle: "text-align:right;",
                                            selectOnFocus: true,
                                            hideTrigger: true,
                                            keyNavEnabled: false,
                                            mouseWheelEnabled: false,
                                            readOnlyCls: "fieldReadOnlyCls",
                                            editable: true,
                                        },
                                        {
                                            xtype: "displayfield",
                                            itemId: "df_Currency",
                                            value: '<font color="#FF696A"><i class="fa fa-info-circle" aria-hidden="true"></i> 발주일의 한국수출입은행 고시 환율을 실시간으로 취득한 결과입니다.</font>',
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: "hbox",
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    padding: "0 0 1 0",
                                    hidden: false,
                                    items: [
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "부가세구분",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            itemId: "combo_vat_flag",
                                            name: "TAX_FLAG",
                                            editable: false,
                                            allowBlank: false,
                                            queryMode: "local",
                                            displayField: "CODE_NAME",
                                            valueField: "CODE_ID",
                                            bind: {
                                                store: "{cbostore_VatFlag}",
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                            value: "1",
                                        },
                                        {
                                            xtype: "combobox",
                                            fieldLabel: "부가세여부",
                                            beforeLabelTextTpl: [
                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                            ],
                                            itemId: "combo_vat_gbn",
                                            name: "VAT_GBN",
                                            editable: false,
                                            allowBlank: false,
                                            queryMode: "local",
                                            displayField: "CODE_NAME",
                                            valueField: "CODE_ID",
                                            bind: {
                                                store: "{cbostore_VatGbn}",
                                            },
                                            readOnlyCls: "fieldReadOnlyCls",
                                            value: "0",
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                    },
                                    defaults: {
                                        margin: "0 10 0 0",
                                    },
                                    items: [
                                        {
                                            xtype: "numberfield",
                                            fieldLabel: "공급가액",
                                            name: "ORDER_TOTAL_AMT2",
                                            fieldStyle: "text-align:right;",
                                            labelStyle: "font-weight:bold;color:red;",
                                            decimalPrecision: 1,
                                            allowBlank: true,
                                            selectOnFocus: true,
                                            hideTrigger: true,
                                            keyNavEnabled: false,
                                            mouseWheelEnabled: false,
                                            readOnly: true,
                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                        },
                                        {
                                            xtype: "numberfield",
                                            name: "ORDER_TOTAL_VAT",
                                            fieldStyle: "text-align:right;",
                                            fieldLabel: "부가세액",
                                            decimalPrecision: 1,
                                            allowBlank: true,
                                            selectOnFocus: true,
                                            hideTrigger: true,
                                            keyNavEnabled: false,
                                            mouseWheelEnabled: false,
                                            readOnly: true,
                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                        },
                                        {
                                            xtype: "numberfield",
                                            name: "ORDER_TOTAL_AMT",
                                            fieldStyle: "text-align:right;",
                                            fieldLabel: "합계액",
                                            decimalPrecision: 1,
                                            allowBlank: true,
                                            selectOnFocus: true,
                                            hideTrigger: true,
                                            keyNavEnabled: false,
                                            mouseWheelEnabled: false,
                                            readOnly: true,
                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                        },
                                        {
                                            xtype: "numberfield",
                                            name: "ORDER_TOTAL_FAMT",
                                            fieldStyle: "text-align:right;",
                                            fieldLabel: "총외화금액",
                                            decimalPrecision: 1,
                                            allowBlank: true,
                                            selectOnFocus: true,
                                            hideTrigger: true,
                                            keyNavEnabled: false,
                                            mouseWheelEnabled: false,
                                            readOnly: true,
                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                            hidden: true,
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    hidden: true,
                    xtype: "toolbar",
                    flex: 1,
                    dock: "top",
                    padding: 0,
                    layout: {
                        type: "hbox",
                        padding: "0 0 5 0",
                    },
                    items: [
                        {
                            xtype: "fieldset",
                            flex: 1,
                            margin: 0,
                            collapsed: true,
                            collapsible: true,
                            title: "거래처담당정보",
                            layout: {
                                type: "vbox",
                                align: "stretch",
                            },
                            items: [
                                {
                                    xtype: "fieldcontainer",
                                    fieldLabel: "Label",
                                    hideLabel: true,
                                    layout: {
                                        type: "hbox",
                                        align: "stretch",
                                        padding: "0 0 1px 0",
                                    },
                                    items: [
                                        {
                                            xtype: "textfield",
                                            name: "CUST_CHARGE_NAME",
                                            itemId: "regCustChrgeName",
                                            fieldLabel: "거래처담당자",
                                        },
                                        {
                                            xtype: "textfield",
                                            fieldLabel: "거래처담당HP",
                                            name: "CUST_CHARGE_HP",
                                            itemId: "regCustChrgeHP",
                                        },
                                        {
                                            xtype: "textfield",
                                            name: "CUST_FAX",
                                            itemId: "regCustChrgeFAX",
                                            fieldLabel: "거래처담당FAX",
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
                    xtype: "gridpanel",
                    title: "발주품목 내역",
                    flex: 1,
                    itemId: "OrderDetailList",
                    split: true,
                    columnLines: true,
                    stateful: true,
                    stateId: "WMA202_VW_OrderDetailList_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    bind: {
                        store: "{gridStore_OrderDetailList}",
                    },
                    features: [
                        {
                            ftype: "summary",
                            dock: "bottom",
                        },
                    ],
                    plugins: [
                        {
                            ptype: "cellediting",
                            clicksToEdit: 1,
                        },
                    ],
                    viewConfig: {
                        emptyText: "<center>조회내역이 없습니다.</center>",
                        stripeRows: false,
                        enableTextSelection: true,
                    },

                    tbar: [
                        {
                            xtype: "datefield",
                            itemId: "dtDeliveryDate",
                            fieldLabel: "납기일",
                            listeners: {
                                afterrender: function (value) {
                                    var now = new Date();
                                    this.setValue(now);
                                },
                            },
                        },
                        {
                            xtype: "button",
                            itemId: "btn_Delivery_Apply",
                            text: replaceLocale("적용"),
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "datefield",
                            itemId: "dtPayPlanDate",
                            fieldLabel: "결제예정일",
                            listeners: {
                                afterrender: function (value) {
                                    var now = new Date();
                                    this.setValue(now);
                                },
                            },
                        },
                        {
                            xtype: "button",
                            itemId: "btn_PayPlanDate_Apply",
                            text: replaceLocale("적용"),
                            ui: "btnCls_other2",
                        },
                        "->",
                        {
                            xtype: "button",
                            itemId: "btn_AddReqItem",
                            text: "발주대상 불러오기",
                            ui: "btnCls_other2",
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
                            dataIndex: "BF_MATERIAL_CODE",
                            text: "BF_MATERIAL_CODE",
                            hidden: true,
                        },

                        {
                            xtype: "gridcolumn",
                            dataIndex: "EMERGENCY_FLAG",
                            text: replaceLocale("긴급"),
                            align: "center",
                            width: 50,
                            renderer: function (value, meta, record) {
                                if (value == "1") {
                                    meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
                                    value = "긴급";
                                } else if (value == "0") {
                                    value = "";
                                }
                                return value;
                            },
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "ORDER_CLOSING_FLAG",
                            text: replaceLocale("발주대기<br>마감"),
                            width: 80,
                            menuDisabled: "false",
                            renderer: function (value, meta, record, row, col) {
                                meta.tdCls = "x-item-disabled";
                                return new Ext.ux.CheckColumn().renderer(value);
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ORDER_GBN_CODE",
                            text: replaceLocale("발주<br>구분"),
                            // renderer: "onRenderer_OrderGBN",
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_FLAG_NAME",
                            text: replaceLocale("품목<br>계정"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_CODE",
                            text: replaceLocale("품목코드"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_NAME",
                            text: replaceLocale("품목명"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_SPEC",
                            text: replaceLocale("규격"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MANUFACTORY",
                            text: replaceLocale("제조사"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PART_NO",
                            text: replaceLocale("Part No"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "UNIT_NAME",
                            text: replaceLocale("단위"),
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "DELIVERY_DATE",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>납기일'
                            ),
                            menuDisabled: "false",
                            cls: "editColumnCls",
                            editor: {
                                xtype: "datefield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "INSPECTFLAG",
                            text: replaceLocale("검사</br>대상"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "UNIT_QTY",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>중량(kg)'
                            ),
                            menuDisabled: "false",
                            cls: "editColumnCls",
                            editor: {
                                xtype: "numberfield",
                                fieldStyle: "text-align:right;",
                                decimalPrecision: 3,
                                selectOnFocus: true,
                                hideTrigger: true,
                                keyNavEnabled: false,
                                mouseWheelEnabled: false,
                            },
                            menuDisabled: "false",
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
                            dataIndex: "ORDER_QTY",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량'
                            ),
                            cls: "editColumnCls",
                            menuDisabled: "false",
                            editor: {
                                xtype: "numberfield",
                                fieldStyle: "text-align:right;",
                                decimalPrecision: 3,
                                selectOnFocus: true,
                                hideTrigger: true,
                                keyNavEnabled: false,
                                mouseWheelEnabled: false,
                            },
                            menuDisabled: "false",
                            summaryType: "sum",
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                    return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                }
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("원화"),
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "ORDER_UPRICE",
                                    text: replaceLocale("발주단가"),
                                    editor: null,
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "ORDER_AMOUNT",
                                    // text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공급가액'),
                                    text:
                                        // '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("공급가액"),
                                    editor: null,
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
                                    dataIndex: "ORDER_VAT_AMT",
                                    text: replaceLocale("세액"),
                                    editor: null,
                                    // menuDisabled: "false",
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("외화"),
                            hidden: false,
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "ORDER_FUPRICE",
                                    text: replaceLocale("외화단가"),
                                    editor: {
                                        xtype: "numberfield",
                                        fieldStyle: "text-align:right;",
                                        decimalPrecision: 2,
                                        selectOnFocus: true,
                                        hideTrigger: true,
                                        keyNavEnabled: false,
                                        mouseWheelEnabled: false,
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "ORDER_FAMT",
                                    text: replaceLocale("외화금액"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.00") : "";
                                        }
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "VAT_DFLAG",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required"></span>부가세<br>구분'
                            ),
                            editor: {
                                xtype: "combo",
                                queryMode: "local",
                                displayField: "CODE_NAME_FULL",
                                valueField: "CODE_ID2",
                                allowBlank: false,
                                editable: false,
                                bind: {
                                    store: "{cbostore_VatFlag}",
                                },
                            },
                            renderer: "onRenderer_VATFlag",
                            menuDisabled: "false",
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "VAT_DGBN",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required"></span>부가세<br>여부'
                            ),
                            editor: {
                                xtype: "combo",
                                queryMode: "local",
                                displayField: "CODE_NAME_FULL",
                                valueField: "CODE_ID2",
                                allowBlank: false,
                                editable: false,
                                bind: {
                                    store: "{cbostore_VatGbn}",
                                },
                            },
                            renderer: "onRenderer_VATGbn",
                            menuDisabled: "false",
                            hidden: true,
                        },
                        // {
                        //   xtype: "gridcolumn",
                        //   dataIndex: "ORDER_GBN_CODE",
                        //   text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required"></span>발주<br>구분'),
                        //   editor: {
                        //     xtype: "combo",
                        //     queryMode: "local",
                        //     displayField: "GBN_NAME",
                        //     valueField: "GBN_CODE",
                        //     allowBlank: false,
                        //     editable: false,
                        //     bind: {
                        //       store: "{GridCboStore_OrderGBN}",
                        //     },
                        //   },
                        //   renderer: "onRenderer_OrderGBN",
                        //   menuDisabled: "false",
                        //   hidden: true,
                        // },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WAREHOUSE_CODE",
                            text: replaceLocale("입고창고코드"),
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WAREHOUSE_NAME",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고명'
                            ),
                            editor: {
                                xtype: "textfield",
                                itemId: "col_warehouseName",
                                editable: false,
                                inputType: "search",
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                            menuDisabled: "false",
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "PAY_PLAN_DATE",
                            text: replaceLocale("결제예정일"),
                            editor: {
                                xtype: "datefield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REMARK",
                            text: replaceLocale("비고"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                                maxLength: 200,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            width: 250,
                            dataIndex: "CNFRM_REFERENCE",
                            text: "비고(구매확정)",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PURCHASE_REQ_NO",
                            text: replaceLocale("구매요청번호"),
                        },

                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_CODE",
                            text: replaceLocale("사용코드"),
                            menuDisabled: "false",
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            text: replaceLocale("사용</br>용도"),
                            menuDisabled: "false",
                            sortable: false,
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "INPUT_QTY",
                            text: replaceLocale("(가)입고량"),
                            menuDisabled: "false",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REQ_EMP_CODE",
                            text: replaceLocale("요청자"),
                            menuDisabled: "false",
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REQ_EMP_NAME",
                            text: replaceLocale("요청자"),
                            menuDisabled: "false",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "OPMAN_NAME2",
                            text: replaceLocale("최종변경자"),
                            menuDisabled: "false",
                            hidden: false,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "OPTIME2",
                            text: replaceLocale("최종수정시간"),
                            menuDisabled: "false",
                            hidden: false,
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "CHECK_FLAG",
                            text: replaceLocale("삭제"),
                            headerCheckbox: true,
                            menuDisabled: "false",
                            listeners: {
                                headercheckchange: function (column, checked, e, eOpts) {
                                    var grid = column.up("grid");
                                    var store = grid.getStore();

                                    console.log(checked);
                                    store.each(function (record) {
                                        if (Number(record.get("FAKE_INPUT_QTY")) > 0) {
                                            record.set("CHECK_FLAG", false);
                                        } else {
                                            record.set("CHECK_FLAG", checked);
                                        }
                                    });
                                },
                            },
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("FAKE_INPUT_QTY") > 0) {
                                    meta.tdCls = "x-item-disabled";
                                }
                                return new Ext.ux.CheckColumn().renderer(value);
                            },
                        },
                    ],
                },
                {
                    xtype: "gridpanel",
                    title: "후가공 자재출고",
                    itemId: "grid_03",
                    columnLines: true,
                    stateful: true,
                    stateId: "WMA202_VW_grid_03_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    plugins: [
                        {
                            ptype: "cellediting",
                            clicksToEdit: 1,
                        },
                    ],
                    bind: { store: "{gridStore_grid03}" },
                    tbar: [
                        "->",
                        {
                            xtype: "button",
                            itemId: "btn_RegReq",
                            text: "자재출고의뢰",
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "button",
                            itemId: "btn_DeleteReq",
                            text: "자재출고의뢰 삭제",
                            ui: "btnCls_other2",
                        },
                    ],
                    columns: [
                        {
                            xtype: "checkcolumn",
                            width: 50,
                            dataIndex: "SELECT",
                            text: "선택",
                            locked: true,
                            headerCheckbox: true,
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("OUTPUT_REQ_NO") != "") {
                                    meta.tdCls = "x-item-disabled";
                                }
                                return new Ext.ux.CheckColumn().renderer(value);
                            },
                        },
                        {
                            xtype: "rownumberer",
                            locked: true,
                        },
                        {
                            xtype: "gridcolumn",
                            width: gColdWidth_MaterialCode,
                            dataIndex: "MATERIAL_CODE",
                            text: "MATERIAL_CODE",
                            hidden: true,
                        },
                        {
                            dataIndex: "ORDER_NO",
                            text: "ORDER_NO",
                            hidden: true,
                        },
                        {
                            dataIndex: "ORDER_SEQNO",
                            text: "ORDER_SEQNO",
                            hidden: true,
                        },
                        {
                            dataIndex: "OUTPUT_REQ_NO",
                            text: "출고의뢰번호",
                            locked: true,
                            width: 110,
                        },
                        {
                            xtype: "gridcolumn",
                            width: gColdWidth_MaterialCode,
                            dataIndex: "BF_MATERIAL_CODE",
                            text: "품목코드",
                            locked: true,
                        },
                        {
                            xtype: "gridcolumn",
                            width: gColdWidth_MaterialName,
                            dataIndex: "MATERIAL_NAME",
                            text: "품목명",
                            locked: true,
                        },

                        {
                            xtype: "gridcolumn",
                            width: gColdWidth_MaterialSpec,
                            dataIndex: "MATERIAL_SPEC",
                            text: "규격",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PART_NO",
                            text: "Part No",
                            width: gColdWidth_PartNo,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MANUFACTORY",
                            text: "제조사",
                            width: gColdWidth_Manufactory,
                        },
                        {
                            xtype: "gridcolumn",
                            width: gColdWidth_Unit,
                            dataIndex: "UNIT_NAME",
                            text: "단위",
                            align: "center",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "LOC_NAME",
                            align: "center",
                            text: "보관위치(Loc)",
                            hidden: true,
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "ORDER_QTY",
                            align: "end",
                            width: gColdWidth_Qty,
                            cls: "editColumnCls",
                            text:
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                replaceLocale("요청량"),
                            editor: {
                                xtype: "numberfield",
                            },
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "OUT_DATE",
                            cls: "editColumnCls",
                            text:
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                replaceLocale("불출요청일"),
                            editor: {
                                xtype: "datefield",
                                selectOnFocus: true,
                                minValue: new Date(), // 오늘 날짜 이후만 선택 가능 (예: 오늘 포함)
                                allowBlank: false, // 빈 값 허용 여부
                            },

                            width: 100,
                        },
                        {
                            xtype: "gridcolumn",
                            align: "center",
                            dataIndex: "WAREHOUSE_CODE",
                            text: "창고",
                            menuDisabled: "false",
                            sortable: false,
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WAREHOUSE_NAME",
                            width: 100,
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>의뢰창고',
                            editor: {
                                xtype: "textfield",
                                itemId: "col_ReqWarehouseName",
                                editable: true,
                                enableKeyEvents: true,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                    clear: {
                                        cls: "x-form-clear-trigger",
                                        hidden: true,
                                        hideOnReadOnly: false,
                                        handler: "onClearTrigger",
                                    },
                                },
                            },
                        },
                        {
                            text: "LOCATION_CODE",
                            dataIndex: "WL_CODE",
                            menuDisabled: "false",
                            sortable: false,
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WL_NAME",
                            width: 80,
                            cls: "editColumnCls",
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>저장위치<br>(입고)',
                            editor: {
                                xtype: "textfield",
                                itemId: "col_LocationName",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                    clear: {
                                        cls: "x-form-clear-trigger",
                                        hidden: true,
                                        hideOnReadOnly: false,
                                        handler: "onClearTrigger",
                                    },
                                },
                            },
                        },
                        {
                            dataIndex: "USE_CODE",
                            text: "USE_CODE",
                            menuDisabled: "false",
                            sortable: false,
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            width: 55,
                            align: "left",
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사용<br>용도',
                            editor: {
                                xtype: "textfield",
                                itemId: "col_useName",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            width: 250,
                            dataIndex: "REFERENCE",
                            text: "비고",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            text: "재고(CNT)",
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "NOW_QTY_CNT_01",
                                    text: "제품창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#ffffc8";
                                        return value.toLocaleString();
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    format: "0,000",
                                    dataIndex: "NOW_QTY_CNT_02",
                                    text: "자재창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#c8fff0";
                                        return value.toLocaleString();
                                    },
                                },
                            ],
                        },
                        {
                            text: "재고(CA)",
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "NOW_QTY_CA_01",
                                    text: "제품창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#ffffc8";
                                        return value.toLocaleString();
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "NOW_QTY_CA_02",
                                    text: "자재창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#c8fff0";
                                        return value;
                                    },
                                },
                            ],
                        },
                        {
                            text: "재고(EVC)",
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "NOW_QTY_EVC_01",
                                    text: "제품창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#ffffc8";
                                        return value;
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "NOW_QTY_EVC_02",
                                    text: "자재창고",
                                    width: 105,
                                    editor: null,
                                    renderer: function (value, metaData) {
                                        metaData.style = "background-color:#c8fff0";
                                        return value;
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "numbercolumn",
                            width: gColdWidth_Qty,
                            dataIndex: "OUTPUT_QTY",
                            text: "출고량",
                            editor: null,
                            hidden: false,
                        },
                        {
                            xtype: "checkcolumn",
                            width: 50,
                            dataIndex: "DELETE",
                            text: "삭제",
                            listeners: {
                                headercheckchange: function (column, checked, e, eOpts) {
                                    var grid = column.up("grid");
                                    var store = grid.getStore();

                                    store.each(function (record) {
                                        if (record.get("OUTPUT_QTY") > 0) {
                                            record.set("DELETE", false);
                                        } else {
                                            record.set("DELETE", checked);
                                        }
                                    });
                                },
                            },
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("OUTPUT_QTY") > 0) {
                                    meta.tdCls = "x-item-disabled";
                                }
                                return new Ext.ux.CheckColumn().renderer(value);
                            },
                        },
                    ],
                },
            ],
        },
    ],
});
