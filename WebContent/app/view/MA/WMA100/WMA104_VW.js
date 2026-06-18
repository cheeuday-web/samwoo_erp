Ext.define("iPlusERP.view.MA.WMA100.WMA104_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA104_VW",

    controller: "WMA104_CT",
    viewModel: {
        type: "WMA104_ST",
    },
    layout: "fit",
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
                                    ytype: true,
                                    text: "검색어",
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    hidden: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "textfield",
                                                itemId: "txtCNFRMNo",
                                                emptyText: "구매확정번호검색",
                                                autoEl: {
                                                    "data-qtip": "구매확정번호검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtReqName",
                                                emptyText: "구매요청번호검색",
                                                width: 105,
                                                autoEl: {
                                                    "data-qtip": "구매요청번호검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtReqDept",
                                                emptyText: "요청부서검색",
                                                autoEl: {
                                                    "data-qtip": "요청부서검색",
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
                                    itemId: "btn_SearchDate01",
                                    dfLink: "df_Search01",
                                    text: "확정일",
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                                            { text: "당일", gubun: "06", handler: "onBtn_Menu_Click" },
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
                                                itemId: "combo_01",
                                                emptyText: "회사명",
                                                autoEl: {
                                                    "data-qtip": "회사명",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_02}",
                                                },
                                                forceSelection: true,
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
                {
                    xtype: "tbspacer",
                    flex: 1,
                },
                {
                    xtype: "textfield",
                    itemId: "tf_Search",
                    margin: "0 5 5 0",
                    fieldLabel: "품목통합검색",
                    emptyText: replaceLocale("품목코드, 품목명, 규격"),
                },
            ],
        },
    ],
    items: [
        {
            xtype: "panel",
            flex: 1,
            layout: "border",
            items: [
                {
                    xtype: "gridpanel",
                    flex: 1,
                    region: "west",
                    itemId: "ReqMainList",
                    split: true,
                    stateful: true,
                    stateId: "WMA104_MainGrid_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    columnLines: true,
                    bind: {
                        store: "{gridStore_ReqMainList}",
                    },
                    //                    title: '구매확정 내역',
                    viewConfig: {
                        emptyText: "<center>조회내역이 없습니다.</center>",
                        stripeRows: false,
                        enableTextSelection: false,
                    },
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PURCHASE_CNFRM_NO",
                            text: replaceLocale("구매확정번호"),
                            width: 110,
                            renderer: function (value, meta, record) {
                                meta.tdCls = "fontImpotantCls";
                                return value;
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_DESC",
                            text: replaceLocale("품목명"),
                            text: "품목명",
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "REQ_DATE",
                            text: replaceLocale("확정일"),
                            width: 85,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "EMP_NAME",
                            text: replaceLocale("확정자"),
                            width: 60,
                        },

                        {
                            xtype: "numbercolumn",
                            dataIndex: "SUM_PURCHASE_QTY",
                            text: replaceLocale("총확정수량"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "SUM_REQ_QTY",
                            text: replaceLocale("총요청수량"),
                        },

                        {
                            xtype: "gridcolumn",
                            dataIndex: "DEPARTMENT_NAME",
                            text: replaceLocale("요청부서"),
                        },
                        // {
                        //   xtype: "datecolumn",
                        //   dataIndex: "DELIVERY_DATE",
                        //   text: replaceLocale("최근요청납기"),
                        // },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            text: replaceLocale("사용용도"),
                        },
                    ],
                },
                {
                    xtype: "gridpanel",
                    flex: 4,
                    region: "center",
                    itemId: "ReqDetailList",
                    title: "",
                    scrollable: true,
                    hideLabel: true,
                    layout: "fit",
                    stateful: true,
                    stateId: "WMA104_DetailGrid_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    columnLines: true,
                    bind: {
                        store: "{gridStore_ReqDetailList}",
                    },
                    plugins: [
                        {
                            ptype: "cellediting",
                            clicksToEdit: 1,
                        },
                    ],
                    // viewConfig: {
                    //     emptyText: "<center>데이터가 없습니다.</center>",
                    //     stripeRows: false,
                    //     enableTextSelection: true,
                    // },
                    features: [
                        {
                            ftype: "summary",
                            dock: "top",
                        },
                    ],
                    dockedItems: [
                        {
                            xtype: "toolbar",
                            dock: "top",
                            padding: "0 0 0 5",
                            layout: {
                                type: "hbox",
                                padding: "0 0 10 0",
                            },
                            items: [
                                {
                                    xtype: "form",
                                    itemId: "form_Main",
                                    flex: 1,
                                    margin: 0,
                                    collapsible: false,
                                    layout: {
                                        type: "vbox",
                                        align: "stretch",
                                    },
                                    items: [
                                        {
                                            xtype: "fieldset",
                                            itemid: "copyItem",
                                            collapsible: true,
                                            layout: {
                                                type: "vbox",
                                                align: "stretch",
                                            },
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    layout: "hbox",
                                                    defaults: {
                                                        margin: "0 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "combobox",
                                                            itemId: "combo_02",
                                                            fieldLabel: "회사명",
                                                            name: "FACTORY_CODE",
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{storeCombo_02}",
                                                            },
                                                            hidden: true,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "구매확정번호",
                                                            name: "PURCHASE_CNFRM_NO",
                                                            itemId: "regCNFRMNo",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "사업장",
                                                            itemId: "regPlantName",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },

                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "",
                                                            itemId: "regPlantCode",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                            hidden: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    layout: "hbox",
                                                    defaults: {
                                                        margin: "0 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "datefield",
                                                            name: "CNFRM_DATE",
                                                            itemId: "regCNFRMDate",
                                                            fieldLabel: "구매확정일",
                                                            listeners: {
                                                                afterrender: function (value) {
                                                                    var now = new Date();

                                                                    this.setValue(now);
                                                                },
                                                            },
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "등록자",
                                                            name: "CNFRM_EMP_NAME",
                                                            itemId: "regCNFRMEmpName",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            itemId: "regOptime",
                                                            name: "OPTIME",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "확정자코드",
                                                            itemId: "regCNFRMEmpCode",
                                                            name: "CNFRM_EMP_CODE",
                                                            hidden: true,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            name: "Department_Name",
                                                            itemId: "regCNFRMDeptName",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                            hidden: true,
                                                        },

                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "확정부서코드",
                                                            itemId: "regCNFRMDeptCode",
                                                            name: "CNFRM_DEPT_CODE",
                                                            hidden: true,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "변경자",
                                                            itemId: "regChargeName",
                                                            name: "CHANGE_MAN_NAME",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            name: "OPTIME2",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "fieldset",
                                            title: "일괄적용",
                                            collapsible: true,
                                            itemid: "copyItem",
                                            layout: {
                                                type: "vbox",
                                                align: "stretch",
                                            },
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    layout: "hbox",
                                                    defaults: {
                                                        margin: "0 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "datefield",
                                                            itemId: "dtCNFRMDeliveryDate",
                                                            name: "CNFRM_DELIVERY_DATE",
                                                            fieldLabel: "확정납기일",
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            listeners: {
                                                                afterrender: function (value) {
                                                                    var now = new Date();
                                                                    this.setValue(now);
                                                                },
                                                            },
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "구매처",
                                                            itemId: "txtCustName",
                                                            name: "CUSTOMER_NAME",
                                                            inputType: "search",
                                                            fieldStyle: "background-color:#eee;",
                                                            triggers: {
                                                                search: {
                                                                    cls: "x-form-search-trigger",
                                                                    hideOnReadOnly: false,
                                                                    handler: "onOpenWindow",
                                                                },
                                                            },
                                                            hidden: false,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "구매처코드",
                                                            itemId: "txtCustCode",
                                                            name: "CUSTOMER_CODE",
                                                            hidden: true,
                                                            enableKeyEvents: true,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "창고명",
                                                            itemId: "txtWareHouseName",
                                                            enableKeyEvents: true,
                                                            inputType: "search",
                                                            fieldStyle: "background-color:#eee;",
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
                                                            fieldLabel: "창고코드",
                                                            itemId: "txtWareHouseCode",
                                                            hidden: true,
                                                            enableKeyEvents: true,
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "panel",
                                            title: replaceLocale("구매확정품목"),
                                            bodyPadding: "5 0 0 0",
                                            layout: {
                                                type: "vbox",
                                                align: "stretch",
                                            },
                                            tools: [
                                                {
                                                    xtype: "button",
                                                    itemId: "btn_AddReqItem",
                                                    text: replaceLocale("구매요청 불러오기"),
                                                    ui: "btnCls_other2",
                                                    //                        							handler: 'onBtnAdd'
                                                },
                                                {
                                                    xtype: "button",
                                                    itemId: "btnCopy",
                                                    text: replaceLocale("선택품목 구매단가 등록"),
                                                    ui: "btnCls_other2",
                                                    hidden: true,
                                                    //                        							handler: 'onBtnAdd'
                                                },
                                                {
                                                    xtype: "button",
                                                    itemId: "btnJumpOutput",
                                                    text: replaceLocale("발주등록으로 이동"),
                                                    ui: "btnCls_other2",
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                    ],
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
                            xtype: "gridcolumn",
                            dataIndex: "EMERGENCY_FLAG",
                            text: replaceLocale("긴급"),

                            width: 50,
                            align: "center",
                            renderer: function (value, meta, record) {
                                if (value == "1") {
                                    meta.tdStyle = "background-color:red;color:#fff;";
                                    value = "긴급";
                                } else if (value == "0") {
                                    value = "";
                                }
                                return value;
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PURCHASE_REQ_NO",
                            text: replaceLocale("구매요청번호"),
                            width: 105,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_FLAG_NAME",
                            text: replaceLocale("품목<br>계정"),
                            hidden: true,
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
                        // {
                        //     xtype: "gridcolumn",
                        //     dataIndex: "PART_NO",
                        //     text: replaceLocale("Part No"),
                        //     hidden: true,
                        // },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MANUFACTORY",
                            text: replaceLocale("제조사"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "UNIT_NAME",
                            text: replaceLocale("단위"),
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "INSPECTFLAG",
                            text: replaceLocale("검사</br>대상"),
                            stopSelection: true, // 클릭 이벤트 중지
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "DELIVERY_DATE",
                            text: replaceLocale("요청납기일"),
                            editor: null,
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "CNFRM_DELIVERY_DATE",
                            cls: "editColumnCls",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>확정납기일'
                            ),
                            editor: {
                                xtype: "datefield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CUSTOMER_NAME",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>구매처'
                            ),
                            // sortable: false,
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                itemId: "col_custName",
                                name: "col_custName",
                                enableKeyEvents: true,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        hideOnReadOnly: false,
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                        },
                        // {
                        //     xtype: "gridcolumn",
                        //     dataIndex: "CUSTOMER_CODE",
                        //     text: replaceLocale("구매처<br>코드"),
                        //     hidden: true,
                        // },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "SAVE_TIME_STOCK_QTY",
                            text: replaceLocale("재고수량<br>(저장시점)"),
                            editor: null,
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
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "PURCHASE_QTY",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>확정수량'
                            ),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "numberfield",

                            },
                            readOnlyCls: "fieldReadOnlyCls",
                            enableKeyEvents: true,
                            allowBlank: false,
                            summaryType: "sum",
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = ";color:#32404E";
                                    return value > 0 ? value : "";
                                }
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REQ_EMP_NAME",
                            text: replaceLocale("요청자"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REQ_DEPT_NAME",
                            text: replaceLocale("요청부서"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WAREHOUSE_NAME",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고'
                            ),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                itemId: "col_warehouseName",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                        },

                        // {
                        //   xtype: "gridcolumn",
                        //   dataIndex: "ORDER_GBN_CODE",
                        //   text:
                        //     '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        //     replaceLocale("발주") +
                        //     "<br>" +
                        //     replaceLocale("구분"),
                        //   cls: "editColumnCls",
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
                        //   width: 80,
                        //   renderer: "onRenderer_OrderGBN",
                        // },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            text:
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                replaceLocale("사용") +
                                "<br>" +
                                replaceLocale("용도"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                itemId: "col_UseName",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                            width: 80,
                            renderer: "onRenderer_OrderGBN",
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("원화"),
                            columns: [
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "PURCHASE_UPRICE",
                                    text: replaceLocale("단가"),
                                    editor: null,
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "PURCHASE_AMT",
                                    text: replaceLocale("금액"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = ";color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("외화"),
                            columns: [
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "CURRENCY_CODE",
                                    text: replaceLocale("통화"),
                                    editor: null,
                                    renderer: "onRenderer_CurrencyName",
                                    exportRenderer: true,
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "PURCHASE_FUPRICE",
                                    text: replaceLocale("단가"),
                                    editor: null,
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "PURCHASE_FAMT",
                                    text: replaceLocale("금액"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = "color:#32404E";
                                            return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                        }
                                    },
                                },
                            ],
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REFERENCE",
                            text: replaceLocale("비고(요청)"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CNFRM_REFERENCE",
                            text: replaceLocale("비고(확정)"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "ORDER_QTY",
                            text: replaceLocale("발주") + "<br>" + replaceLocale("수량"),
                            editor: null,
                        },
                        {
                            dataIndex: "DRAWING_NO",
                            text: replaceLocale("도면"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ESTIMATE_COMPANY",
                            text: replaceLocale("견적업체"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "ESTIMATE_UPRICE",
                            text: replaceLocale("견적단가"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "numberfield",
                                fieldStyle: "text-align:right;",
                                decimalPrecision: 3,
                            },
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "CHECK_FLAG",
                            text: replaceLocale("삭제"),
                            headerCheckbox: true,
                            listeners: {
                                headercheckchange: function (column, checked, e, eOpts) {
                                    var grid = column.up("grid");
                                    var store = grid.getStore();

                                    store.each(function (record) {
                                        if (record.get("ORDER_QTY") > 0) {
                                            record.set("CHECK_FLAG", false);
                                        } else {
                                            record.set("CHECK_FLAG", checked);
                                        }
                                    });
                                },
                            },
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("ORDER_QTY") > 0) {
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
