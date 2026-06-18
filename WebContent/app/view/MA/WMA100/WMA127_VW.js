Ext.define("iPlusERP.view.MA.WMA100.WMA127_VW", {
    extend: "Ext.panel.Panel",
    xtype: "WMA127_VW",

    controller: "WMA127_CT",
    viewModel: {
        type: "WMA127_ST",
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
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                bind: {
                                                    store: "{cboStore_Plant}",
                                                },
                                                autoEl: {
                                                    "data-qtip": "사업장",
                                                },
                                                publishes: "value",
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
                                                    store: "{storeCombo_01}",
                                                },
                                                value: "",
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
                                    xtype: "fieldcontainer",
                                    itemId: "search_year",
                                    layout: "hbox",
                                    fieldLabel: "평균소모집계년도",
                                    margin: "0 5 0 0",
                                    items: [
                                        {
                                            xtype: "button",
                                            itemId: "btn_ArrowLeft",
                                            iconCls: "x-fa fa-angle-left fa-2x",
                                        },
                                        {
                                            xtype: "datefield",
                                            itemId: "df_year",
                                            fieldStyle: "text-align:center;",
                                            format: "Y",
                                            width: 50,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true,
                                        },
                                        {
                                            xtype: "button",
                                            itemId: "btn_ArrowRight",
                                            iconCls: "x-fa fa-angle-right fa-2x",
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
                                    margin: "0 25 0 0",
                                    fieldLabel: "품목통합검색",
                                    labelAlign: "right",
                                    labelSeparator: " ",
                                    labelWidth: 90,
                                    width: 450,
                                    enableKeyEvents: true,
                                    labelAlign: "right",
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
            title: replaceLocale("안전재고등록"),
            bind: {
                store: "{store_01}",
            },
            viewConfig: {
                emptyText: "<center>조회내역이 없습니다.</center>",
                //				stripeRows: false,
                //				enableTextSelection: true,
                //				getRowClass: function (record) {
                //					return 'boldText';
                //				}
            },
            columnLines: true,
            plugins: [
                {
                    ptype: "cellediting", //그리드 편집 가능
                    clicksToEdit: 1, //편집시 클릭수
                },
                {
                    ptype: "gridexporter",
                },
            ],
            features: [
                {
                    ftype: "summary",
                    dock: "top",
                },
            ],
            //	        tools:[
            //                {
            //                    xtype: 'fieldcontainer',
            //                    layout: 'hbox',
            //                    items: [
            //                        {
            //                            xtype: 'button',
            //                            itemId: 'btn_Move_WMA202',
            //                            text: replaceLocale('발주등록으로 이동'),
            //                            margin: '0 5 0 0',
            //                            ui: 'btnCls_other2'
            //                        },
            //                    ]
            //                }
            //            ],
            columns: [
                {
                    xtype: "rownumberer",
                    summaryType: "sum",
                    summaryRenderer: function (value, summaryData, dataIndex) {
                        return "합계";
                    },
                },
                {
                    text: replaceLocale("계정구분"),
                    align: "center",
                    dataIndex: "MATERIAL_FLAG_NAME",
                },
                {
                    text: replaceLocale("품목코드"),
                    align: "center",
                    dataIndex: "MATERIAL_CODE",
                },
                {
                    text: replaceLocale("품목명"),
                    align: "center",
                    dataIndex: "MATERIAL_NAME",
                },
                {
                    text: replaceLocale("규격"),
                    align: "center",
                    dataIndex: "MATERIAL_SPEC",
                },
                {
                    text: replaceLocale("단위"),
                    align: "center",
                    dataIndex: "UNIT_NAME",
                },
                {
                    text: replaceLocale("Part No"),
                    align: "center",
                    dataIndex: "PART_NO",
                },
                {
                    text: replaceLocale("계정구분"),
                    align: "center",
                    dataIndex: "MATERIAL_FLAG_NAME",
                },
                {
                    text: replaceLocale("제조사"),
                    dataIndex: "MANUFACTORY",
                },
                {
                    xtype: "numbercolumn",
                    text: '<strong><font color="#FF006C">*</font>안전재고</strong>',
                    cls: "columnCls01",
                    dataIndex: "SAFE_INVOICE",
                    editor: {
                        xtype: "numbercolumn",
                        enableKeyEvents: true,
                        editable: true,
                        triggers: {
                            clear: {
                                cls: "x-form-clear-trigger",
                                hidden: false,
                                handler: "onClearTrigger",
                            },
                        },
                    },
                },
                {
                    xtype: "numbercolumn",
                    text: replaceLocale("현재고량"),
                    dataIndex: "NOW_QTY",
                },
                {
                    xtype: "numbercolumn",
                    text: "<strong>" + replaceLocale("안전재고") + "<br>VS" + replaceLocale("현재고") + "(%)</strong>",
                    dataIndex: "SAFE_NOW_PER",
                },
                {
                    xtype: "numbercolumn",
                    text: replaceLocale("구매소요일"),
                    dataIndex: "LEAD_TIME",
                    hidden: true,
                },
                {
                    text: replaceLocale("기본구매거래처"),
                    align: "center",
                    dataIndex: "CUSTOMER_NAME",
                },
                {
                    text: replaceLocale("등급"),
                    align: "center",
                    dataIndex: "LEVEL_NAME",
                    hidden: true,
                },
                {
                    xtype: "numbercolumn",
                    text: replaceLocale("전년도<br>월평균출고량"),
                    dataIndex: "LASTYEAR_OUTPUT_AVG",
                },
                {
                    text: replaceLocale("년"),
                    align: "center",
                    defaultWidth: 70,
                    columns: [
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("총출고량"),
                            dataIndex: "OUTPUT_QTY",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("현재고량/<br>총출고량(%)"),
                            dataIndex: "NOW_OUTPUT_PER",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("월평균출고량"),
                            dataIndex: "OUTPUT_AVG",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("현재고량<br>/월 평균출고량(%)"),
                            dataIndex: "NOW_OUTAVG_PER",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("1월"),
                            dataIndex: "MOHTH_01",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("2월"),
                            dataIndex: "MOHTH_02",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("3월"),
                            dataIndex: "MOHTH_03",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("4월"),
                            dataIndex: "MOHTH_04",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("5월"),
                            dataIndex: "MOHTH_05",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("6월"),
                            dataIndex: "MOHTH_06",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("7월"),
                            dataIndex: "MOHTH_07",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("8월"),
                            dataIndex: "MOHTH_08",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("9월"),
                            dataIndex: "MOHTH_09",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("10월"),
                            dataIndex: "MOHTH_10",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("11월"),
                            dataIndex: "MOHTH_11",
                        },
                        {
                            xtype: "numbercolumn",
                            text: replaceLocale("12월"),
                            dataIndex: "MOHTH_12",
                        },
                    ],
                },
            ],
            listeners: {
                //				itemdblclick: 'onitemdblclick'
            },
        },
    ],
});
