Ext.define("iPlusERP.controller.MA.WMA500.WMA501_WIN01_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA501_WIN01_CT",

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WMA501_WIN01: {},
      "WMA501_WIN01 grid": {
        select: this.onSelect,
      },
      "WMA501_WIN01 button": {
        click: this.onBtn_Click,
      },
      "WMA501_WIN01 textfield": {
        keypress: this.onKeyPress,
      },
      "WMA501_WIN01 menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
    });

    //		onSetCommonCombo(this, 'storeCombo_02', '509'); // 배송방법
    //		onSetCommonCombo(this, 'storeCombo_OrderGbn', '504'); // 회계구분
    //		onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장
    //		onSetCommonCombo(this, 'cboStore_GBN1', '520'); // 수주구분(대)
    //		onSetCommonCombo(this, 'cboStore_GBN2', '521'); // 수주구분(중)
    //		onSetCommonCombo(this, 'cboStore_GBN3', '522'); // 수주구분(소)

    this.onSet_Plant();
  },

  onSet_Plant: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue("");
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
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
      case "btn_Move_WSA404": {
        me.onBtn_Move_WSA404(btn); // 수주등록으로 이동
        break;
      }
    }
  },

  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down("#btn_Search").click();
    }
  },

  onView: function () {
    var me = this;
    console.log("asdfsafd");
    console.log(gFactoryCode);
    var store = me.getViewModel().getStore("gridStore_01");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: me.getView().down("#searchMaterialCode").getValue(),
        MATERIAL_NAME: me.getView().down("#searchMaterialName").getValue(),
        MATERIAL_SPEC: me.getView().down("#searchMaterialSpec").getValue(),
        REQ_DEPT_NAME: me.getView().down("#searchReqDeptName").getValue(),
        REQ_BASE_NAME: me.getView().down("#searchReqBaseName").getValue(),
        REG_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        REG_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        OUTPUT_REQ_NO: me.getView().down("#searchOutputReqNo").getValue(),
        WAREHOUSE_NMAE: me.getView().down("#searchReqWareHouseName").getValue(),
        PLANT_CODE: me.getView().down("#cboPlant").getValue() ? me.getView().down("#cboPlant").getValue() : "",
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

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "출고의뢰일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText(btn, "납기일", menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == "00") {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);
      // fromDate.setMonth(fromDate.getMonth() + 1);

      if (btn.itemId == "btn_SearchDate02") {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);
    } else {
      if (gubun == "01") {
        toDate.setDate(toDate.getDate() - 1);
      } else if (gubun == "02") {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun == "03") {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == "04") {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun == "05") {
        toDate = me
          .getView()
          .down("#" + btn.dfLink + "_ToDate")
          .getValue();
        fromDate = me
          .getView()
          .down("#" + btn.dfLink + "_FromDate")
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);

      toDate = me
        .getView()
        .down("#" + btn.dfLink + "_ToDate")
        .getValue();
      fromDate = me
        .getView()
        .down("#" + btn.dfLink + "_FromDate")
        .getValue();

      settingText =
        defaultText + " " + Ext.util.Format.date(toDate, "Y/m/d") + "~" + Ext.util.Format.date(fromDate, "Y/m/d");
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#searchMaterialCode").getValue(),
      search2 = me.getView().down("#searchMaterialName").getValue(),
      search3 = me.getView().down("#searchMaterialSpec").getValue(),
      search4 = me.getView().down("#searchOutputReqNo").getValue(),
      search5 = me.getView().down("#searchReqDeptName").getValue(),
      search6 = me.getView().down("#searchReqBaseName").getValue(),
      search7 = me.getView().down("#searchReqWareHouseName").getValue();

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

    me.getView().down("#searchMaterialCode").setValue("");
    me.getView().down("#searchMaterialName").setValue("");
    me.getView().down("#searchMaterialSpec").setValue("");
    me.getView().down("#searchOutputReqNo").setValue("");
    me.getView().down("#searchReqDeptName").setValue("");
    me.getView().down("#searchReqBaseName").setValue("");
    me.getView().down("#searchReqWareHouseName").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue();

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

    me.getView().down("#cboPlant").setValue(gPlantCode);
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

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

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_OrderGbn");
    if (value) {
      var record = store.findRecord("CODE_ID2", value);
      if (record) {
        return record.get("CODE_NAME_FULL");
      }
    }
  },
});
