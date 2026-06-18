/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>월별 매입집계
 * 파  일  명 : WMA365Controller.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.21
 * 수정이력
 *    1. 2023.11.21
 *       - 수정자   : 박우재
 *       - 수정내역 :
 * 설      명 : 월별 매입집계 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define("iPlusERP.controller.MA.WMA360.WMA365Controller", {
    extend: "Ext.app.ViewController",

    alias: "controller.WMA365",

    init: function () {
        this.control({
            "WMA365 tabpanel": {
                tabchange: this.onTabChange,
            },
            "WMA365 combo": {
                render: this.onRender,
                change: this.onChange,
            },
            "WMA365 textfield": {
                change: this.onChange,
            },
            "WMA365 button": {
                click: this.onClick_Btn,
            },
        });

        this.onInit();
    },

    onInit: function () {
        var me = this;

        //		me.getView().down('#cboUnit').setValue('2');
        me.onSetCombo_MaterialFlag(); //품목계정
        me.onSetCombo_WareHouse_In(); // 입고창고 콤보
        me.onSetCombo_Factory();
        me.onSetCombo_Unit(2);
        me.onSetCombo_Plant();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetCombo_Factory()
     * 내용설명 : 회사명
     *-------------------------------------------------------------------------*/
    onSetCombo_Factory: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_Factory");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "131",
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#cboFactory").setStore(store);
                    me.getView().down("#cboFactory").setValue(store.getAt(0));
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetCombo_Factory()
     * 내용설명 : 금액단위
     *-------------------------------------------------------------------------*/
    onSetCombo_Unit: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_Unit");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "518",
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#cboUnit").setStore(store);
                    me.getView().down("#cboUnit").setValue(store.getAt(0));
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetCombo_Plant()
     * 내용설명 : 사업장
     *-------------------------------------------------------------------------*/
    onSetCombo_Plant: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_Plant");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "132",
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#cbo_Plant").setStore(store);
                    me.getView().down("#cbo_Plant").setValue(null);
                }
            },
        });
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
                    //   me.getView().down('#cbo_MaterialFlag').setValue(records[5].get('CODE_ID'));
                }
            },
        });
    },

    onSetCombo_WareHouse_In: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_WareHouse_In");
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                PLANT_CODE: gPlantCode,
                TYPE_FLAG: "1,3",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    } else {
                    }
                }
            },
        });
    },
    // 로컬스토리지 저장 시작
    onRender: function (field) {
        var me = this;

        switch (field.itemId) {
            case "cbo_Plant": {
                me.onSet_LocalStorage(field);
                break;
            }
        }
    },
    onSet_LocalStorage: function (field) {
        var me = this;

        var LS_PROD_DEPT = window.localStorage.getItem("WMA235_VW");

        if (LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
            me.getView().down("#cbo_Plant").setValue(LS_PROD_DEPT);
        }
    },
    // 로컬스토리지 저장 끝

    onView: function () {
        var me = this;

        var tab = me.getView().down("#tabpanel_01").getActiveTab();
        switch (tab.itemId) {
            case "tab_01":
                me.onView_tab01();
                break;
            case "tab_02":
                me.onView_tab02();
                break;
            case "tab_03":
                me.onView_tab03();
                break;
        }
    },

    onView2: function (ptPlantCode, ptnYear) {
        var me = this;

        var year = ptnYear.slice(0,4);
        var yearDate = new Date(parseInt(year,10),0,1);

        var view = me.getView();

        view.down("#df_year").setValue(yearDate);
        view.down("#cbo_Plant").setValue(ptPlantCode);

        me.onView();

        var fs = me.getView().down('#fs_DetailSearch');
        if (fs) {
            fs.setHidden(true);
        }
    },

    onView_tab01: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = me.getViewModel().getStore("gridStore_01");

        var cboPlant = me.getView().down("#cbo_Plant").getValue().toString();
        var searchYear = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
        var cboUnit = me.getView().down("#cboUnit").getValue();
        var input_gbn = me.getView().down("#cbo_InputGbn").getValue();


        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                PLANT_CODE: cboPlant,
                MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                IN_WAREHOUSE: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
                INPUT_GBN: input_gbn,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab01_2: function (ptPlantCode, ptnYear) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = me.getViewModel().getStore("gridStore_01");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: ptnYear,
                UNIT: 0,
                OPMAN_CODE: gUserId,
                PLANT_CODE: ptPlantCode,
                MATERIAL_FLAG: '',
                IN_WAREHOUSE: '',
                INPUT_GBN: 2,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab02: function () {
        var me = this;

        var grid = me.getView().down("#grid_02");
        var store = me.getViewModel().getStore("gridStore_02");

        var cboPlant = me.getView().down("#cbo_Plant").getValue();
        var searchYear = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
        var cboUnit = me.getView().down("#cboUnit").getValue();
        var input_gbn = me.getView().down("#cbo_InputGbn").getValue();
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                PLANT_CODE: cboPlant,
                MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                IN_WAREHOUSE: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
                INPUT_GBN: input_gbn,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab02_2: function (ptPlantCode, ptnYear) {
        var me = this;

        var grid = me.getView().down("#grid_02");
        var store = me.getViewModel().getStore("gridStore_02");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: ptnYear,
                UNIT: 0,
                OPMAN_CODE: gUserId,
                PLANT_CODE: ptPlantCode,
                MATERIAL_FLAG: '',
                IN_WAREHOUSE: '',
                INPUT_GBN: 2,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab03: function () {
        var me = this;

        var grid = me.getView().down("#grid_03");
        var store = me.getViewModel().getStore("gridStore_03");

        var cboPlant = me.getView().down("#cbo_Plant").getValue().toString();
        var searchYear = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
        var cboUnit = me.getView().down("#cboUnit").getValue();
        var input_gbn = me.getView().down("#cbo_InputGbn").getValue();

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                PLANT_CODE: cboPlant,
                MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                IN_WAREHOUSE: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
                INPUT_GBN: input_gbn,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab03_2: function (ptPlantCode, ptnYear) {
        var me = this;

        var grid = me.getView().down("#grid_03");
        var store = me.getViewModel().getStore("gridStore_03");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                SEARCH_YEAR: ptnYear,
                UNIT: 0,
                OPMAN_CODE: gUserId,
                PLANT_CODE: ptPlantCode,
                MATERIAL_FLAG: '',
                IN_WAREHOUSE: '',
                INPUT_GBN: 2,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onClick_Btn: function (btn) {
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
        }
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cbo_MaterialFlag").getValue(),
            opt2 = me.getView().down("#cbo_WareHouse_In").getValue(),
            opt3 = me.getView().down("#cbo_Plant").getValue().toString();
        if (opt1 || opt2 || opt3) {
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
        me.getView().down("#cbo_Plant").setValue(null);
        me.getView().down("#cbo_MaterialFlag").setValue(null);
        me.getView().down("#cbo_WareHouse_In").setValue(null);
    },
    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            case "cboFactory": {
                window.localStorage.setItem("WQC532_VW", value);
                // me.onView();
                break;
            }
            case "cboUnit": {
                // me.onView();
                break;
            }
            case "cbo_Plant": {
                window.localStorage.setItem("WQC532_VW", value);
                // me.onView();
                break;
            }
            case "cboUnit": {
                // me.onView();
                break;
            }
        }
    },

    onClearTrigger: function (field) {
        var me = this;

        field.setValue("");
    },

    // 검색필드 생산일자 화살표 시작
    onArrowLeft: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE(btn, "l");
    },
    onArrowRight: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE(btn, "r");
    },
    onSet_WorkDT_DATE: function (btn, inr) {
        var me = this;

        switch (btn.itemId) {
            case "btn_ArrowLeft":
            case "btn_ArrowRight": {
                var WORKDT_DATE = me.getView().down("#df_year").getValue();

                if (inr == "l") {
                    WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() - 1);
                } else if (inr == "r") {
                    WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() + 1);
                }
                me.getView().down("#df_year").setValue(WORKDT_DATE);
                me.onView();
                break;
            }
        }
    },
    // 검색필드 생산일자 화살표 끝

    // 엑셀 다운로드
    onExcel: function () {
        var me = this;

        var cboPlant = me.getView().down("#cbo_Plant").getValue();
        var cboPlantName = me.getView().down("#cbo_Plant").rawValue;

        if (!cboPlant || cboPlant === "") {
            Ext.Msg.alert("알림", "사업장을 선택하세요.");
            return;
        }

        var excelArray = [];
        var grid_tab01 = me.getView().down("#grid_01");
        var store_tab01 = grid_tab01.getStore();
        grid_tab01.excelTitle = cboPlantName + " 거래처 월/분기별 수주 집계 현황";

        var grid_tab02 = me.getView().down("#grid_02");
        var store_tab02 = grid_tab02.getStore();
        grid_tab02.excelTitle = cboPlantName + " 품목 월/분기별 수주 집계 현황";

        var grid_tab03 = me.getView().down("#grid_03");
        var store_tab03 = grid_tab03.getStore();
        grid_tab03.excelTitle = cboPlantName + " 거래처/품목 월/분기별 수주 집계 현황";

        //		if (store_tab01.getCount() < 1 && store_tab02.getCount() < 1 && store_tab03.getCount() < 1) {
        //			Ext.Msg.alert('알림', '데이터가 없습니다.');
        //			return;
        //		}

        excelArray.push(grid_tab01);
        excelArray.push(grid_tab02);
        excelArray.push(grid_tab03);

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmSY112_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = "";
            win.getController().pParam1 = excelArray;
            win.getController().pParam2 = "";
            win.getController().onSetExcel();
        }
        win.show();
    },

    onTabChange: function (tab, aTab) {
        var me = this;

        // aTab.down('grid').getView().refresh();
    },
});
