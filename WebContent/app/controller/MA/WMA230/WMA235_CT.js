/***************************************************************************
 * 프로그램명 : 구매자재>발주관리>월별 발주집계
 * 파  일  명 : WMA235_CT.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2019.12.16
 * 수정이력
 *    1. 2019.12.16
 *       - 수정자   : 안재홍
 *       - 수정내역 :
 * 설      명 : 월별 발주집계 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define("iPlusERP.controller.MA.WMA230.WMA235_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA235_CT",

  init: function () {
    this.control({
      "WMA235_VW tabpanel": {
        tabchange: this.onTabChange,
      },
      "WMA235_VW combo": {
        render: this.onRender,
        change: this.onChange,
      },
      "WMA235_VW textfield": {
        change: this.onChange,
      },
      "WMA235_VW button": {
        click: this.onClick_Btn,
      },
    });

    this.onInit();
  },

  onInit: function () {
    var me = this;

    //		me.getView().down('#cboUnit').setValue('2');
    me.onSetCombo_MaterialFlag(); //품목계정
    me.onSetCombo_WareHouse_Out(); // 출고창고 콤보
    me.onSetCombo_Factory(); //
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
          // me.getView().down("#cbo_Plant").setValue(store.getAt(0));
          me.getView().down("#cbo_Plant").setValue(["001", "002", "003"]);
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
          // me.getView().down("#cbo_MaterialFlag").setValue(records[5].get("CODE_ID"));
          me.getView().down("#cbo_MaterialFlag").setValue("");
        }
      },
    });
  },

  onSetCombo_WareHouse_Out: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_WareHouse_Out");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: gPlantCode,
        TYPE_FLAG: "",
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

    var cboPlant = me.getView().down("#cbo_Plant").getValue().toString();

    console.log("Here!!!!");
    if (!cboPlant) {
      Ext.Msg.alert("알림", "사업장을 선택하세요.");
      return;
    }

    me.onView_tab01();
    me.onView_tab02();
    me.onView_tab03();
  },

  onView_tab01: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("gridStore_01");

    var cboPlant = me.getView().down("#cbo_Plant").getValue().toString();
    var searchYear = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
    var cboUnit = me.getView().down("#cboUnit").getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SEARCH_YEAR: searchYear,
        UNIT: cboUnit,
        OPMAN_CODE: gUserId,
        // PLANT_CODE: me.getView().down("#cbo_Plant").getValue(),
        PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
        MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
        OUT_WAREHOUSE: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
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

    var cboPlant = me.getView().down("#cbo_Plant").getValue().toString();
    var searchYear = Ext.util.Format.date(me.getView().down("#df_year").getValue(), "Y");
    var cboUnit = me.getView().down("#cboUnit").getValue();

    store.load({
      params: {
        FACTORY_CODE: cboPlant,
        SEARCH_YEAR: searchYear,
        UNIT: cboUnit,
        OPMAN_CODE: gUserId,
        PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
        MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
        OUT_WAREHOUSE: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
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

    store.load({
      params: {
        FACTORY_CODE: cboPlant,
        SEARCH_YEAR: searchYear,
        UNIT: cboUnit,
        OPMAN_CODE: gUserId,
        PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
        MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
        OUT_WAREHOUSE: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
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
      opt2 = me.getView().down("#cbo_WareHouse_Out").getValue(),
      opt3 = me.getView().down("#cbo_Plant").getValue().toString();
    if (opt1 || opt2 || opt3) {
      btn.up("button").setText("선택사항 설정됨");
    } else {
      btn.up("button").setText("선택사항");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
    console.log("->onView_OptionField");
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("선택사항");
    me.getView().down("#cbo_Plant").setValue(gPlantCode);
    me.getView().down("#cbo_MaterialFlag").setValue(null);
    me.getView().down("#cbo_WareHouse_Out").setValue(null);
  },

  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case "cboFactory": {
        window.localStorage.setItem("WQC532_VW", value);
        // me.onView();
        console.log("onChange -> cboFactory");
        break;
      }
      case "cboUnit": {
        // me.onView();
        console.log("onChange -> cboUnit");
        break;
      }
      case "cbo_Plant": {
        window.localStorage.setItem("WQC532_VW", value);
        // me.onView();
        console.log("onChange -> cbo_Plant");
        break;
      }
    }
  },
  //   onChange: function (field, value) {
  //     var me = this;

  //     switch (field.itemId) {
  //     }
  //   },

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
        console.log("->onSet_WorkDT_DATE");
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

    if (!cboPlant || cboPlant == "") {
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
