Ext.define("iPlusERP.controller.MA.WMA510.WMA511Controller", {
    extend: "Ext.app.ViewController",
    alias: "controller.WMA511",
    rRecord: false,
    rSelect: 0,
    rIndex: 0,
    init: function () {
        this.control({
            "WMA511 #grid_01": {
                cellclick: "onCellClick",
            },
            "WMA511 #grid_02": {
                beforeedit: "onBeforeEdit",
                edit: "onEditCell",
            },

            "WMA511 button": {
                click: "onBtn_Click",
            },
        });

        this.onInit();
    },

    onEditCell: function (editor, e) {
        if (e.field === "LOT_INFO") {
            console.log("Lot Info edited:", e.value);
        }
    },

    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;
        console.log("**onBeforeEdit**");
        var grid = me.getView().down("#grid_02");
        var sm = grid.getSelectionModel().getSelection()[0];

        /************************************************
    반올림 함수 : Math.ceil(0.5)
    ************************************************/
        if (Math.ceil(sm.get("OUTPUT_QTY")) !== 0) {
            showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
            return false;
        }
    },

    onInit: function () {
        var me = this;
        me.onSet_WareHouseIn();
        me.onSet_WareHouseOut();

        var form = me.getView().down("#form_Main");
        form.getForm().findField("ORDER_DEPT_NAME").setValue(gDeptName);
        form.getForm().findField("ORDER_DEPT").setValue(gDeptCode);
        form.getForm().findField("ORDER_CHARGE_NAME").setValue(gBaseName);
        form.getForm().findField("ORDER_CHARGE").setValue(gUserId);
        form.getForm().findField("PLANT_CODE").setValue(gPlantCode);
        me.getView().down("#txtUseName").setCodeValue("001");
    },

    onSet_WareHouseIn: function () {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_WareHouse_In");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onSet_WareHouseOut: function () {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_WareHouse_Out");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },

    onKeyPress: function (textfield, event, options) {
        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    },

    onView: function () {
        var me = this;
        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();
        var grid_01 = me.getView().down("#grid_02");
        var store_01 = grid_01.getStore();
        store.load({
            params: {
                FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
                TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
                OUTPUT_NO: me.getView().down("#txtOutputNo").getValue(),
                OUTPUT_REQ_NO: me.getView().down("#txtOutputReqNo").getValue(),
                T_ORDER_NO: me.getView().down("#txtTOrderNo").getValue(),
                SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
                TARGET_VC_FLAG: "0", // 무조건 "0"
                IN_WAREHOUSE: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
                OUT_WAREHOUSE: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
                PLANT_CODE: me.getView().down("#cboPlant").getValue().toString(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        store_01.removeAll();
                        store_01.clearData();
                        return;
                    }
                    console.log(me.rRecord);
                    if (!me.rRecord) {
                        me.onView_Detail(records[0].get("OUTPUT_REQ_NO"));
                        me.getView().down("#txtMainNo").setValue(records[0].get("OUTPUT_REQ_NO"));
                        me.getView().down("#txtRegOrderDeptCode").setValue(records[0].get("ORDER_DEPT"));
                        me.getView().down("#txtRegOrderDeptName").setValue(records[0].get("ORDER_DEPT_NAME"));
                        me.getView().down("#txtRegOrderChargeNo").setValue(records[0].get("ORDER_CHARGE"));
                        me.getView().down("#txtRegOrderChargeName").setValue(records[0].get("ORDER_CHARGE_NAME"));
                        me.getView().down("#combo_Plant").setValue(records[0].get("PLANT_CODE"));
                        me.getView().down("#dfRegDate").setValue(records[0].get("REG_DATE"));

                        me.rRecord = records[0];
                    } else {
                        me.onView_Detail(me.rRecord.get("OUTPUT_REQ_NO"));
                        me.getView().down("#txtMainNo").setValue(me.rRecord.get("OUTPUT_REQ_NO"));
                        me.getView().down("#txtRegOrderDeptCode").setValue(me.rRecord.get("ORDER_DEPT"));
                        me.getView().down("#txtRegOrderDeptName").setValue(me.rRecord.get("ORDER_DEPT_NAME"));
                        me.getView().down("#txtRegOrderChargeNo").setValue(me.rRecord.get("ORDER_CHARGE"));
                        me.getView().down("#txtRegOrderChargeName").setValue(me.rRecord.get("ORDER_CHARGE_NAME"));
                        me.getView().down("#combo_Plant").setValue(me.rRecord.get("PLANT_CODE"));
                        me.getView().down("#dfRegDate").setValue(me.rRecord.get("REG_DATE"));
                    }
                }
            },
        });
    },

    onView_Detail: function (output_req_no) {
        var me = this;
        var grid = me.getView().down("#grid_02");
        var store = me.getViewModel().getStore("store_02");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                OUTPUT_REQ_NO: output_req_no,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    /*==============================================
     * 저장
     *==============================================*/
    onReg: function () {
        var me = this;

        if (!me.onRegCheck()) {
            return;
        }

        var isThare = false;

        var grid = this.getView().down("#grid_02");
        var store = grid.getStore();

        if (me.onItemWMA511_Main() == null) {
            showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale("알림"),
            msg: replaceLocale("저장 하시겠습니까?"),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: replaceLocale("예(Y)"),
                no: replaceLocale("아니요(N)"),
            },

            fn: function (btn) {
                if (btn == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_IUD",
                        params: {
                            MAIN: Ext.encode(me.onItemWMA511_Main()),
                            DETAIL: Ext.encode(me.onItemWMA511_Detail()),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                            if (obj && obj.success == "false") {
                                me.getView().getEl().unmask();
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    buttons: Ext.Msg.OK,
                                });
                                return;
                            }
                            showToast(TITLE_INFO, MESSAGE_REG);
                            me.getView().getEl().unmask();
                            me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    /*==============================================
   * *데이타 오브젝트 생성
   ==============================================*/
    onItemWMA511_Main: function () {
        var me = this;
        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();

        var DEPT_CODE = me.getView().down("#txtRegOrderDeptCode").getValue();
        var PLANT_CODE = gPlantCode;
        var REG_DATE = Ext.util.Format.date(me.getView().down("#dfRegDate").getValue(), "Ymd");

        const record = form.getValues();
        record.FACTORY_CODE = gFactoryCode;
        record.OUTPUT_REQ_NO = !me.getView().down("#txtMainNo").getValue() ? "" : me.rRecord.get("OUTPUT_REQ_NO");
        record.REG_DATE = REG_DATE;
        record.PLANT_CODE = gPlantCode;
        record.DEPT_CODE = gDeptCode;
        record.OPMAN_CODE = gUserId;
        record.IRU = "IU";

        return record;
    },
    /*
     * *데이타 오브젝트 생성
     */
    onItemWMA511_Detail: function () {
        var me = this;
        var grid = me.getView().down("#grid_02");
        const store = grid.getStore();
        let items = [];
        var modifiedRecords = store.getModifiedRecords(); //수정여부확인
        var removedRecords = store.getRemovedRecords(); //삭제여부확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            return items;
        }
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                record.set("IRU", "IU");
                record.set("OPMAN_CODE", gUserId);
                record.set("MAT_SEQ", i + 1);
                record.set("OUT_DATE", me.getView().down("#dfRegDate").getValue());
                items.push(record.data);
            }
        }
        return items;
    },

    onDelete: function () {
        var me = this;
        var isThare = false;
        let items = [];

        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        store.each(function (record) {
            if (record.get("DELETE")) {
                isThare = true;
                return;
            }
        });

        if (!isThare) {
            Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
            return;
        }

        store.each(function (record) {
            if (record.get("DELETE")) {
                record.set("FCTORY_CODE", gFactoryCode);
                record.set("OUTPUT_REQ_NO", me.getView().down("#txtMainNo").getValue());
                record.set("OPMAN_CODE", gUserId);
                record.set("IRU", "D");
                items.push(record.data);
                store.remove(record);
            }
        });

        Ext.MessageBox.show({
            title: replaceLocale("알림"),
            msg: replaceLocale("삭제 하시겠습니까?"),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: replaceLocale("예(Y)"),
                no: replaceLocale("아니요(N)"),
            },

            fn: function (btn) {
                console.log(btn.text);
                if (btn == "yes") {
                    console.log(items);
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_IUD",
                        params: {
                            DELETE: Ext.encode(items),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                            if (obj && obj.success == "false") {
                                me.getView().getEl().unmask();
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    buttons: Ext.Msg.OK,
                                });
                                return;
                            }
                            showToast(TITLE_INFO, MESSAGE_REG);
                            me.getView().down("#txtMainNo").setValue("");
                            me.getView().getEl().unmask();
                            me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    onNew: function () {
        var me = this;
        var grid = me.getView().down("#grid_01");

        var form = me.getView().down("#form_Main");
        form.getForm().reset();
        me.getView().down("#grid_02").getStore().removeAll(); // 세부내역 초기화
        me.getView().down("#grid_02").getStore().clearData(); // 세부내역 초기화
        form.getForm().findField("ORDER_DEPT_NAME").setValue(gDeptName);
        form.getForm().findField("ORDER_DEPT").setValue(gDeptCode);
        form.getForm().findField("ORDER_CHARGE_NAME").setValue(gBaseName);
        form.getForm().findField("ORDER_CHARGE").setValue(gUserId);
        form.getForm().findField("OUTPUT_REQ_NO").setValue("");
        form.getForm().findField("REG_DATE").setValue(new Date());
        form.getForm().findField("PLANT_CODE").setValue(gPlantCode);

        me.rRecord = false;
    },

    /* 버튼클릭 이벤트 */
    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_AddMaterial":
                me.onBtn_AddMaterial(btn); // 품목 추가
                break;
            case "btn_Apply":
                me.onBtn_Menu_Click(btn);
                break;
            case "btn_Search":
                me.onView_SearchField(btn);
                // me.onView();
                break;
            case "btn_SearchReset":
                me.onReset_SearchField(btn);
                break;
            case "btn_OptionApply":
                me.onView_OptionField(btn); // 선택사항 적용
                break;

            case "btn_OptionReset":
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;

            case "btn_PrtBarcode":
                me.onBtn_PrtBarcode(btn); // 품목 추가
                break;
            case "btn_WareHouseCode_Apply": {
                me.onSet_Apply_Bulk(btn);
                break;
            }
            case "btn_UseCode_Apply": {
                me.onSet_Apply_Bulk(btn);
                break;
            }
        }
    },
    onSet_Apply_Bulk: function (btn) {
        var me = this;
        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        if (store.getCount() === 0) {
            Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
            return;
        }
        switch (btn.itemId) {
            case "btn_WareHouseCode_Apply":
                for (i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);
                    rec.set("IN_WAREHOUSE_NAME", me.getView().down("#tf_WareCode").getValue());
                    rec.set("IN_WAREHOUSE_CODE", me.getView().down("#tf_WareCode").getCodeValue());
                }
                Ext.Msg.alert(replaceLocale("알림"), replaceLocale("입고창고 적용완료"));
                break;
            case "btn_UseCode_Apply":
                for (i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);
                    rec.set("USE_CODE", me.getView().down("#txtUseName").getCodeValue());
                    rec.set("USE_NAME", me.getView().down("#txtUseName").getValue());
                }
                Ext.Msg.alert(replaceLocale("알림"), replaceLocale("사용용도 적용완료"));

                break;
        }
    },
    onBtn_PrtBarcode: function () {
        var me = this;
        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        if (!me.onItemsBarcode().length) {
            showToast("알림", "출력할 내용이 없습니다.");
            return;
        }
        /*1. 테이블에 데이타를 쌓는다*/
        Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA511_BARCODE_IUD",
            params: {
                data: Ext.util.JSON.encode(me.onItemsBarcode()),
            },
            success: function (response) {
                /*2.바코드를 출력한다.*/
                var w = window.open("", "viewer");
                var url = Ext.manifest.reportUrl + "MA/WMA500/WMA511_REPORT.jsp?";
                var form = document.getElementById("print_Barcode");

                form.action = url;
                form.target = "viewer";
                form.method = "post";
                form.EMPLOYEE_NO.value = gUserId;
                form.submit();
            },
            failure: function () {
                Ext.Msg.alert(
                    replaceLocale("시스템"),
                    replaceLocale("바코드 출력 중에 문제가 발생했습니다.") +
                    "<br><br>" +
                    replaceLocale("계속 문제가 발생할 경우 관리자에게 문의하세요.")
                );
                return;
            },
        });
    },
    onItemsBarcode: function () {
        var me = this;

        let items = [];

        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.get("PRINT_FLAG")) {
                /*레코드에 없는 값을 세팅한다.*/
                record.set("EMPLOYEE_NO", gUserId);
                record.set("SEQ", i + 1);
                record.set("LOT_INFO", record.get("LOT_INFO"));
                record.set("LOT_SEQ", 0);
                record.set("LOT_QTY", record.get("ORDER_QTY"));
                record.set("IN_BOX_QTY", record.get("IN_BOX_QTY"));
                record.set("OUT_BOX_QTY", 0);
                record.set("MANUFACTORY_NAME", "");
                record.set("BIGO", record.get("REFE"));
                record.set("SERIAL_NO", record.get("SERIAL_NO"));
                record.set("OUT_DATE", me.getView().down("#dfRegDate").getValue());

                // console.log(record);
                items.push(record.data);
            }
        }
        return items;
    },
    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#txtOutputReqNo").getValue();

        if (search1) {
            btn.up("button").setText("검색어 설정됨");
        } else {
            btn.up("button").setText("검색어");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cboPlant").getValue().toString(),
            opt2 = me.getView().down("#cbo_WareHouse_Out").getValue(),
            opt3 = me.getView().down("#cbo_WareHouse_In").getValue();
        if (opt1 || opt2 || opt3) {
            btn.up("button").setText("등록여부 설정됨");
        } else {
            btn.up("button").setText("등록여부");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up("button").setText("등록여부");

        me.getView().down("#cbo_WareHouse_In").setValue("");
        me.getView().down("#cbo_WareHouse_Out").setValue("");
        me.getView().down("#cboPlant").setValue("");
    },
    onReset_SearchField: function (btn) {
        var me = this;

        btn.up("button").setText("검색어");

        me.getView().down("#txtOutputNo").setValue("");
        me.getView().down("#txtOutputReqNo").setValue("");
        me.getView().down("#txtTOrderNo").setValue("");
    },
    onBtn_Menu_Click: function (menu) {
        var me = this;
        var btn = menu.up("button");
        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "입고일", menu);
        }
    },
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = new Date(),
            fromDate = new Date(),
            toDate = new Date(),
            gubun = menu.gubun;

        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);
        } else {
            if (gubun == "01") {
                fromDate.setDate(fromDate.getDate() - 1);
            } else if (gubun == "02") {
                fromDate.setDate(fromDate.getDate() - 7);
            } else if (gubun == "03") {
                fromDate.setMonth(fromDate.getMonth() - 1);
            } else if (gubun == "04") {
                fromDate.setFullYear(fromDate.getFullYear() - 1);
            } else if (gubun == "05") {
                fromDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_FromDate")
                    .getValue();
                toDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_ToDate")
                    .getValue();
                menu.ownerCt.hide();
            }
            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);
            fromDate = me
                .getView()
                .down("#" + btn.dfLink + "_FromDate")
                .getValue();
            toDate = me
                .getView()
                .down("#" + btn.dfLink + "_ToDate")
                .getValue();
            settingText =
                defaultText +
                " " +
                Ext.util.Format.date(fromDate, "Y/m/d") +
                "~" +
                Ext.util.Format.date(toDate, "Y/m/d");
        }

        btn.setText(settingText);

        me.onView();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_AddMaterial()
     * 내용설명 : 품목추가 도움창
     *-------------------------------------------------------------------------*/
    onBtn_AddMaterial: function (btn) {
        var me = this;
        var win;

        if (me.getView().down("#txtMainNo").getValue()) {
            showToast("알림", "[신규] 버튼을 누른후 품목추가를 진행하시기 바랍니다.");
            return;
        }

        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.AddMaterial");
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().down("#grid_01");
            win.getController().pParam1 = "";
            win.getController().pParam2 = "";

            // 하단 바(footer toolbar) 가져오기
            var bbar = win.down("toolbar[dock='bottom']");
            if (bbar) {
                // "적용" 버튼의 인덱스 찾기
                var applyBtn = bbar.down("#btn_Apply");
                if (applyBtn) {
                    var index = bbar.items.indexOf(applyBtn);
                    bbar.insert(index + 1, {
                        xtype: "button",
                        text: "조회",
                        // iconCls: "x-fa fa-search",
                        // ui: "btnCls_other2",
                        handler: function () {
                            // 조회 로직 추가 가능
                            win.getController().onView();
                        },
                    });
                }
            }
        }
        win.show();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetMultiMaterial()
     * 내용설명 : 품목 세팅
     *-------------------------------------------------------------------------*/
    onSetMultiMaterial: function (grid, pStore) {
        var me = this;
        var store = me.getView().down("#grid_02").getStore();
        var MaterialNames = "";

        pStore.each(function (record, index) {
            //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
            var cnt = 0;

            for (var i = 0; i < store.getCount(); i++) {
                var Drecord = store.getAt(i);

                if (Drecord.get("MATERIAL_CODE") == record.get("MATERIAL_CODE")) {
                    if (MaterialNames == "") {
                        MaterialNames = record.get("MATERIAL_NAME");
                    } else {
                        MaterialNames = MaterialNames + "," + record.get("MATERIAL_NAME");
                    }

                    cnt = cnt + 1;
                }
            }

            //같은제품이 존재하지 않는 경우에만 레코드 add
            if (cnt == 0) {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("ORDER_UNIT_QTY", 0);
                record.set("ORDER_QTY", 0);
                record.set("OUTPUT_QTY", 0);
                record.set("USE_CODE", "");
                record.set("REFE", "");
                record.set("OUT_WAREHOUSE_CODE", "");
                record.set("IN_WAREHOUSE_CODE", "");
                record.set("T_ORDER_NO", "");
                record.set("T_ORDER_HISTNO", 1);
                record.set("T_ORDER_SEQNO", 1);
                record.set("T_ITEM_CODE", "");
                record.set("T_ITEM_NAME", "");
                record.set("DRAWING_NO", "");
                record.set("CUSTOMER_CODE", "");
                record.set("LOT_INFO", "");
                record.set("DELETE", false);
                record.set("OUTPUT_QTY", 0);
                record.set("SAVE_TIME_STOCK_QTY", 0);
                record.set("SERIAL_NO", "");
                record.set("OUT_WL_CODE", "");
                record.set("OUT_WL_NAME", "");
                record.set("IN_BOX_QTY", 0);
                record.commit();
                store.add(record);
            }
        });

        //복수 선택된 제품에 대한 알람
        if (MaterialNames != "") {
            //			showToast('알림','선택제품 중 기존에 추가한 ' +cnt+'개의 제품이 있습니다.기존제품은 추가되지 않습니다');
            showToast("알림", "선택제품 중 [" + MaterialNames + "]제품은 이미 추가되어있습니다.");
        }
    },
    onBeforeDrop: function (node, data, overModel, dropPosition) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        if (!sm) {
            return false;
        }

        if (Number(sm.get("VIEW_SEQ")) != Number(data.records[0].get("VIEW_SEQ"))) {
            return false;
        }
    },

    onDrop: function (node, data, overModel, dropPosition) {
        var me = this;

        var grid = data.view;
        var store = grid.getStore();

        store.each(function (record, index) {
            record.set("VIEW_SEQ", index + 1);
            record.set("OPMAN_CODE", gUserId);
            record.set("IUD", "IU");
        });
    },

    onOpenWindow: function (c) {
        var me = this;
        if (c.itemId == "col_WareHouse_In") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid");
                win.getController().pSingleFlag = "1";
                win.getController().pParam1 = "";
                win.getController().pParam2 = "WareHouse_In";
                win.getController().pParam3 = "ALL";
                win.getController().pParam4 = "1,2,3";
                win.getController().onStoreCombo_02();
            }
            win.show();
        } else if (c.itemId == "col_WareHouse_Out") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid");
                win.getController().pSingleFlag = "1";
                win.getController().pParam1 = "";
                win.getController().pParam2 = "WareHouse_Out";
                win.getController().pParam3 = "ALL";
                win.getController().pParam4 = "1,2,3";
                win.getController().onStoreCombo_02();
            }
            win.show();
        } else if (c.itemId == "col_useName") {
            var win;
            if (!win) {
                win = Ext.create({ xtype: "FrmSY108_Window" });
                win.fireEvent("setView", me, "426", c);
            }
            win.show();
        } else if (c.itemId == "col_customerName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "col_tOderNo") {
            var win = Ext.create("Ext.window.Window", {
                title: "수주/생산No 조회",
                width: "80%",
                height: "80%",
                closeToolText: "닫기",
                layout: "fit",
                modal: true,
                resizable: false,
                scrollable: true,
                monitorResize: true,
                controller: "WSA322", // 컨트롤러 추가

                items: [
                    {
                        xtype: "WSA322_VW",
                    },
                ],
                bbar: [
                    "->",
                    {
                        xtype: "button",
                        text: "조회",
                        iconCls: "x-fa fa-search",
                        ui: "btnCls_other2",
                        handler: function () {
                            if (win) {
                                // win.close();
                                // win.getController().onView();
                                var controller = win.getController();
                                console.log(controller);
                                if (controller && typeof controller.onView === "function") {
                                    controller.onView();
                                } else {
                                    console.error("onView 함수가 정의되지 않았거나, 컨트롤러가 존재하지 않습니다.");
                                }
                            } else {
                                console.error("win 객체가 존재하지 않습니다.");
                            }
                        },
                    },
                    {
                        xtype: "button",
                        text: "닫기",
                        ui: "btnCls_other2",
                        handler: function () {
                            win.close();
                        },
                    },
                ],
            });

            win.show();
            win.down("commonToolbar2").setHidden(true);
            win.down("#btn_Move_WSA311").setHidden(true);
            win.down("#btn_Move_WCS503").setHidden(true);
            win.down("#gridOrderList").columnManager.getHeaderByDataIndex("CNT").setHidden(true);
            win.down("#gridOrderList").columnManager.getHeaderByDataIndex("DIVIDED").setHidden(true);

            win.down("#gridOrderList").on("itemdblclick", function (view, record, item, index, e, eOpts) {
                var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
                console.log(record);
                sm.set("T_ORDER_NO", record.get("ORDER_NO"));
                sm.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
                sm.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
                sm.set("T_ITEM_CODE", record.get("ITEM_CODE"));
                sm.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
                win.close();
            });
        } else if (c.itemId == "col_LotInfo") {
            var grid = me.getView().down("#grid_02");
            var sm = grid.getSelectionModel().getSelection()[0];

            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.FrmSY114_Window");
                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pSingleFlag = "1";
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                //				win.down('#grid_01').columnManager.getHeaderByDataIndex('SELECT').setHidden(true);
                win.down("#tf_Search").setValue(sm.get("MATERIAL_CODE"));
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "tf_WareCode") {
            const win = Ext.create("iPlusERP.view.common.window.AddWareHouse");

            win.getController().pCtrl = me;
            win.getController().pLocation = c;
            win.getController().pTypeFlag = "1,3";
            win.show();
        } else if (c.itemId == "txtUseName") {
            var win;
            if (!win) {
                win = Ext.create({ xtype: "FrmSY108_Window" });
                win.fireEvent("setView", me, "426", c);
            }
            win.show();
        }
    },
    onSetSingleWareHouse: function (field, pRecord) {
        var me = this;

        var grid = me.getView().down("#grid_02"); // 수주품목 grid
        var record = grid.getSelectionModel().getSelection()[0];

        //일괄 적용  창고
        if (field.itemId == "tf_WareCode") {
            me.getView().down("#tf_WareCode").setValue(pRecord.get("WAREHOUSE_NAME"));
            me.getView().down("#tf_WareCode").setCodeValue(pRecord.get("WAREHOUSE_CODE"));
        }
        // 그리드
        else {
            record.set("WAREHOUSE_CODE", pRecord.get("WAREHOUSE_CODE"));
            record.set("WAREHOUSE_NAME", pRecord.get("WAREHOUSE_NAME"));
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetValue()
     * 내용설명 : 공통코드 받는 방식
     *-------------------------------------------------------------------------*/
    onSetValue: function (ct, rec, Code, Location) {
        var me = this;

        switch (Location.itemId) {
            case "col_useName":
                var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
                sm.set("USE_CODE", rec.get("CODE_ID"));
                sm.set("USE_NAME", rec.get("CODE_NAME"));
                break;
            case "txtUseName":
                me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME"));
                me.getView().down("#txtUseName").setCodeValue(rec.get("CODE_ID"));
                break;
        }
        ct.getView().close();
    },

    onSet_Lot_Single: function (pRocation, record) {
        var me = this;

        var grid = pRocation.up("grid");
        console.log(record);
        if (pRocation.itemId == "col_LotInfo") {
            var sm = grid.getSelectionModel().getSelection()[0];
            sm.set("LOT_INFO", record.get("LOT_NO"));
            sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
            sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
            sm.set("OUT_WL_CODE", record.get("WL_CODE"));
            sm.set("OUT_WL_NAME", record.get("WL_NAME"));
            //sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_WORK_Single()
     * 내용설명 : 창고 팝업 후 세팅
     *-------------------------------------------------------------------------*/
    onSet_WORK_Single: function (pRocation, record, Param) {
        var me = this;
        console.log(pRocation);
        console.log(record);
        console.log(Param);
        if (pRocation.xtype != "textfield") {
            if (Param == "Location") {
                var sm = pRocation.getSelectionModel().getSelection()[0];
                sm.set("WL_CODE", record.get("WL_CODE"));
                sm.set("WL_NAME", record.get("WL_NAME"));
            } else if (Param == "WareHouse_Out") {
                var sm = pRocation.getSelectionModel().getSelection()[0];
                sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
                sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
            } else if (Param == "WareHouse_In") {
                var sm = pRocation.getSelectionModel().getSelection()[0];
                sm.set("IN_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
                sm.set("IN_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
            }
        }
    },
    onClearTrigger: function (field, trigger, e) {
        var me = this;

        var grid = field.up("grid");
        var sm = grid.getSelectionModel().getSelection()[0];

        switch (field.dataIndex) {
            case "LOT_INFO": {
                field.setValue("");
                sm.set("LOT_INFO", "");
                sm.set("OUT_WAREHOUSE_NAME", "");
                sm.set("OUT_WAREHOUSE_CODE", "");
                sm.set("OUT_WL_CODE", "");
                sm.set("OUT_WL_NAME", "");
                break;
            }
            case "T_ORDER_NO": {
                field.setValue("");
                sm.set("T_ORDER_NO", "");
                break;
            }
        }
    },

    onSetUpTacName: function (grid, record, aaa) {
        var me = this;

        var sm = grid.getSelectionModel().getSelection()[0];

        if (aaa == "0") {
            sm.set("TAC_CODE", record.get("TAC_CODE").trim());
            sm.set("TAC_NAME", record.get("TAC_NAME").trim());
        } else if (aaa == "1") {
            sm.set("TAC_CODE_EXP", record.get("TAC_CODE").trim());
            sm.set("TAC_NAME_EXP", record.get("TAC_NAME").trim());
        }
    },
    /*
     * 상세조회버튼
     */
    onSelectCode: function (grid, event, record, item, index, e, eOpts) {
        var me = this;

        me.onView_Detail(record.get("OUTPUT_REQ_NO"));
    },

    onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;
        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
        var form = me.getView().down("#form_Main");

        me.rRecord = record;
        me.rIndex = rowIndex;
        if (dataIndex == "OUTPUT_REQ_NO") {
            form.getForm().loadRecord(record);
            me.onView_Detail(record.get("OUTPUT_REQ_NO"));
            return;
        }
    },
    /*============================================
     * 이벤트명 : onRegCheck()
     * 내용설명 : 저장전 유효성 체크
     *============================================*/
    onRegCheck: function () {
        var me = this;

        let isThere = true;

        if (gUserId != me.getView().down("#txtRegOrderChargeNo").getValue()) {
            showToast("알림", "본인의 작성한 내역이 아닙니다. 수정할 수 없습니다.");
            isThere = false;
            return;
        }

        const grid = me.getView().down("#grid_02");
        const store = grid.getStore();
        var REG_DATE = me.getView().down("#dfRegDate").getValue();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            //품목
            if (record.get("MATERIAL_CODE") == "") {
                showToast("알림", "품목은 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            //수량
            if (record.get("ORDER_QTY") == 0) {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "입고수량은 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            //사용용도
            if (record.get("USE_CODE") == "") {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "사용용도는 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            //입고창고
            if (record.get("IN_WAREHOUSE_CODE") == "") {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의" + "입고창고는 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            //제조Lot
            if (record.get("SERIAL_NO") == "") {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "제조Lot는 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            if (record.get("IN_BOX_QTY") == "" || record.get("IN_BOX_QTY") == 0) {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "포장수량은 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            if (record.get("ORDER_UNIT_QTY") == "" || record.get("ORDER_UNIT_QTY") == 0) {
                showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "입고중량은 필수입력 항목입니다.");
                isThere = false;
                return;
            }
            // if (record.get("T_ORDER_NO") == "") {
            //   showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + "수주/생산No는 필수입력 항목입니다.");
            //   isThere = false;
            //   return;
            // }
        }
        return isThere;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetSingleCustomer()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSetSingleCustomer: function (location, record) {
        var me = this;

        if (location.xtype == "textfield") {
            var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
            sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
            sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        } else {
            var sm = location.getSelectionModel().getSelection()[0];
            sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
            sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        }
    },
});
