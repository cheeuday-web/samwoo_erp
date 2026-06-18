Ext.define("iPlusERP.view.MA.WMA100.WMA110_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA110_VW",
    controller: "WMA110_CT",
    viewModel: {
        type: "WMA110_ST",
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
            title: replaceLocale("상세검색"),
            flex: 1,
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
            collapsible: true,
            items: [
                {
                    xtype: "fieldcontainer",
                    items: [
                        {
                            xtype: "button",
                            itemId: "btn_SearchDate01",
                            dfLink: "df_Search01",
                            text: replaceLocale("작성일"),
                            iconAlign: "right",
                            // iconCls: 'x-fa fa-caret-down',
                            ui: "btnCls_other3",
                            ytype: true,
                            menu: {
                                plain: true,
                                items: [
                                    { text: replaceLocale("기본"), gubun: "00", handler: "onBtn_Menu_Click" },
                                    { text: replaceLocale("1일"), gubun: "01", handler: "onBtn_Menu_Click" },
                                    { text: replaceLocale("1주"), gubun: "02", handler: "onBtn_Menu_Click" },
                                    { text: replaceLocale("1개월"), gubun: "03", handler: "onBtn_Menu_Click" },
                                    { text: replaceLocale("1년"), gubun: "04", handler: "onBtn_Menu_Click" },
                                    { xtype: "menuseparator" },
                                    { text: replaceLocale("직접입력") },
                                    {
                                        xtype: "datefield",
                                        itemId: "df_Search01_FromDate",
                                        emptyText: replaceLocale("From"),
                                        padding: "5 0",
                                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                        width: 130,
                                    },
                                    {
                                        xtype: "datefield",
                                        itemId: "df_Search01_ToDate",
                                        emptyText: replaceLocale("To"),
                                        width: 130,
                                        value: new Date(),
                                    },
                                    {
                                        xtype: "button",
                                        itemId: "btn_Apply",
                                        margin: 5,
                                        gubun: "05",
                                        ui: "btnCls_other2",
                                        text: replaceLocale("적용하기"),
                                    },
                                ],
                            },
                        },
                        {
                            xtype: "button",
                            ytype: true,
                            text: replaceLocale("검색어"),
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
                                        itemId: "searchItem",
                                        emptyText: replaceLocale("품목통합검색"),
                                        autoEl: {
                                            "data-qtip": "품목통합검색",
                                        },
                                        enableKeyEvents: true,
                                    },
                                    {
                                        xtype: "textfield",
                                        itemId: "serchPurchaseReqNo",
                                        emptyText: replaceLocale("구매요청번호"),
                                        autoEl: {
                                            "data-qtip": "구매요청번호",
                                        },
                                        enableKeyEvents: true,
                                    },
                                    {
                                        xtype: "textfield",
                                        itemId: "serchReqDept",
                                        emptyText: replaceLocale("요청부서"),
                                        autoEl: {
                                            "data-qtip": "요청부서",
                                        },
                                        enableKeyEvents: true,
                                    },
                                    {
                                        xtype: "textfield",
                                        itemId: "serchReqName",
                                        emptyText: replaceLocale("요청자"),
                                        autoEl: {
                                            "data-qtip": "요청자",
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
                                                text: replaceLocale("검색"),
                                            },
                                            "->",
                                            {
                                                xtype: "button",
                                                itemId: "btn_SearchReset",
                                                ui: "btnCls_other3",
                                                text: replaceLocale("초기화"),
                                            },
                                        ],
                                    },
                                ],
                            },
                        },
                        {
                            xtype: "button",
                            text: replaceLocale("선택사항"),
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
                                        // xtype: "combobox",
                                        xtype: "tagfield",
                                        itemId: "cboPlant",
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
                                                text: replaceLocale("적용하기"),
                                            },
                                            "->",
                                            {
                                                xtype: "button",
                                                itemId: "btn_OptionReset",
                                                ui: "btnCls_other3",
                                                text: replaceLocale("초기화"),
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
            xtype: "grid",
            itemId: "grid_01",
            flex: 1,
            title: replaceLocale("구매요청현황(현업용)"),
            bind: {
                store: "{store_01}",
            },
            stateful: true,
            stateId: "WMA110_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
            viewConfig: {
                emptyText: "<center>조회내역이 없습니다.</center>",
                stripeRows: false,
                enableTextSelection: true,
                getRowClass: function (record) {
                    return "";
                },
            },
            columnLines: true,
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
            ],
            tools: [
                {
                    xtype: "fieldcontainer",
                    layout: "hbox",
                    items: [
                        {
                            xtype: "button",
                            itemId: "btn_Move_WMA103",
                            text: replaceLocale("구매요청등록으로 이동"),
                            margin: "0 5 0 0",
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "button",
                            itemId: "btn_Move_WMA104",
                            text: replaceLocale("구매요청확정으로 이동"),
                            ui: "btnCls_other2",
                        },
                    ],
                },
            ],
            columns: [
                {
                    xtype: "rownumberer",
                    locked: true,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                        return "합계";
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "EMERGENCY_FLAG",
                    text: replaceLocale("긴급"),
                    width: 60,
                    locked: true,
                    renderer: function (value, meta, record) {
                        if (value == "1") {
                            meta.tdStyle = "background-color:red;border:1px solid red;color:#fff;";
                            value = "긴급";
                        } else if (value == "0") {
                            value = "";
                        }
                        return value;
                    },
                    exportRenderer: function (value, meta, record) {
                        if (value == "1") {
                            value = "긴급";
                        } else if (value == "0") {
                            value = "";
                        }
                        return value;
                    },
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 80,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "STATUS",
                    text: replaceLocale("상태"),
                    align: "center",
                    width: 60,
                    locked: true,
                    renderer: function (value, meta, record) {
                        if (value == "4") {
                            meta.tdStyle = "background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;";
                            value = "입고";
                        } else if (value == "3") {
                            meta.tdStyle = "border:1px solid #D39237;color:#D39237;";
                            value = "발주";
                        } else if (value == "2") {
                            meta.tdStyle = "border:1px solid #9C00AD;color:#9C00AD;";
                            value = "확정";
                        } else if (value == "1") {
                            meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
                            value = "요청";
                        }
                        return value;
                    },
                    exportRenderer: function (value, meta, record) {
                        if (value == "4") {
                            value = "입고";
                        } else if (value == "3") {
                            value = "발주";
                        } else if (value == "2") {
                            value = "확정";
                        } else if (value == "1") {
                            value = "요청";
                        }
                        return value;
                    },
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 80,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PURCHASE_REQ_FLAG",
                    text: replaceLocale("구매</br>확정"),
                    renderer: function (value, meta, record) {
                        if (value == "1") {
                            meta.tdStyle = "border:1px solid #3867E8;color:#3867E8;";
                            value = "확정";
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "DELETE_FLAG",
                    text: replaceLocale("구매</br>삭제"),
                    renderer: function (value, meta, record) {
                        if (value == "1") {
                            meta.tdStyle = "border:1px solid red;color:red;";
                            value = "삭제";
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PURCHASE_REQ_NO",
                    text: replaceLocale("구매요청번호"),
                    locked: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 140,
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "REQ_DATE",
                    text: replaceLocale("작성일"),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 160,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "BASE_NAME",
                    text: replaceLocale("요청자"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "DEPARTMENT_NAME",
                    text: replaceLocale("요청부서"),
                    exportStyle: {
                        width: 160,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_FLAG_NAME",
                    text: replaceLocale("품목<br>계정"),
                    exportStyle: {
                        width: 100,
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
                    text: replaceLocale("규 격"),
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
                    dataIndex: "UNIT",
                    text: replaceLocale("단위"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 100,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ESTIMATE_COMPANY",
                    text: replaceLocale("견적업체"),
                },

                {
                    xtype: "numbercolumn",
                    dataIndex: "REQ_QTY",
                    text: replaceLocale("요청량"),
                    editor: {
                        xtype: "numberfield",
                    },
                    renderer: function (value, meta, record) {
                        if (Number(value) != 0) {
                            meta.tdStyle = "color : blue";
                            return value;
                        }
                    },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            value = Ext.util.Format.number(value, "0,000.00");
                            return value;
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            return Ext.util.Format.number(value, "0,000.00");
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PURCHASE_QTY",
                    text: replaceLocale("확정량"),
                    editor: {
                        xtype: "numberfield",
                    },
                    renderer: function (value, meta, record) {
                        if (Number(value) != 0) {
                            meta.tdStyle = "color : blue";
                            return value;
                        }
                    },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            value = Ext.util.Format.number(value, "0,000.00");
                            return value;
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 140,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        }
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "DELIVERY_DATE",
                    text: replaceLocale("요청납기일"),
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
                    editable: true,
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORDER_NO",
                    text: replaceLocale("발주번호"),
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 160,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORDER_EMP_NAME",
                    text: replaceLocale("발주작성자"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CUSTOMER_NAME",
                    text: replaceLocale("발주업체"),
                    exportStyle: {
                        width: 240,
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "ORDER_DELIVERY_DATE",
                    text: replaceLocale("발주납기일"),
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 160,
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_QTY",
                    text: replaceLocale("발주량"),
                    editor: {
                        xtype: "numberfield",
                    },
                    renderer: function (value, meta, record) {
                        if (Number(value) != 0) {
                            meta.tdStyle = "color : blue";
                            return value;
                        }
                    },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            value = Ext.util.Format.number(value, "0,000.00");
                            return value;
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 120,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        }
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "INPUT_DATE",
                    text: replaceLocale("입고일"),
                    editable: true,
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: "center" },
                        width: 120,
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "INPUT_QTY",
                    text: replaceLocale("입고량"),
                    editor: {
                        xtype: "numberfield",
                    },
                    renderer: function (value, meta, record) {
                        if (Number(value) != 0) {
                            meta.tdStyle = "color : blue";
                            return value;
                        }
                    },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            value = Ext.util.Format.number(value, "0,000.00");
                            return value;
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 120,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "NOT_INPUT_QTY",
                    text: replaceLocale("미입고량"),
                    editor: {
                        xtype: "numberfield",
                    },
                    renderer: function (value, meta, record) {
                        if (Number(value) != 0) {
                            meta.tdStyle = "font-weight:bold; color : red";
                            return value;
                        }
                    },
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            value = Ext.util.Format.number(value, "0,000.00");
                            return value;
                        }
                    },
                    exportStyle: {
                        alignment: { horizontal: "right" },
                        width: 120,
                    },
                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        } else {
                            value = "";
                        }
                        return value;
                    },
                    exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            value = Ext.util.Format.number(value, "0,000.00");
                        }
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "USE_NAME",
                    text: replaceLocale("사용</br>용도"),
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "CF_DATE",
                    text: replaceLocale("승인일"),
                    hidden: true,
                },
            ],
        },
    ],
});
