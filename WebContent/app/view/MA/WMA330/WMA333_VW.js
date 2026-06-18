/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>발주대비 입고현황
 * 파  일  명 : WMA333_VW
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.07.25
 * 수정이력 
 *    1. 2023.07.25
 *       - 수정자   :
 *       - 수정내역 : 

 * 설      명 : 발주대비 입고현황 view
 ***************************************************************************/
Ext.define("iPlusERP.view.WMA330.WMA333_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA333_VW",
    controller: "WMA333_CT",
    viewModel: {
        type: "WMA333_ST",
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
                                    text: "입고일",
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
                                                format: "Y-m-d",
                                                width: 120,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                editable: false,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_ToDate",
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
                                    text: "납기일",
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
                                                format: "Y-m-d",
                                                value: new Date(),
                                                width: 120,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search02_ToDate",
                                                emptyText: "To",
                                                format: "Y-m-d",
                                                value: new Date(),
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
                                    itemId: "btn_SearchDate03",
                                    dfLink: "df_Search03",
                                    text: "반입일",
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
                                            { text: "기본", gubun: "00", handler: "onBtn_Menu_Click" },
                                            { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                                            { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                                            { text: "1개월", gubun: "03", handler: "onBtn_Menu_Click" },
                                            { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                                            { xtype: "menuseparator" },
                                            { text: "직접입력" },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search03_ToDate",
                                                emptyText: "From",
                                                format: "Y-m-d",
                                                value: new Date(),
                                                width: 120,
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search03_FromDate",
                                                emptyText: "To",
                                                format: "Y-m-d",
                                                value: new Date(),
                                            },
                                            {
                                                xtype: "button",
                                                itemId: "btn_Apply3",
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
                                                itemId: "searchItem",
                                                emptyText: "품목통합검색",
                                                autoEl: {
                                                    "data-qtip": "품목통합검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchOutputNo",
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
                                                xtype: "toolbar",
                                                padding: "5 0",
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
                                                filterPickList: true,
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
                                                editable: true,
                                                hidden: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: "tagfield",
                                                itemId: "cbo_WareHouse_Out",
                                                emptyText: "창고",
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
                                                forceSelection: true,
                                                editable: true,
                                                filterPickList: true,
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
        },
    ],
    items: [
        {
            xtype: "gridpanel",
            itemId: "grid_01",
            flex: 1,
            bind: {
                store: "{store_01}",
            },

            features: [
                {
                    ftype: "summary",
                    dock: "top",
                },
            ],
            columnLines: true,
            columns: [
                {
                    xtype: "rownumberer",
                    width: gColdWidth_RowNumber3,
                    text: "No",
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return "합계";
                    },
                },
                {
                    xtype: "gridcolumn",
                    text: "발주번호",
                    align: "center",
                    dataIndex: "ORDER_NO",
                    width: gColdWidth_MainKeyNo,
                    hideable: false,
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "ORDER_DATE",
                    text: "발주일",
                    format: "Y-m-d",
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                    align: "center",
                    width: gColdWidth_Date,
                },
                {
                    xtype: "gridcolumn",
                    text: "구매처",
                    width: gColdWidth_CustomerName,
                    align: "left",
                    dataIndex: "CUSTOMER_NAME",
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "gridcolumn",
                    text: "품목코드",
                    align: "center",
                    dataIndex: "MATERIAL_CODE",
                    width: gColdWidth_MaterialCode,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "gridcolumn",
                    text: "품목명",
                    width: gColdWidth_MaterialName,
                    align: "left",
                    dataIndex: "MATERIAL_NAME",
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "gridcolumn",
                    text: "규격",
                    dataIndex: "MATERIAL_SPEC",
                    style: "text-align:center;",
                    align: "left",
                    width: gColdWidth_MaterialSpec,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "gridcolumn",
                    text: "단위",
                    style: "text-align:center;",
                    align: "center",
                    dataIndex: "UNIT_NAME",
                    width: gColdWidth_Unit,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "numbercolumn",
                    text: "발주단가",
                    dataIndex: "ORDER_UPRICE",
                    width: gColdWidth_Price,
                    style: "text-align:center;",
                    align: "end",
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "numbercolumn",
                    text: "발주량",
                    style: "text-align:center;",
                    align: "end",
                    dataIndex: "ORDER_QTY",
                    width: gColdWidth_Qty,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                    },
                },
                {
                    xtype: "datecolumn",
                    text: "납기일",
                    width: gColdWidth_Date,
                    style: "text-align:center;",
                    align: "center",
                    format: "Y-m-d",
                    dataIndex: "DELIVERY_DATE",
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "datecolumn",
                    text: "입고일",
                    style: "text-align:center;",
                    align: "center",
                    format: "Y-m-d",
                    dataIndex: "INPUT_DATE",
                    width: gColdWidth_Date,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "numbercolumn",
                    text: "중량(kg)",
                    align: "end",
                    dataIndex: "INPUT_UNIT_QTY",
                    width: gColdWidth_Qty,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                    },
                },
                {
                    xtype: "numbercolumn",
                    text: "입고량",
                    align: "end",
                    dataIndex: "INPUT_QTY",
                    width: gColdWidth_Qty,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                    },
                },
                {
                    xtype: "numbercolumn",
                    text: "입고단가",
                    align: "end",
                    dataIndex: "INPUT_UPRICE",
                    width: gColdWidth_Price,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                },
                {
                    xtype: "numbercolumn",
                    text: "입고액",
                    align: "end",
                    dataIndex: "INPUT_AMT",
                    width: gColdWidth_Price,
                    menuDisabled: true,
                    sortable: true,
                    draggable: false,
                    hideable: false,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                    },
                },
            ],
        },
    ],
});
