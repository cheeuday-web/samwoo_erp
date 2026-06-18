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
Ext.define("iPlusERP.view.MA.WMA510.WMA511", {
    extend: "Ext.panel.Panel",
    xtype: "WMA511",
    controller: "WMA511",
    viewModel: {
        type: "WMA511",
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
                                    text: "입고의뢰일",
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
                                                itemId: "txtOutputNo",
                                                emptyText: "기타입고번호",
                                                autoEl: {
                                                    "data-qtip": "기타입고번호검색",
                                                },
                                                inputType: "search",
                                                enableKeyEvents: true,
                                                hidden: true,
                                            },
                                            {
                                                xtype: "textfield",
                                                itemId: "txtOutputReqNo",
                                                emptyText: "기타입고의뢰번호",
                                                autoEl: {
                                                    "data-qtip": "기타입고의뢰번호검색",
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
                                            {
                                                xtype: "tagfield",
                                                itemId: "cboPlant",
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
                                                        iconCls: "x-fa fa-refresh",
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
                                    pading: "5 0 0 0",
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
            flex: 1,
            layout: {
                type: "border",
                align: "stretch",
            },
            items: [
                {
                    xtype: "gridpanel",
                    itemId: "grid_01",
                    width: 360,
                    region: "west",
                    split: true,
                    bind: {
                        store: "{store_01}",
                    },
                    selModel: "cellmodel",
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                        overItemCls: "row-over-color-none",
                    },
                    columns: [
                        {
                            xtype: "rownumberer",
                        },
                        {
                            xtype: "actioncolumn",
                            text: "상세",
                            width: 50,
                            hidden: true,
                            items: [
                                {
                                    iconCls: "x-fas fa-search",
                                    handler: "onSelectCode",
                                },
                            ],
                        },
                        {
                            dataIndex: "OUTPUT_REQ_NO",
                            text: replaceLocale("기타입고<br>의뢰번호"),
                            width: 110,
                            renderer: function (value, meta, record) {
                                meta.tdCls = "fontImpotantCls";
                                return value;
                            },
                        },
                        {
                            dataIndex: "ORDER_CHARGE_NAME",
                            text: replaceLocale("요청자"),
                            width: 60,
                        },
                        {
                            xtype: "gridcolumn",
                            dataIndex: "MATERIAL_DESC",
                            width: 400,
                            text: replaceLocale("요청품목 내역"),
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
                    bodyPadding: "5 5 0 5",
                    items: [
                        {
                            xtype: "form",
                            itemId: "form_Main",
                            minwidth: 1200,
                            trackResetOnLoad: true,
                            items: [
                                {
                                    xtype: "fieldset",
                                    // title: "",
                                    collapsible: true,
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
                                                    xtype: "combo",
                                                    itemId: "combo_Plant",
                                                    name: "PLANT_CODE",
                                                    fieldLabel: replaceLocale("사업장"),
                                                    editable: false,
                                                    queryMode: "local",
                                                    displayField: "CODE_NAME",
                                                    valueField: "CODE_ID",
                                                    bind: {
                                                        store: "{storeCombo_Plant_Reg}",
                                                    },
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                },
                                                {
                                                    xtype: "datefield",
                                                    name: "REG_DATE",
                                                    itemId: "dfRegDate",
                                                    fieldLabel: replaceLocale("작성일"),
                                                    listeners: {
                                                        afterrender: function (value) {
                                                            var now = new Date();
                                                            this.setValue(now);
                                                        },
                                                    },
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
                                                    xtype: "textfield",
                                                    itemId: "txtMainNo",
                                                    fieldLabel: replaceLocale("기타입고의뢰No"),
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                    name: "OUTPUT_REQ_NO",
                                                },
                                                {
                                                    xtype: "textfield",
                                                    itemId: "txtRegOrderDeptName",
                                                    fieldLabel: replaceLocale("요청부서"),
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                    name: "ORDER_DEPT_NAME",
                                                },
                                                {
                                                    xtype: "textfield",
                                                    itemId: "txtRegOrderDeptCode",
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                    name: "ORDER_DEPT",
                                                    hidden: true,
                                                },
                                                {
                                                    xtype: "textfield",
                                                    itemId: "txtRegOrderChargeName",
                                                    fieldLabel: replaceLocale("요청자"),
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                    name: "ORDER_CHARGE_NAME",
                                                },
                                                {
                                                    xtype: "textfield",
                                                    itemId: "txtRegOrderChargeNo",
                                                    readOnly: true,
                                                    allowBlank: true,
                                                    readOnlyCls: "fieldReadOnlyCls",
                                                    name: "ORDER_CHARGE",
                                                    hidden: true,
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: "displayfield",
                            value: '<span style="color:blue;"><i class="fa fa-info-circle" aria-hidden="true"></i> 입고중량, 입고수량을 필히 체크하고 입력하시기 바랍니다.<br> (수량단위가 EA인 경우는 입고중량을 입고수량과 동일하게 입력하시기 바랍니다)<br><i class="fa fa-info-circle" aria-hidden="true"></i> 입고창고는 상단의 사업장에 속한 창고가 대상이 됩니다.</span>',
                            margin: "0 5 5 5",
                        },
                        {
                            xtype: "gridpanel",
                            itemId: "grid_02",
                            flex: 1,
                            bind: {
                                store: "{store_02}",
                            },
                            selModel: "cellmodel",
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                                overItemCls: "row-over-color-none",
                                getRowClass: function (record, rowIndex, rowParams, store) {
                                    if (record.get("OUTPUT_QTY") > 0) {
                                        return "backgroudChange";
                                    }
                                },
                            },
                            plugins: [
                                {
                                    ptype: "cellediting",
                                    clicksToEdit: 1,
                                    listeners: {
                                        // edit: 'onEditOrderItem',
                                    },
                                },
                                {
                                    ptype: "gridexporter",
                                },
                            ],
                            tbar: [
                                {
                                    xtype: "textfield",
                                    itemId: "tf_WareCode",
                                    fieldLabel: "입고창고",
                                    inputType: "search",
                                    // editable: false,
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
                                    margin: "0 5 0 0",
                                },
                                {
                                    xtype: "button",
                                    itemId: "btn_WareHouseCode_Apply",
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
                                    xtype: "button",
                                    itemId: "btn_UseCode_Apply",
                                    text: replaceLocale("적용"),
                                    ui: "btnCls_other2",
                                },
                                "->",
                                {
                                    xtype: "button",
                                    itemId: "btn_AddMaterial",
                                    text: replaceLocale("품목추가"),
                                    margin: "0 5 0 0",
                                    ui: "btnCls_other2",
                                },
                                {
                                    xtype: "button",
                                    itemId: "btn_PrtBarcode",
                                    text: replaceLocale("바코드출력"),
                                    margin: "0 5 0 0",
                                    ui: "btnCls_other2",
                                },
                                {
                                    xtype: "component",
                                    hidden: true,
                                    html: '<form id="print_Barcode">' + '<input name="EMPLOYEE_NO">' + "</form>",
                                },
                            ],
                            // tools: [
                            //   {
                            //     xtype: "datefield",
                            //     itemId: "dtDeliveryDate",
                            //     fieldLabel: "납기일",
                            //     listeners: {
                            //       afterrender: function (value) {
                            //         var now = new Date();
                            //         this.setValue(now);
                            //       },
                            //     },
                            //   },
                            //   {
                            //     xtype: "button",
                            //     itemId: "btn_Delivery_Apply",
                            //     text: replaceLocale("적용"),
                            //     ui: "btnCls_other2",
                            //   },
                            //   {
                            //     xtype: "datefield",
                            //     itemId: "dtPayPlanDate",
                            //     fieldLabel: "결제예정일",
                            //     listeners: {
                            //       afterrender: function (value) {
                            //         var now = new Date();
                            //         this.setValue(now);
                            //       },
                            //     },
                            //   },
                            //   {
                            //     xtype: "button",
                            //     itemId: "btn_PayPlanDate_Apply",
                            //     text: replaceLocale("적용"),
                            //     ui: "btnCls_other2",
                            //   },
                            //   {
                            //     xtype: "button",
                            //     itemId: "btn_AddMaterial",
                            //     text: replaceLocale("품목추가"),
                            //     margin: "0 5 0 0",
                            //     ui: "btnCls_other2",
                            //   },
                            //   {
                            //     xtype: "button",
                            //     itemId: "btn_PrtBarcode",
                            //     text: replaceLocale("바코드출력"),
                            //     margin: "0 5 0 0",
                            //     ui: "btnCls_other2",
                            //   },
                            //   {
                            //     xtype: "component",
                            //     hidden: true,
                            //     html: '<form id="print_Barcode">' + '<input name="EMPLOYEE_NO">' + "</form>",
                            //   },
                            // ],
                            columns: [
                                {
                                    xtype: "rownumberer",
                                },
                                {
                                    xtype: "checkcolumn",
                                    width: 60,
                                    dataIndex: "PRINT_FLAG",
                                    text: "바코드<br>출력",
                                    renderer: function (value, meta, record) {
                                        console.log(record.get("LOT_INFO"));
                                        if (record.get("LOT_INFO") == "") {
                                            meta.tdCls = "x-item-disabled";
                                        } else {
                                            meta.tdCls = "x-item-enbled";
                                        }
                                        return new Ext.grid.column.Check().renderer(value);
                                    },
                                    // listeners: {
                                    //   beforecheckchange: function (column, rowIndex, checked, record) {
                                    //     if (record.get("OUTPUT_QTY") > 0) {
                                    //       return false; // 체크 동작을 막음
                                    //     }
                                    //   },
                                    // },
                                },
                                {
                                    text: replaceLocale("품목코드"),
                                    dataIndex: "MATERIAL_CODE",
                                    width: 80,
                                    align: "left",
                                },
                                {
                                    text: replaceLocale(
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>품목명'
                                    ),
                                    dataIndex: "MATERIAL_NAME",
                                    width: 200,
                                },
                                {
                                    text: replaceLocale("규격"),
                                    dataIndex: "MATERIAL_SPEC",
                                },
                                {
                                    text: replaceLocale("제조사"),
                                    dataIndex: "MANUFACTORY",
                                },
                                {
                                    text: replaceLocale("Part No"),
                                    dataIndex: "PART_NO",
                                    editor: null,
                                },
                                {
                                    text: replaceLocale("도면번호"),
                                    dataIndex: "DRAWING_NO",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        selectOnFocus: true,
                                        allowBlank: true,
                                    },
                                },
                                {
                                    text: replaceLocale("단위"),
                                    dataIndex: "UNIT_NAME",
                                    width: 70,
                                    align: "center",
                                },
                                {
                                    xtype: "numbercolumn",
                                    text: replaceLocale("현재고량"),
                                    dataIndex: "SAVE_TIME_STOCK_QTY",
                                    hidden: true,
                                },
                                {
                                    xtype: "numbercolumn",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("입고중량") +
                                        "(kg)",
                                    dataIndex: "ORDER_UNIT_QTY",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "numberfield",
                                        allowBlank: false, // 빈 값 허용 안 함
                                        minValue: 0, // 0 이상의 값만 입력 가능
                                        enforceMaxLength: true,
                                        nanText: "숫자만 입력 가능합니다.",
                                        listeners: {
                                            blur: function (field) {
                                                if (field.getValue() === null || field.getValue() === "") {
                                                    field.setValue(0); // 빈 값이면 0으로 자동 설정
                                                }
                                            },
                                        },
                                    },
                                    listeners: {
                                        beforeedit: function (editor, context) {
                                            if (context.value === null || context.value === "") {
                                                return false; // 빈 값 입력 방지
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("입고수량"),
                                    dataIndex: "ORDER_QTY",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "numberfield",
                                        allowBlank: false, // 빈 값 허용 안 함
                                        minValue: 0, // 0 이상의 값만 입력 가능
                                        enforceMaxLength: true,
                                        nanText: "숫자만 입력 가능합니다.",
                                        listeners: {
                                            blur: function (field) {
                                                if (field.getValue() === null || field.getValue() === "") {
                                                    field.setValue(0); // 빈 값이면 0으로 자동 설정
                                                }
                                            },
                                        },
                                    },
                                    listeners: {
                                        beforeedit: function (editor, context) {
                                            if (context.value === null || context.value === "") {
                                                return false; // 빈 값 입력 방지
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("포장수량"),
                                    dataIndex: "IN_BOX_QTY",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "numberfield",
                                        allowBlank: false, // 빈 값 허용 안 함
                                        minValue: 0, // 0 이상의 값만 입력 가능
                                        enforceMaxLength: true,
                                        nanText: "숫자만 입력 가능합니다.",
                                        listeners: {
                                            blur: function (field) {
                                                if (field.getValue() === null || field.getValue() === "") {
                                                    field.setValue(0); // 빈 값이면 0으로 자동 설정
                                                }
                                            },
                                        },
                                    },
                                    listeners: {
                                        beforeedit: function (editor, context) {
                                            if (context.value === null || context.value === "") {
                                                return false; // 빈 값 입력 방지
                                            }
                                        },
                                    },
                                },
                                {
                                    text: replaceLocale("거래처"),
                                    dataIndex: "CUSTOMER_NAME",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        itemId: "col_customerName",
                                        editable: false,
                                        enableKeyEvents: true,
                                        allowBlank: true,
                                        // inputType: 'search',
                                        triggers: {
                                            search: {
                                                cls: "x-form-search-trigger",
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
                                },
                                {
                                    text: replaceLocale("출고"),
                                    columns: [
                                        {
                                            // text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + "Lot No",
                                            text: "Lot No",
                                            dataIndex: "LOT_INFO",
                                            cls: "editColumnCls",
                                            editor: {
                                                xtype: "textfield",
                                                itemId: "col_LotInfo",
                                                editable: false,
                                                triggers: {
                                                    search: {
                                                        cls: "x-form-search-trigger",
                                                        handler: "onOpenWindow",
                                                    },
                                                    clear: {
                                                        cls: "x-form-clear-trigger",
                                                        hideOnReadOnly: false,
                                                        hidden: true,
                                                        handler: "onClearTrigger",
                                                    },
                                                },
                                            },
                                        },
                                        {
                                            text: replaceLocale("창고"),
                                            dataIndex: "OUT_WAREHOUSE_NAME",
                                            editor: null,
                                        },
                                        {
                                            width: 80,
                                            dataIndex: "OUT_WL_NAME",
                                            text: replaceLocale("위치"),
                                            editor: null,
                                        },
                                    ],
                                },

                                {
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("입고창고"),
                                    dataIndex: "IN_WAREHOUSE_NAME",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        itemId: "col_WareHouse_In",
                                        editable: true,
                                        enableKeyEvents: true,
                                        allowBlank: true,
                                        triggers: {
                                            search: {
                                                cls: "x-form-search-trigger",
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
                                },
                                {
                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale("사용용도"),
                                    dataIndex: "USE_NAME",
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
                                    text: replaceLocale("비고"),
                                    dataIndex: "REFE",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        selectOnFocus: true,
                                        allowBlank: false,
                                    },
                                },
                                {
                                    text: "연관번호",
                                    columns: [
                                        {
                                            // text:
                                            // '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                            // replaceLocale("수주/생산No"),
                                            text: replaceLocale("수주/생산No"),
                                            dataIndex: "T_ORDER_NO",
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
                                            text: replaceLocale("제품코드"),
                                            dataIndex: "T_ITEM_CODE",
                                        },
                                        {
                                            text: replaceLocale("제품명"),
                                            dataIndex: "T_ITEM_NAME",
                                        },
                                    ],
                                },

                                {
                                    text:
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                                        replaceLocale("제조") +
                                        "Lot",
                                    dataIndex: "SERIAL_NO",
                                    cls: "editColumnCls",
                                    editor: {
                                        xtype: "textfield",
                                        selectOnFocus: true,
                                        allowBlank: true,
                                    },
                                },
                                {
                                    xtype: "checkcolumn",
                                    text: replaceLocale("삭제"),
                                    dataIndex: "DELETE",
                                    renderer: function (value, meta, record, row, col) {
                                        // 출고의뢰량과 Packing 수량이 같을 경우 선택 불가
                                        if (record.get("OUTPUT_QTY") > 0) {
                                            meta["tdCls"] = "x-item-disabled";
                                        } else {
                                            meta["tdCls"] = "";
                                        }
                                        return new Ext.ux.CheckColumn().renderer(value);
                                    },
                                },
                                {
                                    xtype: "numbercolumn",
                                    text: replaceLocale("처리량"),
                                    dataIndex: "OUTPUT_QTY",
                                    editor: null,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
