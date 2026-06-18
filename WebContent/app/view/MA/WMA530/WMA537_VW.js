/***************************************************************************
 * 프로그램명 : 구매자재>자재출고관리>출고마감관리
 * 파  일  명 : WMA537_VW
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2019.12.16
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고마감관리 view
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA530.WMA537_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA537_VW",

    controller: "WMA537_CT",
    viewModel: {
        type: "WMA537_ST",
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
                                    itemId: "btn_SearchDate01",
                                    dfLink: "df_Search01",
                                    text: "출고일",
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
                                    text: "불출요청일",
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
                                                //												value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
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
                                    ui: "btnCls_other3",
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "textfield",
                                                itemId: "SearchItem",
                                                emptyText: "품목통합검색",
                                                autoEl: {
                                                    "data-qtip": "품목통합검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchOutputReqNo",
                                                emptyText: "출고의뢰번호",
                                                autoEl: {
                                                    "data-qtip": "출고의뢰번호",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "warehouse_name",
                                                emptyText: "의뢰창고",
                                                autoEl: {
                                                    "data-qtip": "의뢰창고",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchReqDept",
                                                emptyText: "요청부서",
                                                autoEl: {
                                                    "data-qtip": "요청부서",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchReqName",
                                                emptyText: "요청자",
                                                autoEl: {
                                                    "data-qtip": "요청자",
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
                                            // {
                                            // 	xtype: 'combobox',
                                            // 	itemId: 'cbo_Plant',
                                            // 	emptyText: '회사명',
                                            // 	autoEl: {
                                            // 		'data-qtip': "회사명"
                                            // 	},
                                            // 	queryMode: 'local',
                                            // 	displayField: 'CODE_NAME',
                                            // 	valueField: 'CODE_ID',
                                            // 	bind: {
                                            // 		store: '{storeCombo_Plant}'
                                            // 	},
                                            // 	forceSelection: true
                                            // },
                                            {
                                                xtype: "tagfield",
                                                itemId: "cbo_Plant",
                                                emptyText: replaceLocale("사업장"),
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
                                                xtype: "combobox",
                                                itemId: "cbo_Gubun",
                                                emptyText: "출고여부",
                                                autoEl: {
                                                    "data-qtip": "출고여부",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_Gubun}",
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
                                {
                                    xtype: "component",
                                    hidden: true,
                                    html:
                                        '<form id="printForm_WSA414_01">' +
                                        '<input name="FACTORY_CODE">' +
                                        '<input name="SHIPPING_NO">' +
                                        '<input name="OPMAN_CODE">' +
                                        "</form>",
                                },
                            ],
                        },
                        {
                            xtype: "fieldcontainer",
                            layout: "hbox",
                            defaults: {
                                margin: "0 1 0 0",
                            },
                            items: [
                                {
                                    xtype: "button",
                                    itemId: "btn_Move_WMA528",
                                    ui: "btnCls_other2",
                                    text: "출고처리로 이동",
                                },
                            ],
                            hidden: true,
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
            viewConfig: {
                emptyText: "<center>데이터가 없습니다.</center>",
                stripeRows: false,
                enableTextSelection: true,
            },
            plugins: [
                {
                    ptype: "cellediting",
                    clicksToEdit: 1,
                },
                {
                    ptype: "gridexporter",
                },
            ],
            features: [
                {
                    ftype: "summary",
                    dock: "bottom",
                },
            ],
            columns: [
                {
                    xtype: "rownumberer",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                        return "합계";
                    },
                },
                {
                    xtype: "checkcolumn",
                    dataIndex: "CHECK_FLAG",
                    align: "center",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "마감<br>여부",
                    headerCheckbox: true,
                    renderer: function (value, meta, record, row, col) {
                        if (record.get("OUTPUT_FLAG") != "0") {
                            meta.tdCls = "x-item-disabled";
                        }
                        return new Ext.ux.CheckColumn().renderer(value);
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "OUTPUT_REQ_NO",
                    align: "left",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "출고의뢰번호",
                },
                {
                    xtype: "datecolumn",
                    align: "center",
                    format: "Y-m-d",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    dataIndex: "OUT_DATE",
                    text: "불출요청일",
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "DEPARTMENT_NAME",
                    text: "요청부서",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "BASE_NAME",
                    align: "left",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "요청자",
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "MAT_CODE",
                    text: "품목코드",
                    align: "center",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_NAME",
                    text: "품목명",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_SPEC",
                    text: "규격",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "PART_NO",
                    text: "Part No",
                    align: "left",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "MANUFACTORY",
                    text: "제조사",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "UNIT",
                    align: "center",
                    text: "단위",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "ORDER_QTY",
                    text: "출고의뢰량",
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
                    dataIndex: "TOTAL_OUTPUT_QTY",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "기출고수량",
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
                    align: "left",
                    dataIndex: "WAREHOUSE_NAME",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "의뢰창고명",
                },

                {
                    xtype: "gridcolumn",
                    dataIndex: "REFE",
                    align: "left",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    width: 250,
                    text: "비고",
                },
                {
                    xtype: "checkcolumn",
                    dataIndex: "CANCEL_FLAG",
                    align: "center",
                    draggable: false,
                    sortable: true,
                    hideable: false,
                    menuDisabled: true,
                    text: "마감<br>취소",
                    renderer: function (value, meta, record, row, col) {
                        if (record.get("OUTPUT_FLAG") == "0") {
                            meta.tdCls = "x-item-disabled";
                        }
                        return new Ext.ux.CheckColumn().renderer(value);
                    },
                },
            ],
        },
    ],
});
