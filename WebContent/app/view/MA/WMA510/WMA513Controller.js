Ext.define("iPlusERP.controller.MA.WMA510.WMA513Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA513",
  rRecord: "",
  init: function () {
    this.control({
      "WMA513 #grid_01": {
        select: this.onSelect,
      },
      "WMA513 button": {
        click: this.onBtn_Click,
      },
    });

    this.onInit();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;
    me.rRecord = record;
  },

  onBtn_Click: function (btn) {
    var me = this;
    console.log(btn.itemId);
    switch (btn.itemId) {
      case "btn_Apply":
        me.onBtn_Menu_Click(btn);
        break;
      case "btn_Search":
        me.onView_SearchField(btn);

        break;
      case "btn_SearchReset":
        me.onReset_SearchField(btn);
        break;
      case "btn_OptionApply": {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case "btn_OptionReset": {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }

      case "btn_Move_WMA511": {
        me.onBtn_Move_WMA511(btn); //입고등록으로 이동
        break;
      }
      case "btn_Move_WMA512": {
        me.onBtn_Move_WMA512(btn); //입고등록으로 이동
        break;
      }
    }
  },

  onBtn_Move_WMA511: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "기타입고내역을 선택하세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA511");
    if (!childNode) {
      var xtype = onCreateTap("WMA511", "기타입고의뢰");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView_Detail(me.rRecord.get("OUTPUT_REQ_NO"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView_Detail(me.rRecord.get("OUTPUT_REQ_NO"));
    });
  },

  onBtn_Move_WMA512: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "기타입고내역을 선택하세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA512");
    if (!childNode) {
      var xtype = onCreateTap("WMA512", "기타입고등록");
      // tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      // tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      // tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      // tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
    });
  },
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#txtTOrderNo").getValue(),
      search2 = me.getView().down("#txtOutputReqNo").getValue(),
      search3 = me.getView().down("#txtOutputNo").getValue();

    if (search1 || search2 || search3) {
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

    var opt1 = me.getView().down("#cboPlant").getValue(),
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
        defaultText + " " + Ext.util.Format.date(fromDate, "Y/m/d") + "~" + Ext.util.Format.date(toDate, "Y/m/d");
    }

    btn.setText(settingText);

    me.onView();
  },
  onInit: function () {
    var me = this;
    // me.onView();
    me.onSet_WareHouseIn();
    me.onSet_WareHouseOut();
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
    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        OUTPUT_NO: me.getView().down("#txtOutputNo").getValue(),
        OUTPUT_REQ_NO: me.getView().down("#txtOutputReqNo").getValue(),
        T_ORDER_NO: me.getView().down("#txtTOrderNo").getValue(),
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
        TARGET_VC_FLAG: me.getView().down("#chk_TargetVcFlag").getValue(),
        IN_WAREHOUSE: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
        OUT_WAREHOUSE: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
        PLANT_CODE: me.getView().down("#cboPlant").getValue().toString(),
        USE_NAME: me.getView().down("#txtUseName").getValue(),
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
  /*
   * 저장
   */
  onReg: function () {
    var me = this;
    var isThare = false;
  },

  onDelete: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get("DELETE_FLAG")) {
        isThare = true;
        return;
      }
    });

    if (!isThare) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    store.each(function (record) {
      if (record.get("DELETE_FLAG")) {
        record.set("EMPLOYEE_NO", gUserId);
        record.set("IUD", "D");
        store.remove(record);
      }
    });

    store.sync({
      success: function () {
        showToast("알림", "삭제 하였습니다.");
      },
      callback: function () {
        me.onView();
      },
    });
  },
  onNew: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
  },

  onClearTrigger: function (dv) {
    var me = this;

    var grid = dv.up("grid_01");

    switch (dv.itemId) {
      case "TAC_NAME": {
        dv.setValue("");
        me.getView().down("#TAC_NAME").setValue("");
        dv.getTrigger("clear").hide();

        break;
      }
      case "TAC_NAME_EXP": {
        dv.setValue("");
        me.getView().down("#TAC_NAME_EXP").setValue("");
        dv.getTrigger("clear").hide();

        break;
      }
    }
  },
});
