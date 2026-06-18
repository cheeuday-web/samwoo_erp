Ext.define("iPlusERP.controller.MA.WMA530.WMA534_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA534_CT",

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WMA534: {},
      "WMA534 grid": {
        select: this.onSelect,
      },
      "WMA534 button": {
        click: this.onBtn_Click,
      },
    });

    this.onSet_cboStore_WareHouse_Out();
    this.onSet_cboStore_WareHouse_In();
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
      case "btn_Save": {
        me.onSave(btn);
        break;
      }
      case "btn_Cancel": {
        me.onCancel(btn);
        break;
      }
      case "btn_SaveRemark": {
        me.onSaveRemark(btn);
        break;
      }
    }
  },

  onSave(btn) {
    var me = this;
    var store = me.getViewModel().getStore("store_01");
    var selectedRecords = [];

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        if (record.get("OUTPUT_FLAG1")) {
          record.set("FACTORY_CODE", gFactoryCode);
          record.set("OPMAN_CODE", gUserId);
          record.set("IUD", "IU");
          selectedRecords.push(record);
        }
      }
    }
    if (selectedRecords.length === 0) {
      showToast("알림", "마감건을 선택해 주세요.");
      return;
    }
    store.sync({
      success: function () {
        showToast("알림", "마감저장 하였습니다.");
        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          "알림",
          "마감 저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
        );
        return;
      },
      callback: function () {
        grid.getSelectionModel().select(me.rSelect);
      },
    });
  },

  onCancel(btn) {
    var me = this;
    var store = me.getViewModel().getStore("store_01");
    var selectedRecords = [];

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        if (record.get("DELETE_FLAG")) {
          record.set("FACTORY_CODE", gFactoryCode);
          record.set("OPMAN_CODE", gUserId);
          record.set("IUD", "D");
          selectedRecords.push(record);
        }
      }
    }
    if (selectedRecords.length === 0) {
      showToast("알림", "마감 취소건을 선택 해 주세요.");
      return;
    }

    store.sync({
      success: function () {
        showToast("알림", "마감취소 하였습니다.");
        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          "알림",
          "마감 취소하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
        );
        return;
      },
    });
  },

  onSaveRemark(btn) {
    // var me = this;
    // var store = me.getViewModel().getStore("store_01");
    // var selectedRecords = [];

    // for (var i = 0; i < store.getCount(); i++) {
    //   var record = store.getAt(i);
    //   if (record.dirty) {
    //     record.set("FACTORY_CODE", gFactoryCode);
    //     record.set("OPMAN_CODE", gUserId);
    //     record.set("IUD", "IU");
    //     selectedRecords.push(record);
    //   }
    // }
    // if (selectedRecords.length === 0) {
    //   showToast("알림", "변경한 내역이 없습니다.");
    //   return;
    // }
    var me = this;

    // 1. 저장할 데이터를 먼저 가져옵니다.
    var remarkData = me.onItemRemark();
    // 2. 데이터가 비어있는지 유효성 체크를 합니다.
    if (remarkData.length === 0) {
      showToast("알림", "변경한 내역이 없습니다.");
      return;
    }

    // 3. 데이터가 있을 경우에만 Ajax 요청을 보냅니다.
    me.getView().getEl().mask("저장 중..."); // 저장 중 마스크 표시 (선택사항)

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/MA/WMA530/jvWMA534_02_IUD',
      params: {
        data: Ext.encode(me.onItemRemark()),
      },
      success: function (response) {
        me.getView().getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemRemark: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("store_01");
    var selectedRecords = grid.getSelectionModel().getSelection();
    var items = [];

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        items.push({
          FACTORY_CODE: gFactoryCode,
          OPMAN_CODE: gUserId,
          IUD: "IU",
          OUTPUT_REQ_NO: record.get("OUTPUT_REQ_NO"),
          MAT_SEQ: record.get("MAT_SEQ"),
          REFE: record.get("REFE"),
        });
      }
    }
    return items;
  },
  onView: function () {
    var me = this;

    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        OUT_DATE_FROM: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        OUT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        REQ_DATE_FROM: me.getView().down("#df_Search02_ToDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd")
          : "",
        REQ_DATE_TO: me.getView().down("#df_Search02_FromDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd")
          : "",
        ITEM_CODE: me.getView().down("#searchItemNo").getValue(),
        ITEM_NAME: me.getView().down("#searchItemName").getValue(),
        ITEM_SPEC: me.getView().down("#searchItemSpec").getValue(),
        OUTPUT_REQ_NO: me.getView().down("#searchOutputReqNo").getValue(),
        T_ORDER_NO: me.getView().down("#searchTOrderNo").getValue(),
        LOT_NO: me.getView().down("#searchLotNo").getValue(),
        DEPT_NAME: me.getView().down("#searchDeptName").getValue(),
        REQ_NAME: me.getView().down("#searchReqName").getValue(),
        WAREHOUSE_OUT: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
        WAREHOUSE_IN: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
        OUTPUT_STATUS: me.getView().down("#cbo_OUTPUT_STATUS").getValue().toString(),
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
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
      me.onSet_BtnText(btn, "불출요청일", menu);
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
        toDate.setDate(toDate.getDate());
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

    var search1 = me.getView().down("#searchItemNo").getValue(),
      search2 = me.getView().down("#searchItemName").getValue(),
      search3 = me.getView().down("#searchItemSpec").getValue(),
      search4 = me.getView().down("#searchOutputReqNo").getValue(),
      search5 = me.getView().down("#searchTOrderNo").getValue(),
      search6 = me.getView().down("#searchLotNo").getValue(),
      search7 = me.getView().down("#searchDeptName").getValue(),
      search8 = me.getView().down("#searchReqName").getValue();

    if (search1 || search2 || search3 || search4 || search5 || search6 || search7 || search8) {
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

    me.getView().down("#searchItemNo").setValue("");
    me.getView().down("#searchItemName").setValue("");
    me.getView().down("#searchItemSpec").setValue("");
    me.getView().down("#searchOutputReqNo").setValue("");
    me.getView().down("#searchTOrderNo").setValue("");
    me.getView().down("#searchLotNo").setValue("");
    me.getView().down("#searchDeptName").setValue("");
    me.getView().down("#searchReqName").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cbo_WareHouse_Out").getValue(),
      opt2 = me.getView().down("#cbo_WareHouse_In").getValue(),
      opt3 = me.getView().down("#cbo_OUTPUT_STATUS").getValue();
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
    me.getView().down("#cbo_WareHouse_Out").setValue(null);
    me.getView().down("#cbo_WareHouse_In").setValue(null);
    me.getView().down("#cbo_OUTPUT_STATUS").setValue(null);
  },
});
