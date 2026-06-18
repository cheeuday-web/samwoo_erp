Ext.define("iPlusERP.controller.MA.WMA100.WMA127_CT", {
    extend: "Ext.app.ViewController",

    alias: "controller.WMA127_CT",
    rSelect: 0,
    isThere: true,

    init: function () {
        this.control({
            WMA127_VW: {},
            "WMA127_VW grid": {},
            "WMA127_VW radiogroup": {
                change: this.onView,
            },
            "WMA127_VW fieldset textfield": {
                specialkey: this.onKeyPress,
            },
            "WMA127_VW button": {
                click: "onBtnClick",
            },
        });

        this.onInit();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onInit(obj)
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onInit: function () {
        var me = this;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onNew(obj)
     * 내용설명 : 신규
     *-------------------------------------------------------------------------*/
    onNew: function () {
        var me = this;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        console.log("**onView**");
        var SEARCH_ITEM_NAME = me.getView().down("#tf_Search").getValue();
        var IYEAR = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
        var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue().toString();
        var PLANT_CODE = me.getView().down("#cbo_Plant").getValue().toString();
        var VIEW_OPTION = "0";

        var store = this.getViewModel().getStore("store_01");
        store.load({
            params: {
                SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
                MATERIAL_FLAG: MATERIAL_FLAG,
                VIEW_OPTION: VIEW_OPTION,
                IYEAR: IYEAR,
                PLANT_CODE: PLANT_CODE,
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
    /*-------------------------------------------------------------------------
     * 이벤트명 : onReg()
     * 내용설명 : 저장
     *-------------------------------------------------------------------------*/
    onReg: function () {
        var me = this;

        var isThare = false;

        var grid = this.getView().down("#MaterialGrid");
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        if (modifiedRecords.length == 0) {
            showToast("알림", "수정내역이 없습니다.");
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.dirty) {
                record.set("EMPLOYEE_NO", gUserId);
                record.set("IUD", "IU");
            }
        }

        store.sync({
            success: function () {},
            callback: function () {
                showToast("알림", "저장되었습니다.");
                store.reload();
            },
        });
    },
    onKeyPress: function (textfield, event, options) {
        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtnClick()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_ArrowLeft": {
                me.onArrowLeft(btn);
                break;
            }
            case "btn_ArrowRight": {
                me.onArrowRight(btn);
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
            case "btn_Search": {
                me.onView();
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onArrowLeft()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onArrowLeft: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE("l");
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onArrowRight()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onArrowRight: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE("r");
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_WorkDT_DATE()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSet_WorkDT_DATE: function (inr) {
        var me = this;
        var grid = me.getView().down("#MaterialGrid");

        var WORKDT_DATE = me.getView().down("#df_year").getValue();
        if (inr == "l") {
            WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() - 1);
        } else if (inr == "r") {
            WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() + 1);
        }

        var text_year = Ext.util.Format.date(WORKDT_DATE, "Y");
        me.getView().down("#df_year").setValue(WORKDT_DATE);
        grid.columnManager.getHeaderByDataIndex("OUTPUT_QTY").ownerCt.setText(text_year + "년");

        me.onView();
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cbo_MaterialFlag").getValue();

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
        me.getView().down("#cbo_MaterialFlag").setValue(null);
    },
    /*****************************************************************************************/
});
