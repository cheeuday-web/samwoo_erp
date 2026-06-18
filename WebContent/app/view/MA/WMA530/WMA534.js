Ext.define("iPlusERP.view.MA.WMA530.WMA534", {
    extend: "Ext.panel.Panel",
    xtype: "WMA534",
    controller: "WMA534_CT",
    viewModel: "WMA534_ST",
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
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    flex: 1,
                    items: [
                        {
                            xtype: "fieldcontainer",
                            layout: "hbox",
                            // layout: {
                            //     hbox: "hbox",
                            //     align: "stretch",
                            // },
                            flex: 1,
                            defaults: {
                                margin: "0 5 0 0",
                            },
                            items: [
                                {
                                    xtype: "button",
                                    itemId: "btn_SearchDate01",
                                    dfLink: "df_Search01",
                                    text: replaceLocale("출고의뢰일"),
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
                                                itemId: "df_Search01_ToDate",
                                                emptyText: "From",
                                                format: "Y-m-d",
                                                width: 120,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                editable: false,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_FromDate",
                                                emptyText: "To",
                                                format: "Y-m-d",
                                                width: 120,
                                                value: new Date(),
                                                editable: false,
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
                                    text: replaceLocale("불출요청일"),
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
                                                itemId: "df_Search02_ToDate",
                                                emptyText: "From",
                                                format: "Y-m-d",
                                                width: 120,
                                                editable: false,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search02_FromDate",
                                                emptyText: "To",
                                                format: "Y-m-d",
                                                width: 120,
                                                editable: false,
                                            },
                                            {
                                                xtype: "button",
                                                itemId: "btn_Apply2",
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
                                                itemId: "searchItemNo",
                                                emptyText: replaceLocale("제품코드"),
                                                autoEl: {
                                                    "data-qtip": "제품코드",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchItemName",
                                                emptyText: replaceLocale("제품명"),
                                                autoEl: {
                                                    "data-qtip": "제품명",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchItemSpec",
                                                emptyText: replaceLocale("제품규격"),
                                                autoEl: {
                                                    "data-qtip": "제품규격",
                                                },
                                                enableKeyEvents: true,
                                            },

                                            {
                                                xtype: "textfield",
                                                itemId: "searchLotNo",
                                                emptyText: replaceLocale("Lot No"),
                                                autoEl: {
                                                    "data-qtip": "Lot No",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchDeptName",
                                                emptyText: replaceLocale("요청부서"),
                                                autoEl: {
                                                    "data-qtip": "요청부서",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchReqName",
                                                emptyText: replaceLocale("요청자"),
                                                autoEl: {
                                                    "data-qtip": "요청자",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchTOrderNo",
                                                emptyText: "수주번호",
                                                autoEl: {
                                                    "data-qtip": "수주번호",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "searchOutputReqNo",
                                                emptyText: "출고의뢰No",
                                                autoEl: {
                                                    "data-qtip": "출고의뢰No",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "toolbar",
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
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "tagfield",
                                                itemId: "cbo_WareHouse_Out",
                                                emptyText: "출고창고",
                                                autoEl: {
                                                    "data-qtip": "창고",
                                                },
                                                queryMode: "local",
                                                displayField: "WAREHOUSE_NAME",
                                                valueField: "WAREHOUSE_CODE",
                                                bind: {
                                                    store: "{panelStore_WareHouse_01}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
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
                                                    store: "{panelStore_WareHouse_02}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: "tagfield",
                                                itemId: "cbo_OUTPUT_STATUS",
                                                emptyText: "출고상태",
                                                autoEl: {
                                                    "data-qtip": "출고상태",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_OUTPUT_STATUS}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: "toolbar",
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
                                    itemId: "tf_Search",
                                    fieldLabel: "품목통합검색",
                                    labelWidth: 70,
                                    flex: 1,
                                    emptyText: "계정, 품목코드, 품목명, 규격, 제조사",
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                    triggers: {
                                        clear: {
                                            cls: "x-form-clear-trigger",
                                            handler: "onClearTriggerClick",
                                            hidden: true,
                                        },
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
            xtype: "grid",
            itemId: "grid_01",
            flex: 1,
            bind: {
                store: "{store_01}",
            },
            columnSortable: true,
            stateful: true,
            stateId: "WMA534_grid_v1_" + window.sessionStorage.getItem("loginFlagUser"),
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
            tbar: [

                "->",
                {
                    xtype: "button",
                    itemId: "btn_Save",
                    text: replaceLocale("마감저장"),
                    ui: "btnCls_other2",
                },
                {
                    xtype: "button",
                    itemId: "btn_Cancel",
                    text: replaceLocale("마감취소"),
                    ui: "btnCls_other2",
                },
                {
                    xtype: "button",
                    itemId: "btn_Open_WMA622",
                    text: replaceLocale("재고조회"),
                    ui: "btnCls_other2",
                    handler: function () {
                        var Open_WMA622 = Ext.create("iPlusERP.view.MA.WMA600.WMA622_VW", {});
                        Open_WMA622.showWindowFlag = true;

                        var Window = Ext.create("Ext.window.Window", {
                            title: "재고현황",
                            width: "80%",
                            height: "80%",
                            layout: "fit",
                            items: [Open_WMA622],
                        });

                        Window.show();
                    },
                },
                {
                    xtype: "button",
                    itemId: "btn_SaveRemark",
                    text: replaceLocale("비고(의뢰시)저장"),
                    ui: "btnCls_other2",
                    tooltip: "입력한 비고(의뢰시) 내용을 저장합니다.",
                },
            ],
            columns: [
                {
                    xtype: "rownumberer",
                    text: "No",
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                        return "합계";
                    },
                },
                {
                    xtype: "checkcolumn",
                    dataIndex: "OUTPUT_FLAG1",
                    text: replaceLocale("마감") + "<br>" + replaceLocale("선택"),
                    renderer: function (value, meta, record) {
                        if (record.get("OUTPUT_FLAG") != "0") {
                            meta.tdCls = "x-item-disabled";
                        }
                        return new Ext.grid.column.Check().renderer(value);
                    },
                    // listeners: {
                    //   checkchange: function (column, rowIndex, checked, record, eOpts) {
                    //     if (checked) {
                    //       record.set("OUTPUT_FLAG1", false);
                    //     } else {
                    //       record.set("OUTPUT_FLAG1", true);
                    //     }
                    //   },
                    // },
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "OUTPUT_REQ_NO",
                    text: replaceLocale("출고의뢰번호"),
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "OUT_DATE",
                    text: replaceLocale("출고의뢰일"),
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "REG_DATE",
                    text: replaceLocale("불출요청일"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORD_EMP_NAME",
                    text: replaceLocale("요청자"),
                    align: "center",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORD_DEPT_NM",
                    text: replaceLocale("요청부서"),
                    align: "center",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "FROM_GBN_NAME",
                    text: replaceLocale("외주") + "<br>" + replaceLocale("구매"),
                    align: "center",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "FROM_ORIGINAL_NO",
                    text: replaceLocale("발주No"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MAT_CODE",
                    text: replaceLocale("품목코드"),
                    width: gColdWidth_MaterialCode,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_NAME",
                    text: replaceLocale("품목명"),
                    width: gColdWidth_MaterialName,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_SPEC",
                    text: replaceLocale("규격"),
                    width: gColdWidth_MaterialSpec,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MANUFACTORY",
                    text: replaceLocale("제조사"),
                    width: gColdWidth_Manufactory,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "DRAWING_NO",
                    text: replaceLocale("도면번호"),
                },
                {
                    xtype: "gridcolumn",
                    align: "center",
                    dataIndex: "OUT_TERM_GBN",
                    width: 50,
                    text: replaceLocale("출고") + "<br>" + replaceLocale("준수"),
                    renderer: function (value, meta, record) {
                        if (record.get("OUT_TERM_GBN") == "지연") {
                            meta.tdStyle = "border:1px solid red;color:red;";
                        } else if (value == "정상") {
                            meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
                        }
                        return value;
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "SUBUL_UPRICE",
                    text: "단가",
                    width: gColdWidth_Price,
                    renderer: function (value, metaData, record) {
                        metaData.style = "color:blue;";
                        return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_QTY",
                    text: "요청수량",
                    width: gColdWidth_Qty,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                        }
                    },
                    renderer: function (value, metaData, record) {
                        metaData.style = "color:blue;";
                        return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_AMT",
                    text: "요청금액",
                    width: gColdWidth_Price,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                        }
                    },
                    renderer: function (value, metaData, record) {
                        metaData.style = "color:blue;";
                        return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                    },
                    editor: null
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "OUTPUT_QTY",
                    text: "출고수량",
                    width: gColdWidth_Qty,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                        }
                    },
                    renderer: function (value, metaData, record) {
                        return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                    },
                    editor: null
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "OUTPUT_AMT",
                    text: "출고금액",
                    width: gColdWidth_Price,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                        }
                    },
                    renderer: function (value, metaData, record) {
                        metaData.style = "color:blue;";
                        return value > 0 ? Ext.util.Format.number(value, "0,000.###") : "";
                    },
                    editor: null
                },
                // {
                //   xtype: "gridcolumn",
                //   dataIndex: "OUTPUT_FLAG3",
                //   text: replaceLocale("출고<br/>마감"),
                //   renderer: function (value, metaData, record) {
                //     if (value == "2") {
                //       return "마감";
                //     } else {
                //       if (record.get("TOTAL_OUPUT_QTY") < record.get("ORDER_QTY") && record.get("TOTAL_OUPUT_QTY") > 0) {
                //         metaData.style = "color:red;";
                //         return "마감전";
                //       }
                //     }
                //   },
                // },
                {
                    align: "center",
                    dataIndex: "CLOSING_FLAG",
                    text: replaceLocale("출고") + "<br>" + replaceLocale("마감"),
                    renderer: function (value, meta, record) {
                        if (value == "마감전") {
                            meta.tdStyle = "border:1px solid red;color:red";
                            return value;
                        } else {
                            meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
                            return value;
                        }
                    },
                },
                // {
                //   xtype: "gridcolumn",
                //   dataIndex: "OUTPUT_FLAG3",
                //   text: replaceLocale("출고<br/>여부"),
                //   renderer: function (value, metaData, record) {
                //     if (value == "2" || record.get("TOTAL_OUPUT_QTY") >= record.get("ORDER_QTY")) {
                //       return "완료";
                //     } else if (
                //       value != "2" &&
                //       record.get("TOTAL_OUPUT_QTY") < record.get("ORDER_QTY") &&
                //       record.get("TOTAL_OUPUT_QTY") > 0
                //     ) {
                //       metaData.style = "color:red;";
                //       return "진행중";
                //     } else {
                //       metaData.style = "color:red;";
                //       return "출고전";
                //     }
                //   },
                // },
                {
                    align: "center",
                    dataIndex: "OUTPUT_STATUS",
                    text: replaceLocale("출고") + "<br>" + replaceLocale("여부"),
                    width: 85,
                    renderer: function (value, meta, record) {
                        if (value == "출고진행중") {
                            meta.tdStyle = "border:1px solid red;color:red;";
                        } else if (value == "출고완료") {
                            meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
                        }
                        return value;
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "OUTPUT_DATE",
                    text: replaceLocale("출고일"),
                    width: gColdWidth_Date,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "OUTPUT_EMP_NAME",
                    text: replaceLocale("출고자"),
                    align: "center",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "OUTPUT_NO",
                    text: replaceLocale("출고번호"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "OUT_WAREHOUSE_NAME",
                    text: replaceLocale("출고창고"),
                    width: gColdWidth_WareHouse,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REQ_WAREHOUSE_NAME",
                    text: replaceLocale("입고창고"),
                    width: gColdWidth_WareHouse,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "USE_NAME",
                    text: replaceLocale("사용용도"),
                    align: "center",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "LOT_INFO",
                    text: replaceLocale("Lot No"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REFE",
                    text: replaceLocale("비고(의뢰시)"),
                    cls: "editColumnCls",
                    renderer: function (value, metaData) {
                        metaData.tdStyle = "background-color:#FFFFE0;";
                        return value;
                    },
                    editor: {
                        xtype: "textfield",
                        selectOnFocus: true,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "T_ORDER_NO",
                    text: replaceLocale("수주/생산 No"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "T_ITEM_CODE",
                    text: replaceLocale("제품코드"),
                    width: gColdWidth_MaterialCode,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "T_ITEM_NAME",
                    text: replaceLocale("제품명"),
                    width: gColdWidth_MaterialName,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "REMARK",
                    text: replaceLocale("비고(처리시)"),
                },
                {
                    xtype: "checkcolumn",
                    dataIndex: "DELETE_FLAG",
                    text: replaceLocale("마감") + "<br>" + replaceLocale("취소"),
                    renderer: function (value, meta, record) {
                        console.log(record.get("OUTPUT_FLAG"));
                        if (record.get("OUTPUT_FLAG") == "0") {
                            meta.tdCls = "x-item-disabled";
                        }
                        return new Ext.grid.column.Check().renderer(value);
                    },
                },
            ],
        },
    ],
});
