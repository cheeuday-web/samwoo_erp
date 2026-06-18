/***************************************************************************
 * 프로그램명 : 구매관리 > 자재입고관리 > 기타입고의뢰
 * 파  일  명 : WMA511
 * 작  성  자 : 유은조
 * 작  성  일 : 2023.12.16
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 기타입고의뢰 view
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA510.WMA513", {
    extend: "Ext.panel.Panel",
    xtype: "WMA513",

    controller: "WMA513",
    viewModel: {
        type: "WMA513",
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
                                    text: "검색어",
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
                                                xtype: "textfield",
                                                itemId: "txtOutputNo",
                                                emptyText: "기타입고번호",
                                                autoEl: {
                                                    "data-qtip": "기타입고번호검색",
                                                },
                                                inputType: "search",
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtOutputReqNo",
                                                emptyText: "기타입고요청번호",
                                                autoEl: {
                                                    "data-qtip": "기타입고요청번호검색",
                                                },
                                                inputType: "search",
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtTOrderNo",
                                                emptyText: "수주/생산번호",
                                                autoEl: {
                                                    "data-qtip": "수주/생산번호검색",
                                                },
                                                inputType: "search",
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtUseName",
                                                emptyText: "사용용도",
                                                autoEl: {
                                                    "data-qtip": "사용용도",
                                                },
                                                inputType: "search",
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
                                            // {
                                            //   xtype: "combobox",
                                            //   itemId: "cboPlant",
                                            //   emptyText: replaceLocale("사업장"),
                                            //   autoEl: {
                                            //     "data-qtip": "사업장",
                                            //   },
                                            //   queryMode: "local",
                                            //   displayField: "CODE_NAME",
                                            //   valueField: "CODE_ID",
                                            //   bind: {
                                            //     store: "{storeCombo_Plant}",
                                            //   },
                                            //   forceSelection: true,
                                            // },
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
                                                xtype: "tagfield",
                                                itemId: "cbo_WareHouse_Out",
                                                emptyText: "출고창고",
                                                autoEl: {
                                                    "data-qtip": "출고창고",
                                                },
                                                queryMode: "local",
                                                displayField: "WAREHOUSE_NAME",
                                                valueField: "WAREHOUSE_CODE",
                                                bind: {
                                                    store: "{cboStore_WareHouse_Out}",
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
                                                    "data-qtip": "입고창고",
                                                },
                                                queryMode: "local",
                                                displayField: "WAREHOUSE_NAME",
                                                valueField: "WAREHOUSE_CODE",
                                                bind: {
                                                    store: "{cboStore_WareHouse_In}",
                                                },
                                                publishes: "value",
                                                editable: true,
                                                forceSelection: true,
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
                                    xtype: "checkbox",
                                    itemId: "chk_TargetVcFlag",
                                    boxLabel: '<span style="color: blue;">매입전표대상건 조회</span>',
                                },
                                {
                                    xtype: "tbspacer",
                                    flex: 1,
                                },
                                {
                                    xtype: "textfield",
                                    itemId: "tf_Search",
                                    fieldLabel: "통합검색",
                                    emptyText: "폼목코드, 품목명, 규격, 거래처명",
                                    flex: 2,
                                    inputType: "search",
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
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
            selModel: "cellmodel",
            columnLines: true,
            // viewConfig: {
            //   enableTextSelection: true,
            //   emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
            //   overItemCls: "row-over-color-none",
            // },
            features: [
                {
                    ftype: "summary",
                    dock: "top",
                },
            ],
            tools: [
                {
                    xtype: "fieldcontainer",
                    layout: "hbox",
                    items: [
                        {
                            xtype: "button",
                            itemId: "btn_Move_WMA511",
                            text: replaceLocale("기타입고의뢰 이동"),
                            margin: "0 5 0 0",
                            ui: "btnCls_other2",
                        },
                        {
                            xtype: "button",
                            itemId: "btn_Move_WMA512",
                            text: replaceLocale("기타입고등록 이동"),
                            margin: "0 5 0 0",
                            ui: "btnCls_other2",
                        },
                    ],
                },
            ],
            columns: [
                {
                    xtype: "rownumberer",
                    locked: true,
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return "합계";
                    },
                },
                {
                    dataIndex: "OUTPUT_NO",
                    text: replaceLocale("기타입고번호"),
                    width: 110,
                    locked: true,
                    renderer: function (value, meta, record) {
                        meta.tdCls = "fontImpotantCls";
                        return value;
                    },
                },
                {
                    dataIndex: "OUTPUT_REQ_NO",
                    text: replaceLocale("요청번호"),
                    width: 110,
                },
                {
                    xtype: "datecolumn",
                    dataIndex: "OUTPUT_DATE",
                    text: replaceLocale("입고일"),
                },
                {
                    dataIndex: "REG_MAN_NAME",
                    text: replaceLocale("입고자"),
                },
                {
                    dataIndex: "ORDER_CHARGE_NAME",
                    text: replaceLocale("요청자"),
                },
                {
                    xtype: "gridcolumn",
                    dataIndex: "MATERIAL_CODE",
                    text: replaceLocale("품목코드"),
                    menuDisabled: "false",
                    hidden: false,
                },
                {
                    dataIndex: "MATERIAL_NAME",
                    width: 350,
                    text: replaceLocale("품목명"),
                    menuDisabled: "false",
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
                    dataIndex: "PART_NO",
                    text: replaceLocale("Part No"),
                },
                {
                    dataIndex: "DRAWING_NO",
                    text: replaceLocale("도면번호"),
                },
                {
                    dataIndex: "MATERIAL_UNIT",
                    text: replaceLocale("단위"),
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "OUTPUT_UNIT_QTY",
                    text: replaceLocale("입고중량") + replaceLocale("(kg)"),
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return Ext.util.Format.number(value, "0,000.0");
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "OUTPUT_QTY",
                    text: replaceLocale("입고량"),
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return Ext.util.Format.number(value, "0,000.0");
                        }
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "INPUT_UPRICE",
                    text: replaceLocale("단가"),
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "INPUT_AMOUNT",
                    text: replaceLocale("금액"),
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = "border-bottom:2px solid #32404E;color:#32404E";
                            return Ext.util.Format.number(value, "0,000.0");
                        }
                    },
                },
                {
                    dataIndex: "TAGET_VC_FLAG",
                    text: replaceLocale("매입<br>처리<br>대상"),
                    align: "center",
                    width: 70,
                    renderer: function (value, meta, record) {
                        if (value == "1") {
                            meta.tdStyle = "background-color:blue;color:#fff;";
                            value = "대상";
                        } else {
                            meta.tdStyle = "background-color:red;color:#fff;";
                            value = "미대상";
                        }
                        return value;
                    },
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "SETTLE_UNIT_QTY",
                    text: replaceLocale("매입처리중량(kg)"),
                },
                {
                    xtype: "numbercolumn",
                    dataIndex: "SETTLE_QTY",
                    text: replaceLocale("매입처리수량"),
                },
                {
                    dataIndex: "PLANT_NAME",
                    text: replaceLocale("사업장"),
                },
                {
                    dataIndex: "CUSTOMER_NAME",
                    text: replaceLocale("거래처"),
                },
                {
                    dataIndex: "OUT_WAREHOUSE_NAME",
                    text: replaceLocale("출고창고"),
                },
                {
                    dataIndex: "IN_WAREHOUSE_NAME",
                    text: replaceLocale("입고창고"),
                },
                {
                    dataIndex: "USE_NAME",
                    text: replaceLocale("사용용도"),
                },
                {
                    dataIndex: "T_ORDER_NO",
                    text: replaceLocale("수주/생산No"),
                },
                {
                    dataIndex: "T_ITEM_CODE",
                    text: replaceLocale("제품코드"),
                },
                {
                    dataIndex: "T_ITEM_NAME",
                    text: replaceLocale("제품명"),
                    width: 350,
                },
                {
                    dataIndex: "LOT_INFO",
                    text: replaceLocale("Lot No"),
                },
                {
                    dataIndex: "REMARK",
                    text: replaceLocale("비고"),
                    width: 400,
                },
            ],
        },
    ],
});
