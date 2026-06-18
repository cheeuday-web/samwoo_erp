/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고등록
 * 파  일  명 : WPR506_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.02
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산입고등록
 ***************************************************************************/
Ext.define("iPlusERP.view.PR.WPR100.WPR506_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WPR506_VW",

    controller: "WPR506",
    viewModel: {
        type: "WPR506",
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
            width: "100%",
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
                                    text: replaceLocale("검사일"),
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                text: replaceLocale("기본"),
                                                gubun: "00",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1일"),
                                                gubun: "01",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1주"),
                                                gubun: "02",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1개월"),
                                                gubun: "03",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1년"),
                                                gubun: "04",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            { xtype: "menuseparator" },
                                            { text: replaceLocale("직접입력") },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_FromDate",
                                                emptyText: "From",
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                                padding: "5 0",
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search01_ToDate",
                                                emptyText: "To",
                                                value: new Date(),
                                                width: 130,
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
                                    itemId: "btn_SearchDate02",
                                    dfLink: "df_Search02",
                                    text: replaceLocale("입고일"),
                                    iconAlign: "right",
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: "btnCls_other3",
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            {
                                                text: replaceLocale("기본"),
                                                gubun: "00",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1일"),
                                                gubun: "01",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1주"),
                                                gubun: "02",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1개월"),
                                                gubun: "03",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            {
                                                text: replaceLocale("1년"),
                                                gubun: "04",
                                                handler: "onBtn_Menu_Click",
                                            },
                                            { xtype: "menuseparator" },
                                            { text: replaceLocale("직접입력") },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search02_FromDate",
                                                emptyText: "From",
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                                padding: "5 0",
                                            },
                                            {
                                                xtype: "datefield",
                                                itemId: "df_Search02_ToDate",
                                                emptyText: "To",
                                                value: new Date(),
                                                width: 130,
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
                                                itemId: "serchCustName",
                                                emptyText: replaceLocale("거래처통합검색"),
                                                autoEl: {
                                                    "data-qtip": "거래처통합검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "SearchItem",
                                                emptyText: replaceLocale("품목통합검색"),
                                                autoEl: {
                                                    "data-qtip": "품목통합검색",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            // { xtype: "menuseparator" },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchOrderNo",
                                                emptyText: replaceLocale("수주번호"),
                                                autoEl: {
                                                    "data-qtip": "수주번호",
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
                                    text: replaceLocale("선택사항"),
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
                                                itemId: "cboPlant",
                                                emptyText: replaceLocale("사업부"),
                                                autoEl: {
                                                    "data-qtip": "사업부",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_Plant}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: "tagfield",
                                                itemId: "cboOrderGbn2",
                                                emptyText: replaceLocale("수주구분"),
                                                autoEl: {
                                                    "data-qtip": "수주구분",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{storeCombo_OrderGbn}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: "combobox",
                                                itemId: "cboState",
                                                emptyText: replaceLocale("진행상태"),
                                                autoEl: {
                                                    "data-qtip": "진행상태",
                                                },
                                                queryMode: "local",
                                                displayField: "CODE_NAME_FULL",
                                                valueField: "CODE_ID2",
                                                bind: {
                                                    store: "{storeCombo_StateGbn}",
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
                                {
                                    xtype: "tbspacer",
                                    flex: 1,
                                },
                                {
                                    xtype: "textfield",
                                    itemId: "tf_Search",
                                    fieldLabel: "통합검색",
                                    emptyText: "수주번호, 영업담당자, 거래처, 품목코드, 품목명, 규격", //Part No, 제조사, S/No, C/S No
                                    flex: 2,
                                    inputType: "search",
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                },
                                {
                                    xtype: "textfield",
                                    labelAlign: "right",
                                    itemId: "tf_ClosingDate",
                                    maxWidth: 80,
                                    flex: 1,
                                    fieldLabel: "",
                                    labelSeparator: " ",
                                    labelWidth: 90,
                                    hidden: true,
                                },
                                {
                                    xtype: "displayfield",
                                    itemId: "tf_Info",
                                    hidden: true,
                                    fieldStyle: "font-weight:bold; font-size:14px; color:#FF696A",
                                },
                                {
                                    xtype: "container",
                                    layout: {
                                        type: "hbox",
                                        pack: "end",
                                    },
                                    flex: 1,
                                    items: [
                                        {
                                            xtype: "button",
                                            itemId: "btn_PrtBarcode",
                                            text: replaceLocale("바코드출력"),
                                            ui: "btnCls_other2",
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
            xtype: "gridpanel",
            itemId: "grid_01",
            flex: 1,
            padding: "0 10 0 10",
            bind: {
                store: "{gridStore_01}",
            },
            selModel: {
                //그리드 선택방식
                type: "spreadsheet",
                columnSelect: true,
                extensible: false,
                listeners: {
                    selectionchange: "onSelectionChange",
                    // 또는 selectionchange: function(selModel, selection) { ... }
                },
            },
            columnSortable: true,
            columnLines: true,
            stateful: true,
            stateId: "WPR506_VW_grid_01_V2" + window.sessionStorage.getItem("loginFlagUser"),
            plugins: [
                {
                    ptype: "cellediting",
                    clicksToEdit: 1,
                },
                {
                    ptype: "clipboard",
                }, //해당 데이터 드래그 해서 복사
                {
                    ptype: "gridexporter",
                },
            ],
            // viewConfig: {
            //   stripeRows: true,
            //   enableTextSelection: false, // 텍스트 선택 비활성화
            //   preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
            // },
            columns: [
                {
                    xtype: "checkcolumn",
                    dataIndex: "SELECT_FLAG",
                    text: replaceLocale("선택"),
                    width: 50,
                    headerCheckbox: true,
                    locked: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "INPUT_FLAG",
                    text: replaceLocale("상태"),
                    align: "center",
                    width: 80,
                    locked: true,
                    renderer: function (value, meta) {
                        //console.log(value);
                        // 0:미입고/ 1:완료 / 2:부분입고
                        if (value == "0") {
                            meta.tdStyle = "background-color:red;color:#fff;";
                            return "미입고";
                        } else if (value == "1") {
                            meta.tdStyle = "background-color:blue;color:#fff;";
                            return "입고완료";
                        } else if (value == "2") {
                            meta.tdStyle = "background-color:blue;color:#fff;";
                            return "부분입고";
                        } else {
                            return "";
                        }
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "ORDER_NO",
                    text: replaceLocale("수주번호"),
                    align: "center",
                    locked: true,
                    renderer: function (value, meta, record) {
                        meta.tdCls = "fontImpotantCls";
                        return value;
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "CUSTOMER_NAME",
                    text: replaceLocale("거래처"),
                    width: 120,
                },
                {
                    xtype: "gridcolumn",
                    text: replaceLocale("완제품"),
                    columns: [
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ITEM_CODE",
                            text: replaceLocale("품목코드"),
                            align: "center",
                            width: 75,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ITEM_NAME",
                            text: replaceLocale("품목명"),
                            width: 200,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ITEM_SPEC",
                            text: replaceLocale("규격"),
                        },
                    ],
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "PROD_DATE",
                    text: replaceLocale("작업지시일"),
                    width: 95,
                    editor: null,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PROD_QTY",
                    text: replaceLocale("작업지시량"),
                    width: 95,
                    format: "0,000.0",
                    editor: null,
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "PROD_ETIME",
                    text: replaceLocale("생산일"),
                    width: 90,
                    editor: null,
                },

                {
                    xtype: "gridcolumn",
                    text: replaceLocale("공정생산품"),
                    columns: [
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PROD_ITEM_CODE",
                            text: replaceLocale("품목코드"),
                            align: "center",
                            width: 75,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PROD_ITEM_NAME",
                            text: replaceLocale("품목명"),
                            width: 200,
                            renderer: function (value, meta) {
                                meta.tdStyle = "font-weight:bold;";
                                return value;
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "PROD_ITEM_SPEC",
                            text: replaceLocale("규격"),
                        },
                    ],
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "SYSTEM_LOT_NO",
                    text: replaceLocale("Lot No"),
                    editor: null,
                    width: 100,
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "PROD_RSLT_QTY",
                    text: replaceLocale("생산량"),
                    editor: null,
                    width: 80,
                    format: "0,000.0",
                    renderer: function (value, meta) {
                        meta.tdStyle = "font-weight:bold;";
                        return Ext.util.Format.number(value, "0,000.0");
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "GOOD_QTY",
                    text: replaceLocale("합격량"),
                    editor: null,
                    width: 80,
                    format: "0,000.0",
                    renderer: function (value, meta) {
                        meta.tdStyle = "color:blue;font-weight:bold;";
                        return Ext.util.Format.number(value, "0,000.0");
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "BAD_QTY",
                    text: replaceLocale("불량량"),
                    editor: null,
                    width: 80,
                    format: "0,000.0",
                    renderer: function (value, meta) {
                        meta.tdStyle = "color:red;font-weight:bold;";
                        return Ext.util.Format.number(value, "0,000.0");
                    },
                },
                {
                    xtype: "gridcolumn",
                    text: replaceLocale("현재고량"),
                    columns: [
                        {
                            xtype: "numbercolumn",
                            dataIndex: "NOW_QTY1",
                            format: "0,000",
                            text: "CNT",
                            editor: null,
                            renderer: function (value, meta, record) {
                                meta.tdStyle = "color:black;font-weight:bold;";
                                return Ext.util.Format.number(value, "0,000");
                            },
                            exportRenderer: function (value) {
                                return Ext.util.Format.number(value, "0,000");
                            },
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "NOW_QTY2",
                            format: "0,000",
                            text: "CAB",
                            editor: null,
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "NOW_QTY3",
                            format: "0,000",
                            text: "EVC",
                            editor: null,
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "NOW_QTY_SUM",
                            // text: replaceLocale("이전입고량"),
                            text: replaceLocale("합계"),
                            editor: null,
                            width: 100,
                            format: "0,000.0",
                        },
                    ],
                },

                {
                    xtype: "numbercolumn",
                    dataIndex: "INPUT_QTY",
                    text:
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        replaceLocale("입고량"),
                    width: 80,
                    cls: "editColumnCls",
                    format: "0,000.0",
                    editor: {
                        xtype: "numberfield",
                        format: "0,000.0",
                        maskRe: /[0-9]/,
                        decimalPrecision: 1,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                    },
                    renderer: function (value, meta) {
                        meta.tdStyle = "background-color:#87CEEB;color:black;font-weight:bold";
                        return Ext.util.Format.number(value, "0,000");
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "IN_BOX_QTY",
                    text:
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        replaceLocale("포장량"),
                    width: 80,
                    cls: "editColumnCls",
                    format: "0,000.0",
                    editor: {
                        xtype: "numberfield",
                        format: "0,000.0",
                        maskRe: /[0-9]/,
                        decimalPrecision: 1,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                    },
                    renderer: function (value, meta) {
                        meta.tdStyle = "background-color:#87CEEB;color:black;font-weight:bold";
                        return Ext.util.Format.number(value, "0,000");
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "INPUT_REST_QTY",
                    text: replaceLocale("입고잔량"),
                    width: 100,
                    editor: null,
                    format: "0,000.0",
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "INPUT_DATE",
                    text: replaceLocale("입고일"),
                    width: 90,
                    cls: "editColumnCls",
                    editor: {
                        xtype: "datefield",
                        format: "Ymd",
                        selectOnFocus: true,
                        allowBlank: false,
                    },
                    renderer: function (value, meta) {
                        meta.tdStyle = "background-color:#FFF44F;color:black;";
                        return Ext.Date.format(new Date(value), "Y/m/d");
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "WAREHOUSE_NAME",
                    text:
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                        replaceLocale("입고창고"),
                    align: "center",
                    cls: "editColumnCls",
                    width: 100,
                    editor: {
                        xtype: "textfield",
                        itemId: "WAREHOUSE_NAME",
                        editable: true,
                        triggers: {
                            search: {
                                cls: "x-form-search-trigger",
                                handler: "onOpenWindow",
                            },
                        },
                    },
                    renderer: function (value, meta) {
                        meta.tdStyle = "background-color:#FFF44F;color:black;";
                        return value;
                    },
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "WAREHOUSE_CODE",
                    hidden: true,
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "INPUT_CHARGE_NAME",
                    text: replaceLocale("입고자"),
                    align: "center",
                    width: 80,
                    renderer: function (value, meta) {
                        if (value == "") {
                            value = gBaseName;
                        }

                        return value;
                    },
                },
                {
                    xtype: "gridcolumn",
                    text: replaceLocale("검사정보"),
                    columns: [
                        {
                            xtype: "datecolumn",
                            dataIndex: "INSPECT_REQ_DATE",
                            text: replaceLocale("검사의뢰일"),
                            width: 90,
                            editor: null,
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "INSPECT_DATE",
                            text: replaceLocale("검사일"),
                            width: 90,
                            editor: null,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "INSPECT_CHARGE_NAME",
                            text: replaceLocale("검사자"),
                            align: "center",
                            width: 80,
                        },
                    ],
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "FINAL_OPMAN_NAME",
                    text: replaceLocale("최종등록자"),
                    align: "center",
                    width: 80,
                },
                {
                    xtype: "datecolumn",
                    format: "Y/m/d H:i",
                    dataIndex: "FINAL_OPTIME",
                    text: replaceLocale("최종등록시간"),
                    align: "center",
                    width: 130,
                    editor: null,
                },
                {
                    xtype: "component",
                    hidden: true,
                    html: '<form id="print_Barcode">' + '<input name="EMPLOYEE_NO">' + "</form>",
                },
            ],
        },
        {
            xtype: "tabpanel",
            itemId: "tabpanel_Main",
            flex: 1,
            items: [
                {
                    xtype: "gridpanel",
                    title: replaceLocale("소모처리현황"),
                    itemId: "grid_OutMaterial2",
                    bind: {
                        store: "{gridStore_OutMaterial2}",
                    },
                    flex: 1,
                    selModel: "cellmodel",
                    columnLines: true,
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "OUTPUT_DATE",
                            text: replaceLocale("소모일"),
                            format: "Y-m-d",
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("품목정보"),
                            columns: [
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                    align: "center",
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
                                    dataIndex: "PART_NO",
                                    text: replaceLocale("Part No"),
                                },
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MANUFACTORY",
                                    text: replaceLocale("제조사"),
                                },
                            ],
                        },
                        {
                            xtype: "numbercolumn",
                            width: 60,
                            align: "end",
                            dataIndex: "OUT_QTY",
                            text: replaceLocale("소모량"),
                            editor: {
                                xtype: "numberfield",
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "LOT_INFO",
                            text: replaceLocale("LOT No"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "OUT_WAREHOUSE_NAME",
                            text: replaceLocale("창고"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REMARK",
                            text: replaceLocale("비고"),
                            minWidth: 150,
                        },
                        {
                            xtype: "actioncolumn",
                            text: replaceLocale("삭<br>제"),
                            width: 40,
                            align: "center",
                            items: [
                                {
                                    handler: "onRemove_OutMaterial2",
                                    getClass: function (v, meta, rec) {
                                        return "x-fas fa-minus-square";
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: "gridpanel",
                    itemId: "grid_02",
                    title: replaceLocale("생산입고등록"),
                    flex: 2,
                    hidden: true,
                    scrollable: true,
                    padding: "0 10 0 10",
                    bind: {
                        store: "{gridStore_02}",
                    },
                    //selModel: 'cellmodel',
                    columnLines: true,
                    viewConfig: {
                        enableTextSelection: false, // 텍스트 선택 비활성화
                        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                        overItemCls: "row-over-color-none",
                    },
                    selModel: {
                        type: "spreadsheet",
                        // Disables sorting by header click, though it will be still available via menu
                        columnSelect: false,
                        pruneRemoved: false,
                        extensible: false,
                    },
                    plugins: [
                        {
                            ptype: "cellediting",
                            clicksToEdit: 1,
                        },
                        {
                            ptype: "gridexporter",
                        },
                        // {
                        //   ptype: "clipboard",
                        // },
                    ],
                    tbar: [
                        {
                            xtype: "datefield",
                            itemId: "INPUT_DATE",
                            fieldLabel: replaceLocale("입고일"),
                            hidden: true,
                            value: new Date(),
                            beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                            ],
                            format: "Y-m-d",
                        },
                        {
                            xtype: "textfield",
                            name: "WAREHOUSE_CODE",

                            itemId: "regWareHouseCode",
                            hidden: true,
                        },
                        {
                            xtype: "textfield",
                            fieldLabel: replaceLocale("입고창고명"),
                            name: "WAREHOUSE_NAME",
                            hidden: true,
                            itemId: "regWareHouseName",
                            enableKeyEvents: true,
                            inpuyType: "search",
                            editable: false,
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
                            xtype: "button",
                            itemId: "btn_onLotSave",
                            text: replaceLocale("입고등록"),
                            hidden: true,
                            margin: "0 5 0 0",
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "button",
                            itemId: "btn_onLotDelete",
                            text: replaceLocale("입고삭제"),
                            hidden: true,
                            ui: "btnCls_other2",
                            margin: "0 5 0 0",
                        },
                    ],
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "SELECT_FLAG",
                            text: replaceLocale("선택"),
                            width: 50,
                            headerCheckbox: true,
                        },
                        {
                            xtype: "checkcolumn",
                            dataIndex: "INPUT_FLAG",
                            text: replaceLocale("입고"),
                            align: "center",
                            width: 50,
                            disabled: true,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ITEM_CODE",
                            text: replaceLocale("품목코드"),
                            align: "center",
                            width: 75,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "ITEM_NAME",
                            text: replaceLocale("품목명"),
                            width: 200,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "SYSTEM_LOT_NO",
                            text: replaceLocale("Lot No"),
                            width: 100,
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "INPUT_QTY",
                            text: "입고량",
                            width: 80,
                            format: "0,000.0",
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "IN_BOX_QTY",
                            text: "포장량",
                            width: 80,
                            format: "0,000.0",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "WAREHOUSE_NAME",
                            text: replaceLocale("입고창고"),
                            align: "center",
                            width: 100,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "FINAL_OPMAN_NAME",
                            text: replaceLocale("최종등록자"),
                            align: "center",
                            width: 100,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "FINAL_OPTIME",
                            text: replaceLocale("최종등록시간"),
                            align: "center",
                            width: 120,
                        },
                    ],
                    listeners: {
                        rowclick: function (grid, record, element, rowIdx, e, eOpts) {
                            grid.getSelectionModel().select(rowIdx);
                        },
                    },
                },
                {
                    xtype: "gridpanel",
                    title: replaceLocale("소모처리"),
                    itemId: "grid_OutMaterial1",
                    hidden: true,
                    bind: {
                        store: "{gridStore_OutMaterial1}",
                    },
                    flex: 1,
                    selModel: "cellmodel",
                    columnLines: true,
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                        overItemCls: "row-over-color-none",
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
                    tbar: [
                        {
                            xtype: "datefield",
                            // name: 'OUT_DATE',
                            itemId: "df_OUT_DATE",
                            fieldLabel: replaceLocale("소모일"),
                            value: new Date(),
                            maxValue: new Date(),
                            beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                            ],
                            format: "Y-m-d",
                        },
                        {
                            xtype: "combobox",
                            // name: 'WAREHOUSE_CODE',
                            itemId: "cbo_WAREHOUSE",
                            fieldLabel: replaceLocale("소모창고"),
                            beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                            ],
                            margin: "0 5 0 0",
                            queryMode: "local",
                            displayField: "WAREHOUSE_NAME",
                            valueField: "WAREHOUSE_CODE",
                            bind: {
                                store: "{cboStore_WAREHOUSE}",
                            },
                            forceSelection: true,
                        },
                        {
                            xtype: "button",
                            itemId: "btn_AddOutMaterial",
                            text: replaceLocale("품목추가"),
                            margin: "0 5 0 0",
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "button",
                            itemId: "btn_RegOutMaterial",
                            text: replaceLocale("저장"),
                            ui: "btnCls_other2",
                        },
                    ],
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "gridcolumn",
                            text: replaceLocale("품목정보"),
                            columns: [
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                    align: "center",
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
                                    dataIndex: "PART_NO",
                                    text: replaceLocale("Part No"),
                                },
                                {
                                    xtype: "gridcolumn",
                                    dataIndex: "MANUFACTORY",
                                    text: replaceLocale("제조사"),
                                },
                            ],
                        },
                        {
                            xtype: "numbercolumn",
                            width: 70,
                            align: "end",
                            dataIndex: "OUT_QTY",
                            text: '<font color="#FF006C">*</font>' + replaceLocale("소모량"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "numberfield",
                            },
                        },
                        {
                            xtype: "numbercolumn",
                            width: 70,
                            align: "end",
                            dataIndex: "NOW_QTY",
                            text: replaceLocale("현재고량"),
                            editor: {
                                xtype: "numberfield",
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "LOT_INFO",
                            text: '<font color="#FF006C">*</font> ' + replaceLocale("LOT No"),
                            cls: "editColumnCls",
                            editor: {
                                xtype: "textfield",
                                editable: false,
                                triggers: {
                                    search: {
                                        cls: "x-form-search-trigger",
                                        handler: "onOpenWindow_Grid",
                                    },
                                },
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "REMARK",
                            text: replaceLocale("비고"),
                            minWidth: 150,
                            editor: {
                                xtype: "textfield",
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: "actioncolumn",
                            text: replaceLocale("삭<br>제"),
                            width: 40,
                            align: "center",
                            items: [
                                {
                                    handler: "onRemove_OutMaterial1",
                                    getClass: function (v, meta, rec) {
                                        return "x-fas fa-minus-square";
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
