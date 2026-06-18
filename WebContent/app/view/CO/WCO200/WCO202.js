Ext.define("iPlusERP.view.CO.WCO200.WCO202", {
    extend: "Ext.Panel",
    xtype: "WCO202",
    title: "거래처 등록",

    controller: "WCO202",

    viewModel: {
        type: "WCO202",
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
                    items: [
                        {
                            xtype: "textfield",
                            itemId: "txtSearchItemName",
                            fieldLabel: replaceLocale("통합검색"),
                            emptyText: replaceLocale("거래처코드, 거래처명"),
                            enableKeyEvents: true,
                            listeners: {
                                keyup: "onKeyUp",
                            },
                        },
                    ],
                },
                {
                    xtype: "fieldcontainer",
                    items: [
                        {
                            xtype: "combobox",
                            itemId: "cboSearchDeleteFlag",
                            fieldLabel: replaceLocale("사용여부"),
                            queryMode: "local",
                            displayField: "CODE_NAME",
                            valueField: "CODE_ID",
                            bind: {
                                store: "{cboStore_useFlag}",
                            },
                            value: "0",
                            editable: false,
                        },
                    ],
                },
            ],
        },
    ],

    items: [
        {
            flex: 1,
            layout: {
                type: "border",
                align: "stretch",
            },
            items: [
                {
                    xtype: "gridpanel",
                    itemId: "gridCustInfor",
                    width: 360,
                    region: "west",
                    split: true,
                    bind: {
                        store: "{gridStoreCustInfor}",
                    },
                    stateId: "WCO202_gridCustInfor",
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                        getRowClass: function (record) {
                            return record.get("DELETE_FLAG") == "0" ? "" : "boldText3";
                        },
                    },
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CUSTOMER_CODE",
                            text: replaceLocale("거래처코드"),
                            align: "center",
                            renderer: function (value, meta, record) {
                                meta.tdCls = "fontImpotantCls";
                                return value;
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CUSTOMER_NAME",
                            text: replaceLocale("거래처명"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "BUSINESS_NO",
                            text: replaceLocale("사업자번호"),
                            renderer: function (value) {
                                if (value.trim() != "") {
                                    return (
                                        value.substring(0, 3) + "-" + value.substring(3, 5) + "-" + value.substring(5)
                                    );
                                }
                            },
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CUST_NAME_ABBR",
                            text: replaceLocale("거래처약어"),
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "CUST_NAME_ENG",
                            text: replaceLocale("거래처영문명"),
                        },
                    ],
                },
                {
                    flex: 1,
                    layout: {
                        type: "vbox",
                        align: "stretch",
                    },
                    region: "center",
                    scrollable: true,
                    items: [
                        {
                            xtype: "form",
                            itemId: "formMain",
                            title: replaceLocale("세부정보"),
                            minWidth: 1200,
                            bodyPadding: 5,
                            items: [
                                {
                                    xtype: "fieldcontainer",
                                    flex: 1,
                                    layout: {
                                        type: "vbox",
                                        align: "stretch",
                                    },
                                    items: [
                                        {
                                            xtype: "fieldcontainer",
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "CUSTOMER_CODE",
                                                            itemId: "txtCustCD",
                                                            fieldLabel: replaceLocale("거래처코드"),
                                                            readOnlyCls: "fieldReadOnlyCls",
                                                            readOnly: true,
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 3,
                                                    autoEl: {
                                                        "data-qtip":
                                                            "고객창고생성시 거래처코드로 창고코드가 생성됩니다.",
                                                    },
                                                    layout: {
                                                        type: "hbox",
                                                        align: "stretch",
                                                    },
                                                    defaults: {
                                                        margin: "0 10 0 0",
                                                    },
                                                    items: [
                                                        {
                                                            xtype: "button",
                                                            itemId: "btnCreateCustWarehouse",
                                                            ui: "btnCls_other2",
                                                            text: replaceLocale("고객창고생성"),
                                                            width: 120,
                                                            disabled: true,
                                                        },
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
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                                            fieldLabel: replaceLocale("거래처명(한글)"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            allowBlank: false,
                                                            flex: 1,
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
                                                            name: "PRESIDENT_NAME",
                                                            fieldLabel: replaceLocale("대표자명(한글)"),
                                                            // afterLabelTextTpl: [
                                                            //   '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            // ],
                                                            // allowBlank: false,
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                                            name: "CUST_NAME_ABBR",
                                                            fieldLabel: replaceLocale("거래처명(약어)"),
                                                            flex: 1,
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
                                                            name: "PRESIDENT_NAME_ENG",
                                                            fieldLabel: replaceLocale("대표자명(영문)"),
                                                            flex: 1,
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
                                            flex: 2,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                                            name: "CUST_NAME_ENG",
                                                            fieldLabel: replaceLocale("거래처명(영문)"),
                                                            flex: 1,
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
                                                            xtype: "datefield",
                                                            name: "ESTABLISHMENT_DATE",
                                                            fieldLabel: replaceLocale("설립일"),
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "BUSINESS_NO",
                                                            fieldLabel: replaceLocale("사업자번호"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            allowBlank: false,
                                                            maskRe: /[0-9-]/,
                                                            enableKeyEvents: true,
                                                            listeners: {
                                                                keyup: "onBusinessNoKeyUp",
                                                            },
                                                            flex: 1,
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
                                                            name: "JURID_NO",
                                                            fieldLabel: replaceLocale("법인번호"),
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "COUNTRY_CODE",
                                                            fieldLabel: replaceLocale("국가명"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_COUNTRY_CODE}",
                                                            },
                                                            flex: 1,
                                                            value: "245",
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            itemId: "cboBUSINESS_KIND1",
                                                            name: "BUSINESS_KIND1",
                                                            fieldLabel: replaceLocale("거래처대분류"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            queryMode: "local",
                                                            displayField: "KIND_NAME1",
                                                            valueField: "KIND_CODE1",
                                                            bind: {
                                                                store: "{cboStore_BUSINESS_KIND1}",
                                                            },
                                                            allowBlank: false,
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "BUSINESS_KIND2",
                                                            itemId: "cboBUSINESS_KIND2",
                                                            fieldLabel: replaceLocale("거래처소분류"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            queryMode: "local",
                                                            displayField: "KIND_NAME2",
                                                            valueField: "KIND_CODE2",
                                                            bind: {
                                                                store: "{cboStore_BUSINESS_KIND2}",
                                                            },
                                                            allowBlank: false,
                                                            flex: 1,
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
                                                            name: "BUSINESS_STATUS_1",
                                                            fieldLabel: replaceLocale("업태"),
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            name: "APP_METHOD1",
                                                            fieldLabel: replaceLocale("결제방법1"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            queryMode: "local",
                                                            displayField: "KIND_NAME1",
                                                            valueField: "KIND_CODE1",
                                                            bind: {
                                                                store: "{cboStore_APPMETHOD1}",
                                                            },
                                                            allowBlank: false,
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "APP_METHOD2",
                                                            itemId: "cboAPP_METHOD2",
                                                            fieldLabel: replaceLocale("결제방법2"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            queryMode: "local",
                                                            displayField: "KIND_NAME2",
                                                            valueField: "KIND_CODE2",
                                                            bind: {
                                                                store: "{cboStore_APPMETHOD2}",
                                                            },
                                                            allowBlank: false,
                                                            flex: 1,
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
                                                            name: "BUSINESS_ITEM_1",
                                                            fieldLabel: replaceLocale("종목"),
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            name: "PAYMENT_TERMS",
                                                            fieldLabel: replaceLocale("결제조건"),
                                                            afterLabelTextTpl: [
                                                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                            ],
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_PAYMENT_TERMS}",
                                                            },
                                                            allowBlank: false,
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 3,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "POST_CODE",
                                                            fieldLabel: replaceLocale("주소(한글)"),
                                                            emptyText: replaceLocale("우편번호"),
                                                            maxLength: 10,
                                                            flex: 1,
                                                            triggers: {
                                                                search: {
                                                                    cls: "x-form-search-trigger",
                                                                    handler: function (field) {
                                                                        const form = field.up("form").getForm();
                                                                        new daum.Postcode({
                                                                            oncomplete: function (data) {
                                                                                // 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.

                                                                                // 도로명 주소의 노출 규칙에 따라 주소를 조합한다.
                                                                                // 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
                                                                                var fullRoadAddr = data.roadAddress; // 도로명 주소 변수
                                                                                var extraRoadAddr = ""; // 도로명 조합형 주소 변수

                                                                                // 법정동명이 있을 경우 추가한다. (법정리는 제외)
                                                                                // 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
                                                                                if (
                                                                                    data.bname !== "" &&
                                                                                    /[동|로|가]$/g.test(data.bname)
                                                                                ) {
                                                                                    extraRoadAddr += data.bname;
                                                                                }
                                                                                // 건물명이 있고, 공동주택일 경우 추가한다.
                                                                                if (
                                                                                    data.buildingName !== "" &&
                                                                                    data.apartment === "Y"
                                                                                ) {
                                                                                    extraRoadAddr +=
                                                                                        extraRoadAddr !== ""
                                                                                            ? ", " + data.buildingName
                                                                                            : data.buildingName;
                                                                                }
                                                                                // 도로명, 지번 조합형 주소가 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
                                                                                if (extraRoadAddr !== "") {
                                                                                    extraRoadAddr =
                                                                                        " (" + extraRoadAddr + ")";
                                                                                }
                                                                                // 도로명, 지번 주소의 유무에 따라 해당 조합형 주소를 추가한다.
                                                                                if (fullRoadAddr !== "") {
                                                                                    fullRoadAddr += extraRoadAddr;
                                                                                }

                                                                                form.findField("POST_CODE").setValue(
                                                                                    data.zonecode,
                                                                                );
                                                                                form.findField("ADDRESS").setValue(
                                                                                    fullRoadAddr,
                                                                                );
                                                                            },
                                                                        }).open();
                                                                    },
                                                                },
                                                            },
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                                            name: "ADDRESS",
                                                            emptyText: replaceLocale("주소(한글)"),
                                                            maxLength: 200,
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
                                            items: [
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 3,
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
                                                            name: "ADDRESS_ENG",
                                                            fieldLabel: replaceLocale("주소(영문)"),
                                                            emptyText: replaceLocale("주소(영문)"),
                                                            maxLength: 200,
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "TELEPHONE_NO",
                                                            fieldLabel: replaceLocale("대표전화(국내)"),
                                                            flex: 1,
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
                                                            name: "FACSIMILE_NO",
                                                            fieldLabel: replaceLocale("팩스번호(국내)"),
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "TELEPHONE_NO_ENG",
                                                            fieldLabel: replaceLocale("대표전화(국외)"),
                                                            flex: 1,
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
                                                            name: "FACSIMILE_NO_ENG",
                                                            fieldLabel: replaceLocale("팩스번호(국외)"),
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            name: "EMAIL_ADDRESS",
                                                            fieldLabel: replaceLocale("E-MAIL"),
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                                            name: "HOMEPAGE",
                                                            fieldLabel: replaceLocale("홈페이지"),
                                                            flex: 1,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            itemId: "cboFolder",
                                                            name: "FOLDER_TYPE_CODE",
                                                            fieldLabel: replaceLocale("첨부문서관리유형"),
                                                            queryMode: "local",
                                                            displayField: "FOLDER_TYPE_NAME",
                                                            valueField: "FOLDER_TYPE_CODE",
                                                            bind: {
                                                                store: "{cboStore_FOLDER_TYPE}",
                                                            },
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "EVALUE_FLAG",
                                                            fieldLabel: replaceLocale("매입처평가적용"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_evalue}",
                                                            },
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            name: "BIOCONTRACT",
                                                            itemId: "cboBioContract",
                                                            fieldLabel: replaceLocale("친환경계약체결"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_BioContract}",
                                                            },
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "LEVEL_NAME",
                                                            fieldLabel: replaceLocale("매입처평가그룹"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_Level}",
                                                            },
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                            flex: 1,
                                            layout: {
                                                type: "hbox",
                                                align: "stretch",
                                            },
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
                                                            xtype: "combo",
                                                            name: "QMS_FLAG",
                                                            itemId: "cboQMS_FLAG",
                                                            fieldLabel: replaceLocale("QMS인증적용"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_QmsFlag}",
                                                            },
                                                            flex: 1,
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
                                                            xtype: "combo",
                                                            name: "QMS_CODE",
                                                            fieldLabel: replaceLocale("QMS인증방법"),
                                                            queryMode: "local",
                                                            displayField: "CODE_NAME",
                                                            valueField: "CODE_ID",
                                                            bind: {
                                                                store: "{cboStore_Qms}",
                                                            },
                                                            flex: 1,
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    flex: 2,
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
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: "tabpanel",
                            flex: 1,
                            minWidth: 1200,
                            minHeight: 400,
                            items: [
                                {
                                    xtype: "gridpanel",
                                    title: replaceLocale("계좌관리"),
                                    flex: 1,
                                    itemId: "gridAccount",
                                    bind: {
                                        store: "{gridStoreAccount}",
                                    },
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
                                        "->",
                                        {
                                            xtype: "addButton",
                                            text: replaceLocale("계좌 추가"),
                                            ui: "btnCls_other2",
                                        },
                                        {
                                            xtype: "deleteButton",
                                            text: replaceLocale("삭제"),
                                            ui: "btnCls_other2",
                                        },
                                    ],
                                    columns: [
                                        {
                                            xtype: "rownumberer",
                                            text: "No",
                                        },
                                        {
                                            xtype: "checkcolumn",
                                            text: replaceLocale("삭제"),
                                            dataIndex: "DELETE",
                                            listeners: {
                                                beforecheckchange: function (column, rowIndex, checked, record) {
                                                    var grid = column.up("grid");
                                                    var store = grid.getStore();

                                                    if (!record.get("REG_FLAG")) {
                                                        store.remove(record);
                                                    }
                                                },
                                            },
                                        },
                                        {
                                            xtype: "checkcolumn",
                                            dataIndex: "BANK_DEFAULT",
                                            text: replaceLocale("기본"),
                                        },
                                        {
                                            text: '<font color="#FF006C">*</font>' + replaceLocale("은행"),
                                            cls: "editColumnCls",
                                            dataIndex: "BANK_CODE",
                                            editor: {
                                                xtype: "combo",
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                editable: false,
                                                allowBlank: false,
                                                bind: {
                                                    store: "{cbogridStore_BANK_CODE}",
                                                },
                                            },
                                            renderer: "onRendererCboBank",
                                        },
                                        {
                                            text: replaceLocale("계좌번호"),
                                            cls: "editColumnCls",
                                            width: 200,
                                            dataIndex: "ACCOUNT_NO",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            text: replaceLocale("예금주"),
                                            cls: "editColumnCls",
                                            dataIndex: "ACCOUNT_NAME",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            text: replaceLocale("지로번호"),
                                            cls: "editColumnCls",
                                            width: 150,
                                            dataIndex: "JIRO",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            text: replaceLocale("비고"),
                                            cls: "editColumnCls",
                                            width: 150,
                                            dataIndex: "BIZ_REMARK",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridpanel",
                                    itemId: "gridInterLock",
                                    title: "InterLock",
                                    flex: 1,
                                    bind: {
                                        store: "{storeInterLock}",
                                    },
                                    tbar: [
                                        {
                                            xtype: "fieldset",
                                            width: "100%",
                                            title: replaceLocale("Interlock 설정"),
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
                                                            fieldLabel: replaceLocale("등록업무"),
                                                            layout: "hbox",
                                                            defaults: {
                                                                hideLabel: true,
                                                                margin: "0 5 0 0",
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: "combo",
                                                                    name: "INTER_LOCK_GBN_CODE",
                                                                    itemId: "cbo_INTER_LOCK_GBN_CODE",
                                                                    queryMode: "local",
                                                                    displayField: "CODE_NAME",
                                                                    valueField: "CODE_ID",
                                                                    bind: {
                                                                        store: "{cboStore_INTER_LOCK_GBN_CODE}",
                                                                    },
                                                                    allowBlank: false,
                                                                },
                                                                {
                                                                    xtype: "segmentedbutton",
                                                                    name: "INTER_LOCK_FLAG",
                                                                    items: [
                                                                        {
                                                                            text: "설정",
                                                                            itemId: "segBtn01",
                                                                            ui: "default-small",
                                                                            pressed: true,
                                                                        },
                                                                        {
                                                                            text: "해제",
                                                                            itemId: "segBtn02",
                                                                            ui: "default-small",
                                                                            disabled: true,
                                                                        },
                                                                    ],
                                                                },
                                                            ],
                                                        },
                                                        {
                                                            xtype: "fieldcontainer",
                                                            fieldLabel: replaceLocale("등록사유"),
                                                            layout: "hbox",
                                                            flex: 1,
                                                            defaults: {
                                                                hideLabel: true,
                                                                margin: "0 5 0 0",
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: "textfield",
                                                                    name: "INTER_LOCK_CNT",
                                                                    itemId: "tf_INTER_LOCK_CNT",
                                                                    allowBlank: false,
                                                                    flex: 1,
                                                                },
                                                                {
                                                                    xtype: "button",
                                                                    itemId: "btnInterLock",
                                                                    ui: "default-small",
                                                                    text: "Interlock 실행",
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: "fieldcontainer",
                                                    items: [
                                                        {
                                                            xtype: "fieldcontainer",
                                                            fieldLabel: replaceLocale("적용일시"),
                                                            layout: "hbox",
                                                            defaults: {
                                                                flex: 1,
                                                                hideLabel: true,
                                                                margin: "0 5 0 0",
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: "datefield",
                                                                    name: "INTER_LOCK_APPLY_DATE",
                                                                    itemId: "df_INTER_LOCK_APPLY_DATE",
                                                                    allowBlank: false,
                                                                    value: new Date(),
                                                                },
                                                                {
                                                                    xtype: "combo",
                                                                    name: "INTER_LOCK_APPLY_TIME",
                                                                    itemId: "df_INTER_LOCK_APPLY_TIME",
                                                                    minValue: "0800",
                                                                    maxValue: "0730",
                                                                    increment: 30,
                                                                    value: Ext.util.Format.date(new Date(), "H30"),
                                                                    queryMode: "local",
                                                                    displayField: "CODE_NAME",
                                                                    valueField: "CODE_ID",
                                                                    bind: {
                                                                        store: "{cboStore_INTER_LOCK_APPLY_TIME}",
                                                                    },
                                                                    allowBlank: false,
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
                                        },
                                        {
                                            text: "등록업무",
                                            align: "center",
                                            dataIndex: "INTER_LOCK_GBN_CODE",
                                            renderer: "onRenderer_INTER_LOCK_GBN_CODE",
                                        },
                                        {
                                            text: "상태",
                                            align: "center",
                                            dataIndex: "INTER_LOCK_FLAG_NAME",
                                            renderer: function (value, meta, record) {
                                                if (record.get("INTER_LOCK_FLAG") == "1") {
                                                    meta.tdStyle = "background-color:#264E80;color:#fff;";
                                                } else {
                                                    meta.tdStyle = "background-color:#93AFD1;color:#fff;";
                                                }

                                                return value;
                                            },
                                        },
                                        {
                                            xtype: "datecolumn",
                                            text: "적용일시",
                                            width: 120,
                                            format: "Y/m/d H:i",
                                            dataIndex: "INTER_LOCK_APPLY_TIME",
                                        },
                                        {
                                            xtype: "gridcolumn",
                                            text: "등록사유",
                                            flex: 1,
                                            dataIndex: "INTER_LOCK_CNT",
                                        },
                                        {
                                            xtype: "gridcolumn",
                                            text: "등록자",
                                            align: "center",
                                            dataIndex: "REG_MAN_NAME",
                                        },
                                        {
                                            xtype: "datecolumn",
                                            text: "등록일시",
                                            align: "center",
                                            dataIndex: "REG_TIME",
                                        },
                                    ],
                                },
                                {
                                    xtype: "gridpanel",
                                    itemId: "grdCustCharge",
                                    title: replaceLocale("거래처담당자"),
                                    flex: 1,
                                    bind: {
                                        store: "{gridStoreCustCharge}",
                                    },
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
                                        "->",
                                        {
                                            xtype: "addButton",
                                            text: replaceLocale("담당자 추가"),
                                        },
                                        {
                                            xtype: "deleteButton",
                                            text: replaceLocale("삭제"),
                                        },
                                    ],
                                    columns: [
                                        {
                                            xtype: "rownumberer",
                                        },
                                        {
                                            xtype: "checkcolumn",
                                            text: replaceLocale("삭제"),
                                            dataIndex: "DELETE",
                                            listeners: {
                                                beforecheckchange: function (column, rowIndex, checked, record) {
                                                    var grid = column.up("grid");
                                                    var store = grid.getStore();

                                                    if (!record.get("REG_FLAG")) {
                                                        store.remove(record);
                                                    }
                                                },
                                            },
                                        },
                                        {
                                            xtype: "checkcolumn",
                                            dataIndex: "CUST_DEFAULT",
                                            text: "기본",
                                        },
                                        {
                                            xtype: "gridcolumn",
                                            dataIndex: "CHARGE_NAME",
                                            text: '<font color="#FF006C">*</font>' + replaceLocale("담당자명"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            text: '<font color="#FF006C">*</font>' + replaceLocale("성별"),
                                            cls: "editColumnCls",
                                            width: 60,
                                            align: "center",
                                            dataIndex: "SEX_FLAG",
                                            editor: {
                                                xtype: "combo",
                                                queryMode: "local",
                                                displayField: "CODE_NAME",
                                                valueField: "CODE_ID",
                                                allowBlank: false,
                                                bind: {
                                                    store: "{cboStore_SEX_FLAG}",
                                                },
                                            },
                                            renderer: function (value, meta) {
                                                if (value == 0) {
                                                    value = "남자";
                                                } else {
                                                    value = "여자";
                                                }
                                                return value;
                                            },
                                        },
                                        {
                                            dataIndex: "JIKHAM",
                                            text: replaceLocale("직함"),
                                            cls: "editColumnCls",
                                            width: 60,
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "CHARGE_GBN",
                                            text: "업무구분",
                                            editor: {
                                                xtype: "combo",
                                                queryMode: "local",
                                                displayField: "CODE_NAME_FULL",
                                                valueField: "CODE_ID2",
                                                align: "cneter",
                                                allowBlank: false,
                                                editable: false,
                                                bind: {
                                                    store: "{cbogridStore_CHARGE_GBN}",
                                                },
                                            },
                                            renderer: "onRenderercomboCHARGE_GBN",
                                        },
                                        {
                                            dataIndex: "DUTY",
                                            text: replaceLocale("담당구분"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "GRADE",
                                            text: replaceLocale("소속및직위"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "HP_TEL",
                                            text: replaceLocale("핸드폰"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                vtype: "hp",
                                                allowBlank: false,
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "EMAIL",
                                            text: "Email",
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "TEL1",
                                            text: replaceLocale("전화번호1"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "TEL2",
                                            text: replaceLocale("전화번호2"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            dataIndex: "FAX",
                                            text: "Fax",
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        {
                                            width: 200,
                                            dataIndex: "REMARK",
                                            text: replaceLocale("비고"),
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                selectOnFocus: true,
                                            },
                                        },
                                        //										{
                                        //											xtype: 'actioncolumn',
                                        //											text: '명함사진',
                                        //											width: 70,
                                        //											items: [
                                        //												{
                                        //													handler: 'onView_BusinessCardImage',
                                        //													getClass: function (v, meta, rec) {
                                        //														if (rec.get('REG_FLAG2')) {
                                        //															if (rec.get('IMAGE_CNT') > 0) {
                                        //																return 'x-fa fa-picture-o RowFontColor2';
                                        //															} else {
                                        //																return 'x-fa fa-picture-o';
                                        //															}
                                        //														} else {
                                        //															meta.tdStyle = 'visibility:hidden;';
                                        //														}
                                        //													}
                                        //												}
                                        //											]
                                        //										}
                                    ],
                                },
                                {
                                    xtype: "form",
                                    itemId: "formFile",
                                    title: replaceLocale("첨부파일"),
                                    items: [
                                        {
                                            xtype: "gridpanel",
                                            itemId: "gridDocu",
                                            flex: 1,
                                            bind: {
                                                store: "{gridStoreDocu}",
                                            },
                                            selModel: "cellmodel",
                                            columnLines: true,
                                            viewConfig: {
                                                enableTextSelection: true,
                                                emptyText:
                                                    "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                                                overItemCls: "row-over-color-none",
                                            },
                                            plugins: [
                                                {
                                                    ptype: "cellediting",
                                                    clicksToEdit: 1,
                                                    listeners: {
                                                        // beforeedit: 'onBeforeEdit_File'
                                                    },
                                                },
                                                {
                                                    ptype: "gridexporter",
                                                },
                                            ],
                                            tbar: [
                                                "->",
                                                // {
                                                // 	xtype: 'filefield',
                                                // 	name: 'uploadFile',
                                                // 	buttonText: replaceLocale('파일선택'),
                                                // 	width: 70,
                                                // 	buttonOnly: true,
                                                // 	hideLabel: true,
                                                // 	listeners: {
                                                // 		afterrender : 'uploadAfterrender',
                                                // 		change: 'uploadChange'
                                                // 	}
                                                // },
                                                {
                                                    xtype: "filefield",
                                                    name: "uploadFile",
                                                    hidden: true,
                                                    listeners: {
                                                        afterrender: function (field) {
                                                            field.fileInputEl.set({ multiple: "multiple" });
                                                        },
                                                        change: "uploadFile",
                                                    },
                                                },
                                                {
                                                    xtype: "uploadButton",
                                                    text: replaceLocale("파일선택"),
                                                },
                                                {
                                                    xtype: "deleteButton",
                                                    text: replaceLocale("삭제"),
                                                },
                                            ],
                                            columns: [
                                                {
                                                    xtype: "rownumberer",
                                                },
                                                {
                                                    xtype: "checkcolumn",
                                                    text: replaceLocale("삭제"),
                                                    dataIndex: "DELETE",
                                                    listeners: {
                                                        beforecheckchange: function (
                                                            column,
                                                            rowIndex,
                                                            checked,
                                                            record,
                                                        ) {
                                                            var grid = column.up("grid");
                                                            var store = grid.getStore();

                                                            if (!record.get("REG_FLAG")) {
                                                                store.remove(record);
                                                            }
                                                        },
                                                    },
                                                },
                                                {
                                                    text: replaceLocale("파일명"),
                                                    width: 300,
                                                    dataIndex: "DOCU_NAME",
                                                    renderer: function (value, meta, record) {
                                                        if (value != "") {
                                                            var FILE_EXT = record.get("FILE_EXT");
                                                            if (FILE_EXT == "pdf") {
                                                                value =
                                                                    '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (FILE_EXT == "xlsx" || FILE_EXT == "xls") {
                                                                value =
                                                                    '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (FILE_EXT == "zip") {
                                                                value =
                                                                    '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (FILE_EXT == "docx" || FILE_EXT == "doc") {
                                                                value =
                                                                    '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (FILE_EXT == "pptx" || FILE_EXT == "ppt") {
                                                                value =
                                                                    '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (FILE_EXT == "txt") {
                                                                value =
                                                                    '<i class="far fa-file-alt" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else if (
                                                                FILE_EXT == "jpg" ||
                                                                FILE_EXT == "jpeg" ||
                                                                FILE_EXT == "png" ||
                                                                FILE_EXT == "bmp" ||
                                                                FILE_EXT == "gif"
                                                            ) {
                                                                value =
                                                                    '<i class="far fa-file-image" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            } else {
                                                                value =
                                                                    '<i class="far fa-file" style="font-size:14px;"></i> ' +
                                                                    value;
                                                            }

                                                            if (Number(record.get("FILE_SIZE")) > 0) {
                                                                value =
                                                                    value +
                                                                    " (" +
                                                                    number_with_delimiter(
                                                                        number_to_human_size(
                                                                            Number(record.get("FILE_SIZE")),
                                                                        ),
                                                                    ) +
                                                                    ")";
                                                            }

                                                            return '<div class="docuLink_css">' + value + "</div>";
                                                        }
                                                    },
                                                },
                                                {
                                                    text: replaceLocale("등록자"),
                                                    align: "center",
                                                    dataIndex: "BASE_NAME",
                                                },
                                                {
                                                    xtype: "datecolumn",
                                                    text: replaceLocale("등록일"),
                                                    dataIndex: "OPTIME",
                                                },
                                                {
                                                    xtype: "actioncolumn",
                                                    text: "열람이력",
                                                    width: 70,
                                                    hidden: true,
                                                    items: [
                                                        {
                                                            iconCls: "x-fas fa-search",
                                                            handler: "onOpenDocu",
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
                },
            ],
        },
    ],
});
