/***************************************************************************
 * 프로그램명 : 구매관리 > 자재입고관리 > 매입마감처리
 * 파  일  명 : WMA363_01
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1. 2024.12.03
 *       - 수정자   : 김유진
 *       - 수정내역 : 검색어 조건 추가
 * 설      명 : 제품출고처리 viEW
 ***************************************************************************/
Ext.define("iPlusERP.view.MA.WMA360.WMA363_01", {
    extend: "Ext.panel.Panel",
    xtype: "WMA363_01",
    controller: "WMA363_01",
    viewModel: "WMA363_01",
    dockedItems: [
        {
            xtype: "commonToolbar2",
        },
    ],
    layout: {
        type: "vbox",
        align: "stretch",
    },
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
                                    text: replaceLocale("회계일"),
                                    iconAlign: "right",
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
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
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
                                    text: replaceLocale("검색어"),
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
                                                xtype: "textfield",
                                                itemId: "SearchMaterialCode",
                                                emptyText: "품목코드",
                                                autoEl: {
                                                    "data-qtip": "품목코드",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchMaterialName",
                                                emptyText: "품목명",
                                                autoEl: {
                                                    "data-qtip": "품목명",
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "serchMaterialSpec",
                                                emptyText: "규격",
                                                autoEl: {
                                                    "data-qtip": "규격",
                                                },
                                                enableKeyEvents: true,
                                            },

                                            {
                                                xtype: "textfield",
                                                itemId: "serchOrderNo",
                                                emptyText: replaceLocale("발주번호"),
                                                autoEl: {
                                                    "data-qtip": replaceLocale("발주번호"),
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
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: "5 0 0 0",
                                        },
                                        items: [
                                            {
                                                xtype: "tagfield",
                                                itemId: "tf_Plant",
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
                                    xtype: "fieldcontainer",
                                    layout: "hbox",
                                    defaults: {
                                        flex: 1,
                                        margin: "0 5 0 0",
                                    },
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
                                                    xtype: "textfield",
                                                    fieldLabel: "구매처코드",
                                                    name: "CUSTOMER_CODE",
                                                    itemId: "tfSallerCode",
                                                    hidden: true,
                                                },

                                                {
                                                    xtype: "textfield",
                                                    itemId: "tfSallerName",
                                                    name: "CUSTOMER_NAME",
                                                    emptyText: "구매처",
                                                    autoEl: {
                                                        "data-qtip": "구매처",
                                                    },
                                                    inputType: "search",
                                                    enableKeyEvents: true,
                                                    triggers: {
                                                        search: {
                                                            cls: "x-form-search-trigger",
                                                            hideOnReadOnly: false,
                                                            handler: "onOpenWindow",
                                                        },
                                                    },
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    xtype: "fieldcontainer",
                                    layout: "hbox",
                                    defaults: {
                                        flex: 1,
                                        margin: "0 5 0 0",
                                    },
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
                                                    xtype: "fieldcontainer",
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stertch",
                                                    },
                                                    fieldLabel: "마감월",
                                                    items: [
                                                        {
                                                            xtype: "button",
                                                            itemId: "btn_ArrowLeft",
                                                            iconCls: "x-fa fa-angle-left fa-2x",
                                                        },
                                                        {
                                                            xtype: "datefield",
                                                            itemId: "df_Search_Month",
                                                            width: 120,
                                                            format: "Y/m",
                                                            fieldStyle: "text-align:center;",
                                                            value: new Date(),
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                            readOnly: true,
                                                            editable: false,
                                                        },
                                                        {
                                                            xtype: "button",
                                                            itemId: "btn_ArrowRight",
                                                            iconCls: "x-fa fa-angle-right fa-2x",
                                                        },
                                                    ],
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
                                    fieldLabel: "품목통합검색",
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
            flex: 1,
            layout: "border",
            items: [
                {
                    xtype: "gridpanel",
                    itemId: "grid_01",
                    region: "west",
                    split: true,
                    flex: 1,
                    columnLines: true,
                    bind: {
                        store: "{store_01}",
                    },
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                    },
                    features: [
                        {
                            ftype: "grouping",
                            groupHeaderTpl: new Ext.XTemplate(
                                '<span style="font-weight:bold;">',
                                "{name}",
                                " / 합계: {[this.getSum(values.children)]}",
                                " / 구매처: {[values.children[0].get('CUSTOMER_NAME')]}",
                                " / 등록자: {[values.children[0].get('REGMAN_NAME')]}",
                                "</span>",
                                {
                                    getSum: function (records) {
                                        let sum = 0;
                                        Ext.Array.each(records, function (rec) {
                                            sum += Number(rec.get("TOT_PRICE") || 0);
                                        });
                                        return Ext.util.Format.number(sum, "0,000");
                                    },
                                }
                            ),
                            startCollapsed: false,
                        },
                    ],
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            align: "center",
                            dataIndex: "INPUT_VC_NO",
                            text: "매입처리번호",
                            width: 110,
                            renderer: function (value, meta, record) {
                                // meta.tdStyle = "font-weight:bold;color:blue";
                                meta.tdCls = "fontImpotantCls";
                                return value;
                            },
                        },
                        {
                            xtype: "datecolumn",
                            dataIndex: "ACCOUNT_DATE",
                            text: replaceLocale("회계일"),
                        },
                        {
                            dataIndex: "REGMAN_NAME",
                            text: replaceLocale("매입등록자"),
                        },

                        {
                            dataIndex: "CUSTOMER_NAME",
                            text: replaceLocale("구매처"),
                        },
                        {
                            xtype: "numbercolumn",
                            dataIndex: "TOT_PRICE",
                            width: 100,
                            text: replaceLocale("매입총금액"),
                            editor: null,

                            renderer: function (value, meta, record) {
                                if (Number(value) > 0) {
                                    meta.tdStyle = "font-weight: bold;;color:#3867E8";
                                    return Ext.util.Format.number(value, "0,000");
                                }
                            },
                        },
                        {
                            dataIndex: "INPUT_GBN_NAME",
                            text: replaceLocale("입출") + "<br>" + replaceLocale("구분"),
                            width: 45,
                        },
                    ],
                },
                {
                    flex: 3,
                    region: "center",
                    scrollable: true,
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    items: [
                        {
                            xtype: "form",
                            itemId: "form_Main",
                            dock: "top",
                            minWidth: 1200,
                            bodyPadding: 5,
                            trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                            items: [
                                {
                                    xtype: "fieldset",
                                    layout: {
                                        type: "vbox",
                                        align: "stretch",
                                    },
                                    flex: 1,
                                    items: [
                                        {
                                            xtype: "fieldcontainer",
                                            layout: "hbox",
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "5 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "textfield",
                                                            name: "INPUT_VC_NO",
                                                            itemId: "INPUT_VC_NO",
                                                            fieldLabel: replaceLocale("매입처리번호"),
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                            readOnly: true,
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                        },
                                                    ],
                                                },

                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "5 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "datefield",
                                                            name: "ACCOUNT_DATE",
                                                            itemId: "df_AccountDate",
                                                            fieldLabel: replaceLocale("회계일"),
                                                            value: new Date(),
                                                            editable: false,
                                                            allowBlank: false,
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "5 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "datefield",
                                                            name: "EXPDT_DATE",
                                                            itemId: "df_EXPDT_DATE",
                                                            fieldLabel: replaceLocale("지출요구일"),
                                                            value: new Date(),
                                                            editable: false,
                                                            allowBlank: false,
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "5 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "combobox",
                                                            fieldLabel: replaceLocale("부가세포함여부"),
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            itemId: "VAT_FLAG",
                                                            name: "VAT_FLAG",
                                                            editable: false,
                                                            allowBlank: false,
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{storeCombo_VatInFlag}",
                                                            },
                                                            value: "0",
                                                        },
                                                    ],
                                                },
                                                // {
                                                //   xtype: "fieldcontainer",
                                                //   flex: 1,
                                                //   layout: {
                                                //     type: "hbox",
                                                //     align: "stretch",
                                                //   },
                                                //   defaults: {
                                                //     margin: "0 10 0 0",
                                                //   },
                                                // },
                                            ],
                                        },
                                        {
                                            xtype: "fieldcontainer",
                                            layout: "hbox",
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            name: "CUSTOMER_NAME",
                                                            itemId: "CUSTOMER_NAME",
                                                            fieldLabel: replaceLocale("구매처"),
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            inputType: "search",
                                                            selectOnFocus: true,
                                                            allowBlank: false,
                                                            enableKeyEvents: true,
                                                            triggers: {
                                                                search: {
                                                                    cls: "x-form-search-trigger",
                                                                    hideOnReadOnly: false,
                                                                    handler: "onOpenWindow",
                                                                },
                                                            },
                                                            listeners: {
                                                                keyup: "onKeyUpCustomer",
                                                                change: function (field, value) {
                                                                    if (field.getValue().length == 0) {
                                                                        field.setCodeValue("");
                                                                    }
                                                                },
                                                            },
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            itemId: "CUSTOMER_CODE",
                                                            name: "CUSTOMER_CODE",
                                                            hidden: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            name: "REGMAN_NAME",
                                                            itemId: "REGMAN_NAME",
                                                            fieldLabel: replaceLocale("발행자"),
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            editable: false,
                                                            allowBlank: false,
                                                            selectOnFocus: true,
                                                            enableKeyEvents: true,
                                                            triggers: {
                                                                search: {
                                                                    cls: "x-form-search-trigger",
                                                                    hideOnReadOnly: false,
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
                                                        {
                                                            xtype: "textfield",
                                                            itemId: "REGMAN_CODE",
                                                            name: "REGMAN_CODE",
                                                            hidden: true,
                                                        },
                                                        {
                                                            xtype: "textfield",
                                                            itemId: "REGMAN_DEPT_CODE",
                                                            name: "REGMAN_DEPT_CODE",
                                                            hidden: true,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            name: "OPMAN_NAME2",
                                                            itemId: "OPMAN_NAME2",
                                                            fieldLabel: replaceLocale("변경자"),
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            editable: false,
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            name: "OPTIME2",
                                                            itemId: "OPTIME2",
                                                            fieldLabel: replaceLocale("변경일시"),
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            editable: false,
                                                            fomat: "Y/m/d H:i",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                        },
                                                    ],
                                                },

                                                // {
                                                //   xtype: "fieldcontainer",
                                                //   flex: 1,
                                                //   layout: {
                                                //     type: "hbox",
                                                //     align: "stretch",
                                                //   },
                                                //   defaults: {
                                                //     margin: "0 10 0 0",
                                                //   },
                                                // },
                                            ],
                                        },
                                        // {
                                        //   xtype: "fieldcontainer",
                                        //   layout: "hbox",
                                        //   items: [
                                        //     {
                                        //       xtype: "fieldcontainer",
                                        //       flex: 2,
                                        //       layout: {
                                        //         type: "hbox",
                                        //         align: "stretch",
                                        //       },
                                        //       defaults: {
                                        //         margin: "0 10 0 0",
                                        //       },
                                        //     },
                                        //   ],
                                        // },
                                        {
                                            xtype: "fieldcontainer",
                                            layout: "hbox",
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            fieldLabel: replaceLocale("입고금액"),
                                                            itemId: "SETTLE_PRICE_SUM",
                                                            name: "SETTLE_PRICE_SUM",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                            decimalPrecision: 0,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            fieldLabel: replaceLocale("부가세"),
                                                            itemId: "SETTLE_VAT_PRICE_SUM",
                                                            name: "SETTLE_VAT_PRICE_SUM",
                                                            readOnly: true,
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                            decimalPrecision: 0,
                                                            beforeLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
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
                                                            fieldLabel: replaceLocale("매입결제금액"),
                                                            itemId: "TOT_PRICE_SUM",
                                                            name: "TOT_PRICE_SUM",
                                                            readOnly: true,
                                                            decimalPrecision: 0,
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 1,
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "0 10 0 0",
                                                    },
                                                },
                                            ],
                                        },
                                        {
                                            xtype: "fieldcontainer",
                                            layout: "hbox",
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 4,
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
                                                            itemId: "BIGO",
                                                            name: "BIGO",
                                                            fieldLabel: replaceLocale("비고"),
                                                            flex: 4,
                                                        },
                                                    ],
                                                },
                                                // {
                                                //   xtype: "fieldcontainer",
                                                //   flex: 1,
                                                //   layout: {
                                                //     type: "hbox",
                                                //     align: "stretch",
                                                //   },
                                                //   defaults: {
                                                //     margin: "0 10 0 0",
                                                //   },
                                                // },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: "gridpanel",
                            itemId: "grid_02",
                            flex: 3,
                            columnLines: true,
                            bind: {
                                store: "{store_02}",
                            },
                            plugins: [
                                {
                                    ptype: "cellediting",
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: "gridexporter",
                                },
                                {
                                    ptype: "gridfilters",
                                },
                            ],
                            features: [
                                {
                                    ftype: "summary",
                                    dock: "top",
                                },
                            ],
                            stateful: true,
                            stateId: "WMA363_01_grid_02_v1" + window.sessionStorage.getItem("loginFlagUser"),
                            tbar: [
                                {
                                    xtype: "datefield",
                                    itemId: "InputDate_From",
                                    margin: "0 2 0 0",
                                    fieldLabel: replaceLocale("입고일"),
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                    editable: false,
                                },
                                {
                                    xtype: "datefield",
                                    itemId: "InputDate_To",
                                    margin: "0 25 0 0",
                                    editable: false,
                                    value: new Date(),
                                },
                                {
                                    xtype: "textfield",
                                    itemId: "tf_Search_01",
                                    fieldLabel: replaceLocale("통합검색"),
                                    emptyText: "품목명, 규격, 입고번호, 발주번호",
                                    inputType: "search",
                                    flex: 2,
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                },
                                {
                                    xtype: "button",
                                    itemId: "btnInputVcList",
                                    margin: "0 5 0 0",
                                    text: replaceLocale("매입마감대상 조회"),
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
                                    xtype: "checkcolumn",
                                    width: 40,
                                    dataIndex: "SELECT_FLAG",
                                    headerCheckbox: true,
                                    text: "선택",
                                    renderer: function (value, meta, record) {
                                        if (record.get("INPUT_VC_FLAG") == true || record.get("INPUT_VC_NO")) {
                                            meta.tdCls = "x-item-disabled";
                                        } else {
                                            meta.tdCls = "";
                                        }

                                        if (typeof Ext.ux.CheckColumn !== "undefined") {
                                            return new Ext.ux.CheckColumn().renderer(value);
                                        } else {
                                            return new Ext.grid.column.Check().renderer(value, meta);
                                        }
                                    },
                                },
                                {
                                    dataIndex: "CUSTOMER_NAME",
                                    text: replaceLocale("거래처"),
                                },
                                {
                                    dataIndex: "INPUT_GBN_NAME",
                                    text: replaceLocale("입고") + "<br>" + replaceLocale("구분"),
                                    width: 45,
                                },
                                {
                                    align: "center",
                                    dataIndex: "INPUT_NO",
                                    text: replaceLocale("입고번호"),
                                    width: 110,
                                },
                                {
                                    dataIndex: "MATERIAL_CODE",
                                    text: replaceLocale("품목코드"),
                                },
                                {
                                    dataIndex: "MATERIAL_NAME",
                                    text: replaceLocale("품목명"),
                                },
                                {
                                    dataIndex: "MATERIAL_SPEC",
                                    text: replaceLocale("규격"),
                                },
                                {
                                    dataIndex: "UNIT_NAME",
                                    text: replaceLocale("단위"),
                                    width: 45,
                                },
                                {
                                    dataIndex: "MANUFACTORY",
                                    text: replaceLocale("제조사"),
                                },
                                {
                                    dataIndex: "DRAWING_NO",
                                    text: replaceLocale("도면번호"),
                                },

                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SUM_QTY",
                                    text: replaceLocale("기결제수량"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SUM_PRICE",
                                    text: replaceLocale("기결제금액"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_UNIT_QTY",
                                    cls: "editColumnCls",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("결제중량"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_QTY",
                                    cls: "editColumnCls",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("결제수량"),
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "INPUT_UPRICE",
                                    width: 100,
                                    cls: "editColumnCls",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("입고단가"),
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "SETTLE_PRICE",
                                    width: 100,
                                    text: replaceLocale("결제금액"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "VAT_PRICE",
                                    width: 100,
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("부가세"),
                                    cls: "editColumnCls",
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "TOT_PRICE",
                                    width: 100,
                                    text: replaceLocale("합계금액"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000") : "";
                                    },
                                },
                                {
                                    dataIndex: "BIGO",
                                    text: replaceLocale("비고"),
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        editable: true,
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "INPUT_UNIT_QTY",
                                    width: 100,
                                    text: replaceLocale("입고중량"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    dataIndex: "INPUT_QTY",
                                    width: 100,
                                    text: replaceLocale("입고수량"),
                                    editor: null,
                                    summaryType: "sum",
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return value > 0 ? Ext.util.Format.number(value, "0,000.0") : "";
                                    },
                                },
                                {
                                    dataIndex: "USE_NAME",
                                    text: replaceLocale("사용용도"),
                                },
                                {
                                    dataIndex: "WAREHOUSE_NAME",
                                    text: replaceLocale("창고명"),
                                },
                                {
                                    dataIndex: "ORDER_NO",
                                    text: replaceLocale("발주번호"),
                                },
                                // {
                                //     dataIndex: "CUSTOMER_CODE",
                                //     width: 50,
                                // },

                                {
                                    xtype: "checkcolumn",
                                    width: 40,
                                    dataIndex: "DELETE_FLAG",
                                    headerCheckbox: true,
                                    text: "삭제",
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
