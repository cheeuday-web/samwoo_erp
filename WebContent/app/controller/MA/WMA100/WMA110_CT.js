/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주현황
 * 파  일  명 : WSA522_CT
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주현황 controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.MA.WMA100.WMA110_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA110_CT",

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WMA110_VW: {},
      "WMA110_VW grid": {
        select: this.onSelect,
      },
      "WMA110_VW menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WMA110_VW textfield": {
        specialkey: this.onKeyPress,
      },
      "WMA110_VW button": {
        click: this.onBtn_Click,
      },
    });

    this.getView().down("#serchReqName").setValue("");
    this.getView().down("#serchReqDept").setValue("");
    this.onSet_Plant();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Plant()
   * 내용설명 : 사업장 세팅
   *-------------------------------------------------------------------------*/
  onSet_Plant: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyPress()
   * 내용설명 : 키를 누를 시 작동
   *-------------------------------------------------------------------------*/
  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_cboStore_Factory()
   * 내용설명 : 사업장 세팅
   *-------------------------------------------------------------------------*/
  onSet_cboStore_Factory: function () {
    var me = this;

    var store = me.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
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
   * 이벤트명 : onSelect()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("store_01");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        SEARCH_ITEM: me.getView().down("#searchItem").getValue(),
        DRAWING_NO: "",
        REQ_NAME: me.getView().down("#serchReqName").getValue(),
        REQ_DEPT: me.getView().down("#serchReqDept").getValue(),
        PLANT_CODE: me.getView().down("#cboPlant").getValue().toString()
          ? me.getView().down("#cboPlant").getValue().toString()
          : "",
        PURCHASE_REQ_NO: me.getView().down("#serchPurchaseReqNo").getValue(),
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
   * 이벤트명 : onExcel()
   * 내용설명 : 엑셀 기능
   *-------------------------------------------------------------------------*/
  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        title: "구매요청현황(현업용)",
        fileName: "구매요청현황(현업용).xlsx",
        includeSummary: true,
      });
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Click()
   * 내용설명 : 버튼 기능
   *-------------------------------------------------------------------------*/
  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 작성일 적용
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
      case "btn_Move_WMA103": {
        me.onBtn_Move_WMA103(btn); // 구매 요청 생성으로 이동
        break;
      }
      case "btn_Move_WMA104": {
        me.onBtn_Move_WMA104(btn);
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WMA103()
   * 내용설명 : 구매 요청 생성으로 이동
   *-------------------------------------------------------------------------*/
  onBtn_Move_WMA103: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "구매요청내역을 선택하세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    console.log(tabPanel);

    var childNode = store.findRecord("viewType", "WMA103_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA103_VW", "구매 요청 생성");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("PURCHASE_REQ_NO"), me.rRecord.get("REQ_DATE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("PURCHASE_REQ_NO"), me.rRecord.get("REQ_DATE"));
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WMA104()
   * 내용설명 : 구매요청 확정으로 이동
   *-------------------------------------------------------------------------*/
  onBtn_Move_WMA104: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "구매요청내역을 선택하세요.");
      return;
    }
    if (!me.rRecord.get("PURCHASE_QTY")) {
      Ext.Msg.alert("알림", "구매확정이 되지 않은 품목입니다.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA104_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA104_VW", "구매요청확정");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get("PURCHASE_CNFRM_NO"), me.rRecord.get("CNFRM_DATE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get("PURCHASE_CNFRM_NO"), me.rRecord.get("CNFRM_DATE"));
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Menu_Click()
   * 내용설명 : 작성일 적용
   *-------------------------------------------------------------------------*/
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "작성일", menu);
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
        defaultText + " " + Ext.util.Format.date(fromDate, "Y/m/d") + "~" + Ext.util.Format.date(toDate, "Y/m/d");
    }

    btn.setText(settingText);

    me.onView();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_SearchField()
   * 내용설명 : 검색어 적용
   *-------------------------------------------------------------------------*/
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#searchItem").getValue(),
      search2 = me.getView().down("#serchPurchaseReqNo").getValue(),
      search3 = me.getView().down("#serchReqDept").getValue(),
      search4 = me.getView().down("#serchReqName").getValue();
    if (search1 || search2 || search3 || search3) {
      btn.up("button").setText("검색어 설정됨");
    } else {
      btn.up("button").setText("검색어");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReset_SearchField()
   * 내용설명 : 검색어 초기화
   *-------------------------------------------------------------------------*/
  onReset_SearchField: function (btn) {
    var me = this;

    btn.up("button").setText("검색어");

    me.getView().down("#searchItem").setValue("");
    me.getView().down("#serchPurchaseReqNo").setValue("");
    me.getView().down("#serchReqDept").setValue("");
    me.getView().down("#serchReqName").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OptionField()
   * 내용설명 : 사업장 적용
   *-------------------------------------------------------------------------*/
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue();

    if (opt1 || opt3) {
      btn.up("button").setText("선택사항 설정됨");
    } else {
      btn.up("button").setText("선택사항");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReset_OptionField()
   * 내용설명 : 선택사항 초기화
   *-------------------------------------------------------------------------*/
  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("선택사항");

    me.getView().down("#cboPlant").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onMenu_Show()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onMenu_Click()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onMenu_MouseOver()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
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
});
