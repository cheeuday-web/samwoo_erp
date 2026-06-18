Ext.define("iPlusERP.view.MA.WMA100.WMA103_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA103_VW",
    controller: "WMA103_CT",
    viewModel: {
        type: "WMA103_ST",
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
                    flex: 1,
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
                                    text: "요청일",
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
                                                // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_ToDate",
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
                                                itemId: "txtReqNo",
                                                emptyText: "구매요청번호검색",
                                                autoEl: {
                                                    "data-qtip": "구매요청번호검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtReqName",
                                                emptyText: "요청자검색",
                                                autoEl: {
                                                    "data-qtip": "요청자검색",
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
                                                hidden: true,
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
                                                itemId: "combo_01",
                                                emptyText: "사업장",
                                                autoEl: {
                                                    "data-qtip": "사업장",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_01}",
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
    layout: "fit",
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
                    columnLines: true,
                    split: true,
                    bind: {
                        store: "{gridStore_ReqMainList}",
                    },
                    stateful: true,
                    stateId: "WMA103_MainGrid_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    viewConfig: {
                        emptyText: "<center>조회내역이 없습니다.</center>",
                        stripeRows: true,
                        enableTextSelection: true,
                        getRowClass: function (record) {
                            if (record.get("PURCHASE_CONF_FLAG") == "1") {
                                return "boldText4";
                            }
                        },
                    },
                    hidden: false,
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "PRINT_FLAG",
                            text: replaceLocale("출력"),
                            headerCheckbox: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PURCHASE_REQ_NO",
                            text: replaceLocale("구매요청번호"),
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
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "REQ_DATE",
                            text: replaceLocale("요청일"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "EMP_NAME",
                            text: replaceLocale("요청자"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "SUM_REQ_QTY",
                            text: replaceLocale("총요청수량"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "CNFRM_CNT",
                            text: replaceLocale("구매확정품목수"),
                        },

                        {
                            xtype: "gridcolumn",
                            dataIndex: "DEPARTMENT_NAME",
                            text: replaceLocale("요청품목 요청부서"),
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "DELIVERY_DATE",
                            text: replaceLocale("최근요청납기일"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            text: replaceLocale("사용용도"),
                        },
                    ],
                },
                // {
                //   xtype: "gridpanel",
                //   itemId: "grid_Etc",
                //   layout: "fit",
                //   flex: 1,
                //   title: "예상재고 일정표",
                //   region: "east",
                //   tools: [
                //     {
                //       xtype: "datefield",
                //       itemId: "df_SearchDate_01",
                //       fieldLabel: "예상산출 기준일",
                //       listeners: {
                //         afterrender: function (value) {
                //           var now = new Date();
                //           now.setDate(now.getDate() - 7); // 7일 전으로 설정
                //           this.setValue(now);
                //         },
                //       },
                //     },
                //     {
                //       xtype: "datefield",
                //       itemId: "df_SearchDate_02",
                //       listeners: {
                //         afterrender: function (value) {
                //           var now = new Date();
                //           this.setValue(now);
                //         },
                //       },
                //     },
                //     {
                //       xtype: "button", // 미리 정의된 아이콘 타입 (조회용으로 사용 가능)
                //       text: replaceLocale("조회"),
                //       iconCls: "x-fas fa-search",
                //       ui: "btnCls_other2",
                //       itemId: "btn_PlanStock",
                //     },
                //   ],

                //   columns: [
                //     // {
                //     //   xtype: "rownumberer",
                //     //   width: 50,
                //     // },
                //   ],
                // },
                {
                    xtype: "gridpanel",
                    flex: 4,
                    region: "center",
                    itemId: "ReqDetailList",
                    title: "",
                    scrollable: true,
                    hideLabel: true,
                    columnLines: true,
                    layout: "fit",
                    stateful: true,
                    stateId: "WMA103_DetailGrid_v1" + window.sessionStorage.getItem("loginFlagUser"),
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
                                padding: "0 0 5 0",
                            },
                            items: [
                                {
                                    xtype: "form",
                                    itemId: "form_Main",
                                    flex: 1,
                                    margin: "0 0 1 0",
                                    //                                    collapsible: true,
                                    layout: {
                                        type: "vbox",
                                        align: "stretch",
                                    },
                                    items: [
                                        {
                                            xtype: "fieldset",
                                            itemid: "copyItem",
                                            collapsible: false,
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
                                                            fieldLabel: "구매요청번호",
                                                            name: "PURCHASE_REQ_NO",
                                                            itemId: "regReqNo",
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
                                                            name: "REQ_DATE",
                                                            itemId: "regReqDate",
                                                            fieldLabel: "요청일",
                                                            // listeners: {
                                                            //     afterrender: function (value) {
                                                            //         var now = new Date();
                                                            //         this.setValue(now);
                                                            //     },
                                                            // },
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "등록자",
                                                            name: "REQ_EMP_NAME",
                                                            itemId: "regReqEmpName",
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
                                                            fieldLabel: "요청부서",
                                                            name: "Department_Name",
                                                            itemId: "regReqDeptName",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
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
                                                            itemId: "regOptime2",
                                                            readOnly: true,
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls", // 여기1
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "요청자코드",
                                                            itemId: "regReqEmpCode",
                                                            name: "REQ_EMP_CODE",
                                                            hidden: true,
                                                            width: 90,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: "요청부서코드",
                                                            itemId: "regReqDeptCode",
                                                            name: "REQ_DEPT_CODE",
                                                            hidden: true,
                                                        },
                                                        {
                                                            xtype: "component",
                                                            hidden: true,
                                                            html:
                                                                '<form id="printForm_WMA103">' +
                                                                '<input name="FACTORY_CODE">' +
                                                                '<input name="FACTORY_NAME">' +
                                                                '<input name="REQ_NO_LIST">' +
                                                                "</form>",
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "fieldset",
                                            title: "일괄적용",
                                            collapsible: false,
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
                                                            itemId: "dtDeliveryDate",
                                                            name: "DELIVERY_DATE",
                                                            fieldLabel: "요청납기일",
                                                            // listeners: {
                                                            //     afterrender: function (value) {
                                                            //         var now = new Date();
                                                            //         this.setValue(now);
                                                            //     },
                                                            // },
                                                        },
                                                        {
                                                            xtype: "button",
                                                            itemId: "btn_Delivery_Apply",
                                                            text: replaceLocale("적용"),
                                                            ui: "btnCls_other2",
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            fieldLabel: replaceLocale("사용용도"),
                                                            itemId: "txtUseName",
                                                            enableKeyEvents: true,
                                                            value: "생산",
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
                                                            margin: "0 25 1 0",
                                                            fieldLabel: "사용용도코드",
                                                            itemId: "txtUseCode",
                                                            labelAlign: "right",
                                                            labelSeparator: " ",
                                                            hidden: true,
                                                            labelWidth: 90,
                                                            enableKeyEvents: true,
                                                            value: "001",
                                                        },
                                                        {
                                                            xtype: "button",
                                                            itemId: "btn_UseCode_Apply",
                                                            text: replaceLocale("적용"),
                                                            ui: "btnCls_other2",
                                                        },
                                                        {
                                                            xtype: "button",
                                                            itemId: "btn_OrderNo",
                                                            text: replaceLocale("수주/생산No"),
                                                            ui: "btnCls_other2",
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "panel",
                                            title: replaceLocale("구매요청품목"),
                                            bodyPadding: "0 0 0 0",
                                            layout: {
                                                type: "vbox",
                                                align: "stretch",
                                            },
                                            tools: [
                                                {
                                                    xtype: "button",
                                                    itemId: "btn_AddMaterial",
                                                    text: replaceLocale("품목추가"),
                                                    margin: "0 5 0 0",
                                                    ui: "btnCls_other2",
                                                    iconCls: "x-fas fa-plus",
                                                    // <i class="fas fa-plus"></i>
                                                },
                                                {
                                                    xtype: "button",
                                                    itemId: "btnCopy",
                                                    text: replaceLocale("다른이름으로 저장"),
                                                    ui: "btnCls_other2",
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
                            locked: true,
                            summaryType: "sum",
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return "합계";
                            },
                        },
                        {
                            xtype: "actioncolumn",
                            text: replaceLocale("예상") + "<br>" + replaceLocale("재고"),
                            width: 50,
                            locked: true,
                            items: [
                                {
                                    iconCls: "x-fas fa-search",
                                    handler: "onView_PlanStock",
                                },
                            ],
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "EMERGENCY_FLAG",
                            text: replaceLocale("긴급<br>구분"),
                            align: "center",
                            headerCheckbox: false,
                            locked: true,
                            listeners: {
                                headercheckchange: function (column, checked, e, eOpts) {
                                    var grid = column.up("grid");
                                    var store = grid.getStore();

                                    store.each(function (record) {
                                        if (record.get("PURCHASE_QTY") > 0) {
                                            record.set("EMERGENCY_FLAG", false);
                                        } else {
                                            record.set("EMERGENCY_FLAG", checked);
                                        }
                                    });
                                },
                            },
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("PURCHASE_QTY") > 0) {
                                    meta.tdCls = "x-item-disabled";
                                }
                                return new Ext.ux.CheckColumn().renderer(value);
                            },
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "SELECT",
                            text: replaceLocale("선택"),
                            headerCheckbox: true,
                            text: "선택",
                            locked: true,
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_FLAG_NAME",
                            text: replaceLocale("품목<br>계정"),
                            locked: true,
                            width: 70,
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_CODE",
                            text: replaceLocale("품목<br>코드"),
                            locked: true,
                            width: 70,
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
                            dataIndex: "PART_NO",
                            text: replaceLocale("Part No"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "DRAWING_NO",
                            text: replaceLocale("도면"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                editable: true,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MANUFACTORY",
                            text: replaceLocale("제조사"),
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "UNIT_NAME",
                            text: replaceLocale("단위"),
                            width: 50,
                            hidden: true,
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
                            dataIndex: "SAVE_TIME_STOCK_QTY",
                            text: replaceLocale("재고수량<br>(의뢰시점)"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "LEAD_TIME",
                            text: replaceLocale("구매<br>소요일"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "REQ_QTY",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>요청수량'
                            ),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "numberfield",
                            },
                            summaryType: "sum",
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "DELIVERY_DATE",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>요청납기일'
                            ),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "datefield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_NAME",
                            text:
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                replaceLocale("사용용도"),
                            cls: "editColumnCls",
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
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "USE_CODE",
                            text: replaceLocale("사용용도코드"),
                            hidden: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "T_ORDER_NO",
                            text: replaceLocale(
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수주/생산No'
                            ),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                itemId: "col_tOderNo",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow",
                                    },
                                },
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "T_ITEM_CODE",
                            text: replaceLocale("제품코드"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "T_ITEM_NAME",
                            text: replaceLocale("제품명"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REFERENCE",
                            text: replaceLocale("비고"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "PURCHASE_QTY",
                            text: replaceLocale("확정수량"),
                            editor: null,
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
                                        if (record.get("PURCHASE_QTY") > 0) {
                                            record.set("CHECK_FLAG", false);
                                        } else {
                                            record.set("CHECK_FLAG", checked);
                                        }
                                    });
                                },
                            },
                            renderer: function (value, meta, record, row, col) {
                                if (record.get("PURCHASE_QTY") > 0) {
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
