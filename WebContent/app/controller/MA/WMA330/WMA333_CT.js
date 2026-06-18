/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>발주대비 입고현황
 * 파  일  명 : WMA333_CT
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.07.25
 * 수정이력 
 *    1. 2023.07.25
 *       - 수정자   :
 *       - 수정내역 : 

 * 설      명 : 발주대비 입고현황 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define("iPlusERP.controller.MA.WMA330.WMA333_CT", {
    extend: "Ext.app.ViewController",

    alias: "controller.WMA333_CT",

    init: function () {
        this.control({
            WMA333_VW: {},
            "WMA333_VW button": {
                click: this.onBtn_Click,
            },
        });

        this.onSetCombo_MaterialFlag(); //품목계정
        this.onSet_cboStore_WareHouse_Out(); // 창고 콤보
        this.onSet_cboStore_WareHouse_In(); // 창고 콤보
        //		onSetCommonCombo(this, 'storeCombo_Plant', '132'); 		// 사업장 콤보
        this.onInit();
    },

    onInit: function () {
        var me = this;

        me.getView().down("#cbo_Plant").setValue(gPlantCode);
        //		me.getView().down('#cbo_MaterialFlag').setValue('2');
        me.onSetCombo_MaterialFlag(); //품목계정
        me.onSet_cboStore_WareHouse_In(); // 입고창고 콤보
        me.onSet_cboStore_WareHouse_Out(); // 출고창고 콤보
        //		me.onSet_Plant();
    },

    onSetCombo_MaterialFlag: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_MaterialFlag");
        store.load({
            params: {
                TAC_CODE: "A0403",
                DR_CR_FLAG: "0",
            },
            callback: function (records, op, success) {
                if (success) {
                    //					me.getView().down('#cbo_MaterialFlag').setValue(records[5].get('CODE_ID'));
                }
            },
        });
    },
    onSet_cboStore_WareHouse_Out: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_WareHouse_01");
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
    onSet_cboStore_WareHouse_In: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_WareHouse_02");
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

    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_Apply": {
                me.onBtn_Menu_Click(btn); // 입고일 적용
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

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "입고일", menu);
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

            if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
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

        var search1 = me.getView().down("#searchCustName").getValue(),
            search2 = me.getView().down("#searchItem").getValue(),
            search3 = me.getView().down("#serchOutputNo").getValue(),
            search4 = me.getView().down("#searchInputNo").getValue();

        if (search1 || search2 || search3 || search4) {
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

        me.getView().down("#searchCustName").setValue("");
        me.getView().down("#searchItem").setValue("");
        me.getView().down("#serchOutputNo").setValue("");
        me.getView().down("#searchInputNo").setValue("");
    },

    onView_OptionField: function (btn) {
        var me = this;

        //		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
        var opt1 = me.getView().down("#cbo_WareHouse_Out").getValue(),
            opt2 = me.getView().down("#cbo_Plant").getValue();
        if (opt1 || opt2) {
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
        //		me.getView().down('#cbo_MaterialFlag').setValue(null);
        me.getView().down("#cbo_WareHouse_Out").setValue(null);
    },

    onView: function () {
        var me = this;

        var store = me.getViewModel().getStore("store_01");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                INPU_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
                INPUT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
                //INPUT_FR: (me.getView().down('#df_Search01_ToDate').getValue()) ? Ext.util.Format.date( me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd') : '',
                //INPUT_TO: (me.getView().down('#df_Search02_FromDate').getValue()) ? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd') : '',
                CUSTOMER_NAME: me.getView().down("#searchCustName").getValue(),
                SEARCH_ITEM_NAME: me.getView().down("#searchItem").getValue(),
                OutputNo: me.getView().down("#serchOutputNo").getValue(),
                InputNo: me.getView().down("#searchInputNo").getValue(),
                GUBUN1: me.getView().down("#cbo_Plant").getValue().toString().toString(),
                GUBUN2: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                GUBUN3: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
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

    // 엑셀 다운로드
    onExcel: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();
        var val = getServerDateSync();
        var sDuymd = Ext.util.Format.date(val, "Ymd");

        console.log(sDuymd);
        if (store.getCount() > 0) {
            grid.saveDocumentAs({
                type: "xlsx",
                title: "입고현황_" + sDuymd,
                fileName: sDuymd + "_발주대비_입고현황.xlsx",
                includeSummary: true,
            });
        } else {
            showToast("알림", "조회된 내용이 없습니다.");
            return;
        }
    },
});
