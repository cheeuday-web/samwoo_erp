Ext.define("iPlusERP.controller.MA.WMA100.WMA104_WIN01_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA104_WIN01_CT",

  rSelect: 0,

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2

  isThere: true,

  init: function () {
    this.control({
      WMA104_WIN01: {
        //					show: this.onShow
      },
      "WMA104_WIN01 grid ": {},
      "WMA104_WIN01 button": {
        click: "onBtnClick",
      },
      "WMA104_WIN01  textfield": {
        keyup: this.onKeyUp,
      },
    });
    this.onInit();
  },

  onKeyUp: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },
  onInit: function () {
    var me = this;

    me.onSetCombo_01();
  },

  onShow: function () {
    var me = this;

    this.getView().down("#tf_Search").focus();
  },
  onSetCombo_01: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        CODE_ID1: "131",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#combo_01").setStore(store);
          me.getView().down("#combo_01").setValue(store.getAt(0));
          me.onView();
        }
      },
    });
  },
  onView: function () {
    var me = this;

    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var SEARCH_ITEM_NAME = me.getView().down("#tf_Search").getValue();
    var REQ_EMP_NAME = me.getView().down("#serchReqName").getValue();
    var REQ_DEPT_NAME = me.getView().down("#serchReqDept").getValue();
    var PURCHASE_REQ_NO = me.getView().down("#serchPurchaseReqNo").getValue();

    var grid = me.getView().down("#grid_ReqList");
    var store = me.getViewModel().getStore("gridStore_ReqList");

    store.load({
      params: {
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        PURCHASE_REQ_NO: PURCHASE_REQ_NO,
        REQ_EMP_NAME: REQ_EMP_NAME,
        REQ_DEPT_NAME: REQ_DEPT_NAME,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
        PLANT_CODE: gPlantCode,
        TYPE_FLAG: "3",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            console.log(records);
            return;
          }
        }
      },
    });
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != "DELETE") {
      return false;
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn);
        break;
      }

      case "btn_SearchReset": {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case "btn_Search": {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case "btn_Apply1": {
        me.onBtn_Apply(btn);
        break;
      }
      case "btn_View": {
        me.onBtn_View(btn);
        break;
      }
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchPurchaseReqNo").getValue(),
      search2 = me.getView().down("#serchReqDept").getValue(),
      search3 = me.getView().down("#serchReqName").getValue();
    if (search1 || search2 || search3) {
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

    me.getView().down("#serchReqName").setValue("");
    me.getView().down("#serchReqDept").setValue("");
    me.getView().down("#serchPurchaseReqNo").setValue("");
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate04") {
      // 접수일 검색
      me.onSet_BtnText(btn, "구매요청일", menu);
    }
  },
  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    console.log(gubun);
    if (gubun == "00") {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
        fromDate = null;
        toDate = null;
      }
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
        defaultText + " " + Ext.util.Format.date(fromDate, "Y/m/d") + "~" + Ext.util.Format.date(toDate, "Y/m/d");
    }

    btn.setText(settingText);

    if (btn.itemId == "btn_SearchDate04") {
      if (me.rRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },
  onBtn_Apply: function (btn) {
    var me = this;
    var i = 0;
    var grid = me.getView().down("#grid_ReqList");
    var store = grid.getStore();

    me.pCtrl.onSet_ReqItem(me.pLocation, store);
    me.getView().close();
  },
  onBtn_View: function (btn) {
    var me = this;
    // var i = 0;
    // var grid = me.getView().down("#grid_ReqList");
    // var store = grid.getStore();

    me.onView();
  },
  onChange: function (field, value) {
    var me = this;

    var grid = field.up("grid");
    var store = grid.getStore();

    if (value == "") {
      field.getTrigger("clear").hide();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    } else if (value && value !== lastFilterValue) {
      field.getTrigger("clear")[value.length > 0 ? "show" : "hide"]();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    }
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get("MATERIAL_CODE").toLowerCase().indexOf(value.toLowerCase()) > -1 ||
              item.get("MATERIAL_NAME").toLowerCase().indexOf(value.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down("#tf_Search").getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var store = field.up("grid").getStore();
    field.setValue();
    store.clearFilter();
    field.getTrigger("clear").hide();
  },
});
