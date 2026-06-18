Ext.define("iPlusERP.controller.MA.WMA530.WMA533Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA533",

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WMA533: {},
      "WMA533 grid": {
        select: this.onSelect,
      },
      "WMA533 button": {
        click: this.onBtn_Click,
      },
      "WMA533 textfield": {
        keyup: this.onKeyUp,
      },
      "WMA533 menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
    });

    this.onSetCombo_MaterialFlag(); //품목계정
    this.onSet_cboStore_WareHouse_Out(); // 창고 콤보
    this.onSet_cboStore_WareHouse_In(); // 창고 콤보
    this.onSet_Plant();
    //		onSetCommonCombo(this, 'storeCombo_Plant', '132');
  },
  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        title: "출고의뢰별 출고현황",
        fileName: "출고의뢰별 출고현황.xlsx",
        includeSummary: true,
      });
    }
  },
  onSet_Plant: function () {
    var me = this;
    //		me.getView().down('#tfPlantCode').setValue(gPlantCode);
    //		me.getView().down('#tfPlantName').setValue(gPlantName);
    me.getView().down("#cbo_Plant").setValue(null);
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
      case "btn_Move_WMA528": {
        me.onBtn_Move_WMA528(btn); // 수주등록으로 이동
        break;
      }
    }
  },

  onBtn_Move_WMA528: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "출고처리 내역을 선택하세요.");
      return;
    }
    var tabPanel = Ext.getCmp("ContentPanel");
    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var output_date = Ext.util.Format.date(me.rRecord.get("OUTPUT_DATE"), "Ymd");
    var output_no = me.rRecord.get("OUTPUT_NO");
    var childNode = store.findRecord("viewType", "WMA528");

    if (!childNode) {
      var xtype = onCreateTap("WMA528", "자재출고처리");
      tabPanel.getActiveTab().getController().onView_02(output_no);
      return;
    }
    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView_02(output_no);
    });
  },

  onKeyUp: function (field, event, eOpts) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "serchOutputReqNo":
        case "serchOutputNo":
        case "serchLotNo":
        case "searchItemNo":
        case "serchItemName":
        case "serchItemSpec":
        case "serchItemPartNo":
        case "tf_Search":
          var win;
          me.onView();
          break;
      }
    }
  },
  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue("");
  },
  onView: function () {
    var me = this;
    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        OUT_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        OUT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),

        OUTPUT_DATE_FR: me.getView().down("#df_Search02_ToDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd")
          : "",
        OUTPUT_DATE_TO: me.getView().down("#df_Search02_FromDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd")
          : "",
        OUTPUT_NO: me.getView().down("#serchOutputNo").getValue(),
        OUTPUT_REQ_NO: me.getView().down("#serchOutputReqNo").getValue(),
        SEARCH_MAT_NAME: me.getView().down("#tf_Search").getValue(),
        LOT_NO: me.getView().down("#serchLotNo").getValue(),
        ITEM_NO: me.getView().down("#searchItemNo").getValue(),
        ITEM_NAME: me.getView().down("#searchItemName").getValue(),
        ITEM_SPEC: me.getView().down("#searchItemSpec").getValue(),
        ITEM_PART_NO: me.getView().down("#searchItemPartNo").getValue(),
        GUBUN1: me.getView().down("#cbo_Plant").getValue().toString(),
        GUBUN2: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
        GUBUN3: me.getView().down("#cbo_WareHouse_Out").getValue().toString(),
        GUBUN4: me.getView().down("#cbo_WareHouse_In").getValue().toString(),
        OUTPUT_STATUS: me.getView().down("#cbo_OUTPUT_STATUS").getValue(),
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
      me.onSet_BtnText(btn, "출고일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText(btn, "불출요청일", menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = new Date(),
      toDate = new Date(),
      fromDate = new Date(),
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

    var search1 = me.getView().down("#serchOutputReqNo").getValue(),
      search2 = me.getView().down("#serchOutputNo").getValue(),
      search3 = me.getView().down("#serchLotNo").getValue(),
      search4 = me.getView().down("#searchItemNo").getValue(),
      search5 = me.getView().down("#searchItemName").getValue(),
      search6 = me.getView().down("#searchItemSpec").getValue(),
      search7 = me.getView().down("#searchItemPartNo").getValue();

    if (search1 || search2 || search3 || search4 || search5 || search6 || search7) {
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

    me.getView().down("#serchOutputReqNo").setValue("");
    me.getView().down("#serchOutputNo").setValue("");
    me.getView().down("#serchLotNo").setValue("");
    me.getView().down("#searchItemNo").setValue("");
    me.getView().down("#searchItemName").setValue("");
    me.getView().down("#searchItemSpec").setValue("");
    me.getView().down("#searchItemPartNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cbo_MaterialFlag").getValue(),
      opt2 = me.getView().down("#cbo_WareHouse_Out").getValue(),
      opt3 = me.getView().down("#cbo_WareHouse_In").getValue(),
      opt4 = me.getView().down("#cbo_Plant").getValue();
    if (opt1 || opt2 || opt3 || opt4) {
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
    me.getView().down("#cbo_WareHouse_Out").setValue(null);
    me.getView().down("#cbo_WareHouse_In").setValue(null);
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

  onPrint: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    var outputReqNoList = "";
    var newOutputReqNo = "";
    store.each(function (record) {
      if (record.get("PRINT_FLAG")) {
        if (newOutputReqNo != record.get("OUTPUT_REQ_NO")) {
          outputReqNoList += record.get("OUTPUT_REQ_NO") + ",";
        }

        newOutputReqNo = record.get("OUTPUT_REQ_NO");
      }
    });

    if (outputReqNoList == "") {
      showToast("알림", "출력대상이 없습니다.");
      return;
    }
    console.log(outputReqNoList);

    var url = reportUrl + "MA/WMA500/WMA533_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA533");
    form.action = url;
    form.target = "viewer";
    form.method = "post";
    form.FACTORY_CODE.value = gFactoryCode;
    form.OUTPUT_REQ_NO_LIST.value = outputReqNoList;
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },
});
