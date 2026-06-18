Ext.define("iPlusERP.controller.MA.WMA530.WMA537_CT", {
    extend: "Ext.app.ViewController",
    alias: "controller.WMA537_CT",

    rSelect: 0,
    rRecord: false,

    init: function () {
        this.control({
            WMA537_VW: {},
            "WMA537_VW button": {
                click: this.onBtn_Click,
            },
        });

        this.onSet_Plant();
        this.onSetCombo_Gubun();
    },

    onSet_Plant: function () {
        var me = this;

        me.getView().down("#cbo_Plant").setValue(gPlantCode);
    },

    onSetCombo_Gubun: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_Gubun");
        me.getView().down("#cbo_Gubun").setValue("0");
    },

    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_Apply": {
                me.onBtn_Menu_Click(btn); // 출하일 적용
                break;
            }
            case "btn_Apply2": {
                me.onBtn_Menu_Click(btn); // 납기일 적용
                break;
            }
            case "btn_Search": {
                me.onView_SearchField(btn); // 검색어로 조회
                break;
            }
            case "btn_SearchReset": {
                me.onReset_SearchField(btn); // 검색어 초기화
                break;
            }
            case "btn_OptionApply": {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case "btn_OptionReset": {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
        }
    },

    onView: function () {
        var me = this;

        var store = me.getViewModel().getStore("store_01");
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,

                SEARCHDATE01_FR: me.getView().down("#df_Search01_FromDate").getValue()
                    ? Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd")
                    : "",
                SEARCHDATE01_TO: me.getView().down("#df_Search01_ToDate").getValue()
                    ? Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd")
                    : "",
                SEARCHDATE02_FR: me.getView().down("#df_Search02_FromDate").getValue()
                    ? Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd")
                    : "",
                SEARCHDATE02_TO: me.getView().down("#df_Search02_ToDate").getValue()
                    ? Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd")
                    : "",

                SEARCH_ITEM: me.getView().down("#SearchItem").getValue(),
                OUTPUT_REQ_NO: me.getView().down("#serchOutputReqNo").getValue(),
                REQ_WAREHOUSE: me.getView().down("#warehouse_name").getValue(),
                REQ_DEPT: me.getView().down("#serchReqDept").getValue(),
                REQ_NAME: me.getView().down("#serchReqName").getValue(),
                GUBUN: me.getView().down("#cbo_Gubun").getValue(),
                PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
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

    onReg: function () {
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        //유효성 체크
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get("CHECK_FLAG") == "1") {
                chkCnt++;
            }
        }
        if (chkCnt == 0) {
            isThere = false;
            showToast("알림", "마감대상을 선택하여 주십시요.");
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get("CHECK_FLAG") == "1") {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("OPMAN_CODE", gUserId);
                record.set("IRU", "IU");
            }
        }

        store.sync({
            success: function () {
                showToast("알림", "저장이 완료 되었습니다");
                store.reload();
                return;
            },
            callback: function () {
                //				store.reload();
                return;
            },
        });
    },
    onDelete: function () {
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get("CANCEL_FLAG") == "1") {
                chkCnt++;
            }
        }
        if (chkCnt == 0) {
            isThere = false;
            showToast("알림", "취소대상을 선택하여 주십시요.");
            return;
        }
        Ext.MessageBox.show({
            title: "알림",
            msg: "선택건을 마감취소 하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
                yes: "예(Y)",
                no: "아니요(N)",
            },
            fn: function (btn) {
                if (btn == "yes") {
                    for (var i = 0; i < store.getCount(); i++) {
                        var record = store.getAt(i);

                        if (record.get("CANCEL_FLAG") == "1") {
                            record.set("FACTORY_CODE", gFactoryCode);
                            record.set("OPMAN_CODE", gUserId);
                            record.set("IRU", "D");
                        }
                    }

                    store.sync({
                        success: function () {
                            showToast("알림", "마감이 취소 되었습니다.");
                            store.reload();
                            return;
                        },
                        callback: function () {
                            return;
                        },
                    });
                }
            },
        });
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "출하일", menu);
        } else if (btn.itemId == "btn_SearchDate02") {
            me.onSet_BtnText(btn, "불출요청일", menu);
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_BtnText()
     * 내용설명 : 요청일 세팅
     *-------------------------------------------------------------------------*/
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            toDate = getServerDateSync(),
            gubun = menu.gubun;

        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == "btn_SearchDate02") {
                fromDate = null;
                toDate = null;
            }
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

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#SearchItem").getValue(),
            search2 = me.getView().down("#serchOutputReqNo").getValue(),
            search3 = me.getView().down("#warehouse_name").getValue(),
            search4 = me.getView().down("#serchReqDept").getValue(),
            search5 = me.getView().down("#serchReqName").getValue();

        if (search1 || search2 || search3 || search4 || search5) {
            btn.up("button").setText("검색어 설정됨");
        } else {
            btn.up("button").setText("검색어");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up("button").setText("검색어");

        me.getView().down("#SearchItem").setValue("");
        me.getView().down("#serchOutputReqNo").setValue("");
        me.getView().down("#warehouse_name").setValue("");
        me.getView().down("#serchReqDept").setValue("");
        me.getView().down("#serchReqName").setValue("");
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cbo_Plant").getValue();
        if (opt1) {
            btn.up("button").setText("선택사항 설정됨");
        } else {
            btn.up("button").setText("선택사항");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up("button").setText("선택사항");
        me.getView().down("#cbo_Plant").setValue(gPlantCode);
    },

    onMenu_Show: function (menu, item) {
        var me = this;

        var btn = menu.up("button");
        if (!btn || !btn.ytype) {
            return;
        }

        me.rClickField = false;
    },
    //
    onMenu_Click: function (menu, item) {
        var me = this;

        var btn = menu.up("button");
        if (!btn || !btn.ytype) {
            return;
        }

        if (item && item.xtype == "textfield") {
            me.rClickField = item;
        }
    },
    //
    //	onMenu_MouseOver: function (menu, item) {
    //		var me = this;
    //
    //		var btn = menu.up('button');
    //		if (!btn || !btn.ytype) {
    //			return;
    //		}
    //
    //		if (me.rClickField) {
    //			me.rClickField.focus();
    //			return;
    //		}
    //	},
    //
    //	onRenderer_OrderGbn: function(value) {
    //		var me = this;
    //
    //		var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    //		if (value) {
    //			var record = store.findRecord('CODE_ID2', value);
    //			if (record) {
    //				return record.get('CODE_NAME_FULL');
    //			}
    //		}
    //	},
    //
    //	onPrint: function () {
    //		var me = this;
    //
    //		if (!me.rRecord) {
    //			Ext.Msg.alert('알림', '거래명세서 출력 대상을 선택하세요.');
    //			return;
    //		}
    //
    //		var url = reportUrl + 'SA/WSA400/WSA402_01_REPORT.jsp?';
    //
    //		var w = window.open("", 'viewer');
    //
    //	    var form = document.getElementById('printForm_WSA414_01');
    //	    form.action = url;
    //	    form.target = "viewer";
    //	    form.method = "post";
    //	    form.FACTORY_CODE.value = gFactoryCode;
    //	    form.SHIPPING_NO.value = me.rRecord.get('SHIPPING_NO');
    //	    form.OPMAN_CODE.value = gUserId;
    //	    form.submit();
    //	}
});
