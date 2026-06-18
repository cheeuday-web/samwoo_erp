Ext.define("iPlusERP.controller.MA.WMA100.WMA104_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA104_CT",
  rSelect: 0,
  isThere: true,
  init: function () {
    this.control({
      WMA104_VW: {},
      "WMA104_VW #ReqMainList": {
        select: this.onSelect,
      },
      "WMA104_VW #ReqDetailList": {
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
      },
      "WMA104_VW button": {
        click: "onBtnClick",
      },
      "WMA104_VW combo": {
        change: this.onChange,
      },
      "WMA104_VW datefield": {
        change: this.onChange,
      },
      "WMA104_VW #ReqDetailList textfield": {
        keydown: this.onKeyDown,
      },
    });

    this.onInit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_CurrencyName()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRenderer_CurrencyName: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore("storeCombo_Currency");
    if (value) {
      var record = store.findRecord("CURRENCY_CODE", value);
      if (record) {
        return record.get("CURRENCY_NAME");
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#ReqDetailList");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (Number(sm.get("ORDER_QTY") > 0)) {
      showToast("알림", "발주등록된 품목은 수정이 불가능합니다.");
      return false;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;

    var gbnStore = me.getViewModel().getStore("GridCboStore_OrderGBN");
    var rec = gbnStore.findRecord("GBN_CODE", context.value);

    if (editor.grid.itemId == "ReqDetailList") {
      //수량이 0인 것만 수정
      if (parseInt(context.record.get("ORDER_QTY")) == 0) {
        if (context.field == "PURCHASE_QTY") {
          var qty = context.record.get("PURCHASE_QTY");
          var uprice = context.record.get("PURCHASE_UPRICE");
          var fuprice = context.record.get("PURCHASE_FUPRICE");
          context.record.set("PURCHASE_AMT", qty * uprice);
          context.record.set("PURCHASE_FAMT", qty * fuprice);
        }
        if (context.field == "PURCHASE_UPRICE") {
          var qty = context.record.get("PURCHASE_QTY");
          var uprice = context.record.get("PURCHASE_UPRICE");
          context.record.set("PURCHASE_AMT", qty * uprice);
        }
        if (context.field == "PURCHASE_FUPRICE") {
          var qty = context.record.get("PURCHASE_QTY");
          var uprice = context.record.get("PURCHASE_FUPRICE");
          context.record.set("PURCHASE_FAMT", qty * uprice);
        }

        if (context.field == "ORDER_GBN_CODE") {
          if (rec.get("WAREHOUSE_CODE") != "") {
            context.record.set("WAREHOUSE_CODE", rec.get("WAREHOUSE_CODE"));
            context.record.set("WAREHOUSE_NAME", rec.get("WAREHOUSE_NAME"));
          } else {
            context.record.set("WAREHOUSE_CODE", context.record.get("ORI_WAREHOUSE_CODE"));
            context.record.set("WAREHOUSE_NAME", context.record.get("ORI_WAREHOUSE_NAME"));
          }
        }
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSet_cboStore_OrderGBN(); // 발주구분
    me.onSet_GridStore_OrderGBN(); //그리드 발주구분
    me.getView().down("#regPlantCode").setValue(gPlantCode); // 세부정보 폼 초기화
    me.getView().down("#regPlantName").setValue(gPlantName); // 세부정보 폼 초기화
    me.onSetCombo_01();
    me.onSetCombo_02();
    me.onSetCombo_Currency(); // 외화통화
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Currency()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_Currency: function () {
    var me = this;

    var store = me.getViewModel().getStore("storeCombo_Currency");
    store.load({
      params: {
        CUR_FLAG: "1",
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;

    // list grid deselectAll
    me.getView().down("#ReqMainList").getSelectionModel().deselectAll(true);
    me.getView().down("#form_Main").reset(); // 세부정보 폼 초기화
    me.onSetCombo_02();
    me.getView().down("#regCNFRMDate").setValue(getServerDateSync());
    me.getView().down("#ReqDetailList").getStore().removeAll(); // 세부내역 초기화
    me.getView().down("#ReqDetailList").getStore().clearData(); // 세부내역 초기화
    me.getView().down("#regCNFRMEmpName").setValue(gBaseName); // 요청자 본인으로 초기화
    me.getView().down("#regCNFRMEmpCode").setValue(gUserId); // 요청자 본인으로 초기화
    me.getView().down("#regCNFRMDeptName").setValue(gDeptName); // 요청부서 본인부서 초기화
    me.getView().down("#regCNFRMDeptCode").setValue(gDeptCode); // 요청부서 본인부서 초기화
    me.getView().down("#dtCNFRMDeliveryDate").setValue(getServerDateSync()); //요청납기일 당일세팅
    me.getView().down("#regPlantCode").setValue(gPlantCode); // 세부정보 폼 초기화
    me.getView().down("#regPlantName").setValue(gPlantName); // 세부정보 폼 초기화
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function (combo, record) {
    var me = this;

    switch (combo.itemId) {
      case "cboOrderGbn": {
        //발주구분
        var detailStore = me.getView().down("#ReqDetailList").getStore();

        var gbnStore = me.getViewModel().getStore("GridCboStore_OrderGBN");
        var orderGbnRec = gbnStore.findRecord("GBN_CODE", combo.value);

        for (var i = 0; i < detailStore.getCount(); i++) {
          var rec = detailStore.getAt(i);

          if (me.getView().down("#cboOrderGbn").getValue()) {
            rec.set("ORDER_GBN_CODE", me.getView().down("#cboOrderGbn").getValue());
          }
        }
        break;
      }
      case "dtCNFRMDeliveryDate": {
        //확정납기일
        var detailStore = me.getView().down("#ReqDetailList").getStore();

        for (var i = 0; i < detailStore.getCount(); i++) {
          var rec = detailStore.getAt(i);
          if (rec.get("ORDER_QTY") == 0) {
            rec.set("CNFRM_DELIVERY_DATE", me.getView().down("#dtCNFRMDeliveryDate").getValue());
          }
          //신규를 누르면 메세지가 떠서 주석처리함.
          // Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료3"));
        }
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_cboStore_OrderGBN()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_cboStore_OrderGBN: function () {
    //발주구분
    var me = this;

    var store = this.getViewModel().getStore("cboStore_OrderGBN");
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
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_GridStore_OrderGBN()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_GridStore_OrderGBN: function () {
    //발주구분
    var me = this;

    var store = this.getViewModel().getStore("GridCboStore_OrderGBN");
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
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_OrderGBN()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRenderer_OrderGBN: function (value, meta, rec) {
    //발주구분 스프레드 콤보 설정.
    var me = this;

    var store = this.getViewModel().getStore("GridCboStore_OrderGBN");
    var record = store.findRecord("GBN_CODE", value);

    if (record) {
      value = record.get("GBN_NAME");
    }

    if (value == null || value == "null") {
      value = "";
    }
    return value;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_01()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_01: function () {
    var me = this;
    var store = this.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "131",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#combo_01").setStore(store);
          me.getView().down("#combo_01").setValue(store.getAt(0));
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_02()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_02: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_02");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "131",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#combo_02").setStore(store);
          me.getView().down("#combo_02").setValue(store.getAt(0));
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyPress()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView2()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onView2: function (pMainNo, pReqDate) {
    var me = this;
    me.getView()
      .down("#txtCNFRMNo")
      .setValue(pMainNo ? pMainNo : "");
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var BASE_NAME = gBaseName;
    var REQ_EMP_CODE = gUserId;
    var PURCHASE_CNFRM_NO = me.getView().down("#txtCNFRMNo").getValue();
    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    var storeDetail = this.getViewModel().getStore("gridStore_ReqDetailList");
    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: Ext.util.Format.date(pReqDate, "Ymd"),
        TO_DATE: Ext.util.Format.date(pReqDate, "Ymd"),
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        PURCHASE_CNFRM_NO: PURCHASE_CNFRM_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }
          me.onDetailView(pMainNo);
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var BASE_NAME = me.getView().down("#txtReqName").getValue();
    var PURCHASE_CNFRM_NO = me.getView().down("#txtCNFRMNo").getValue();
    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    var SEARCH_ITEM_NAME = me.getView().down("#tf_Search").getValue();
    store.removeAll();
    store.clearData();
    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        CNFRM_NO: PURCHASE_CNFRM_NO,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }
          gridMain.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_01()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onView_01: function (pMainNo, pReqCfData) {
    var me = this;
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var FROM_DATE = pReqCfData;
    var TO_DATE = pReqCfData;
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var BASE_NAME = me.getView().down("#txtReqName").getValue();
    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    store.removeAll();
    store.clearData();
    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        CNFRM_NO: pMainNo,
        SEARCH_ITEM_NAME: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }
          gridMain.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_Main()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onView_Main: function (pStore) {
    var me = this;

    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var BASE_NAME = me.getView().down("#txtReqName").getValue();
    var PURCHASE_CNFRM_NO = me.getView().down("#txtCNFRMNo").getValue();
    var store = this.getViewModel().getStore("gridStore_ReqMainList");

    store.removeAll();
    store.clearData();

    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        CNFRM_NO: PURCHASE_CNFRM_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
          }
          if (pStore.getCount() != 0) {
            gridMain.getSelectionModel().select(me.rSelect);
          } else {
            me.onNew();
          }
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDetailView()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onDetailView: function (value) {
    var me = this;
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var REQ_CNFRM_NO = value;
    var Cnt = 0;

    var store = this.getViewModel().getStore("gridStore_ReqDetailList");
    store.load({
      params: {
        FACOTRY_CODE: gFactoryCode,
        REQ_CNFRM_NO: REQ_CNFRM_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
          } else {
            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);
              if (rec.get("ORDER_QTY") > 0) {
                Cnt++;
              }
            }

            if (Cnt > 0) {
            } else {
              me.getView().down("#regCNFRMDate").setReadOnly(false);
            }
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

    if (grid.view.ownerCt.itemId == "ReqMainList") {
      me.rSelect = index;
      var form = me.getView().down("#form_Main");

      form.getForm().loadRecord(record);

      var ReqCNFRMNo = record.get("PURCHASE_CNFRM_NO");
      me.onDetailView(ReqCNFRMNo);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btnJumpOutput": {
        //				me.onBtn_AddWork(btn); // 공정추가
        break;
      }
      case "btn_AddReqItem": {
        me.onBtn_AddReqItem(btn); // 품목 추가
        break;
      }
      case "btnCopy": {
        me.onBtn_CopyMaterial(btn); // 품목이력변경
        break;
      }
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 요청일 적용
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Menu_Click()
   * 내용설명 : 요청일 적용
   *-------------------------------------------------------------------------*/
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");
    console.log("btn.itemId:", btn.itemId);
    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "요청일", menu);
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
      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);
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
      } else if (gubun == "06") {
        fromDate.setDate(fromDate.getDate());
        toDate.setDate(toDate.getDate());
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

    var search1 = me.getView().down("#txtCNFRMNo").getValue(),
      search2 = me.getView().down("#txtReqName").getValue(),
      search3 = me.getView().down("#txtReqDept").getValue();

    if (search1 || search2 || search3) {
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

    me.getView().down("#txtCNFRMNo").setValue("");
    me.getView().down("#txtReqName").setValue("");
    me.getView().down("#txtReqDept").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OptionField()
   * 내용설명 : 사업장 적용
   *-------------------------------------------------------------------------*/
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#combo_01").getValue();

    if (opt1) {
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

    me.getView().down("#combo_01").setValue(gPlantCode);
  },

  onBtn_AddReqItem: function (btn) {
    var me = this;
    var win;

    if (me.getView().down("#regCNFRMNo").getValue() != "") {
      me.onNew();
    }

    if (!win) {
      win = Ext.create("iPlusERP.view.MA.WMA100.WMA104_WIN01");
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down("#ReqDetailList");
      win.getController().pParam1 = "";
      win.getController().pParam2 = "";
    }
    win.show();
  },

  onSet_ReqItem: function (grid, pStore) {
    var me = this;

    var store = me.getView().down("#ReqDetailList").getStore();
    var MaterialNames = "";
    var PurchaseReqNo = "";
    var records = [];

    pStore.each(function (record, index) {
      if (record.get("CHECK_FLAG")) {
        var Drecord = store.findRecord("FIND_KEY", record.get("FIND_KEY"));
        if (!Drecord) {
          records.push(record);

          var CNFRM_DELIVERY_DATE = me.getView().down("#dtCNFRMDeliveryDate").getValue();

          if (CNFRM_DELIVERY_DATE == "") {
            CNFRM_DELIVERY_DATE = record.get("DELIVERY_DATE");
          }
          record.set("DELETE_FLAG", "0");
          record.set("CNFRM_REFERENCE", "", { dirty: false });
          record.set("PURCHASE_CNFRM_NO", "");
          record.set("PURCHASE_CNFRM_SEQNO", 0);
          record.set("ESTIMATE_FUPRICE", 0);
          record.set("PURCHASE_AMT", 0);
          record.set("SAVE_TIME_STOCK_QTY", record.get("NOW_QTY"), { dirty: false });
          record.set("CNFRM_DELIVERY_DATE", CNFRM_DELIVERY_DATE, { dirty: false });
          record.set("ESTIMATE_UPRICE", 0);
          record.set("ORDER_QTY", 0, { dirty: false });
          record.set("PURCHASE_QTY", record.get("REQ_QTY"), { dirty: false });
          record.set("PURCHASE_UPRICE", record.get("INPUT_UPRICE"), { dirty: false });
          record.set("PURCHASE_AMT", record.get("INPUT_UPRICE") * record.get("REQ_QTY"), { dirty: false });
          record.set("CHECK_FLAG", 0, { dirty: false });
          record.set("CURRENCY_CODE", "", { dirty: false });
          record.set("PURCHASE_FUPRICE", record.get("FOR_UPRICE"), { dirty: false });
          record.set("PURCHASE_FAMT", record.get("FOR_UPRICE") * record.get("REQ_QTY"), { dirty: false });
        } else {
        }
      }
    });
    store.add(records);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetSingleCustomer()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSetSingleCustomer: function (field, pRecord) {
    var me = this;

    field.setValue(pRecord.get("CUSTOMER_NAME")); //
    field.setCodeValue(pRecord.get("CUSTOMER_CODE"));
  },

  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == "col_UseName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "regCNFRMEmpName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmHR107_Window");
        win.getController().onSetView(me, c, "");
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "regCNFRMDeptName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmHR108_Window" });
        win.getController().onSetView(me, c, "");
      }
      win.show();
    } else if (c.itemId == "txtUseName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "txtCustName") {
      var win;

      if (me.getView().down("#regCNFRMNo").getValue() != "") {
        Ext.Msg.alert("알림", "구매확정이 완료되었습니다.<br>구매처를 수정할 수 없습니다.");
        return false;
      }

      if (!win) {
        //				win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        // win.down("#gridCustomer01").setHidden(false);
        win.getController().onView();
      }

      win.show();
    } else if (c.itemId == "txtWareHouseName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,3";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_warehouseName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,3";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_custName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Warehouse()
   * 내용설명 : 창고추가 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record) {
    var me = this;
    if (pRocation.xtype != "textfield") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
    } else {
      me.getView().down("#txtWareHouseName").setValue(record.get("WAREHOUSE_NAME").trim());
      me.getView().down("#txtWareHouseCode").setValue(record.get("WAREHOUSE_CODE").trim());

      var detailStore = me.getView().down("#ReqDetailList").getStore();
      for (var i = 0; i < detailStore.getCount(); i++) {
        var rec = detailStore.getAt(i);
        rec.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE").trim());
        rec.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME").trim());
      }

      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));
    }
  },

  onSetSingleCustomer: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.xtype == "textfield") {
      me.getView().down("#txtCustCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#txtCustName").setValue(record.get("CUSTOMER_NAME").trim());

      var detailStore = me.getView().down("#ReqDetailList").getStore();
      for (var i = 0; i < detailStore.getCount(); i++) {
        var rec = detailStore.getAt(i);
        rec.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE").trim());
        rec.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME").trim());
      }
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },
  //공통코드 받는 방식
  onSetValue: function (ct, rec, Code, Location) {
    var me = this;
    switch (Location.itemId) {
      case "col_UseName":
        var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];

        console.log(sm);
        sm.set("USE_CODE", rec.get("CODE_ID2"));
        sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
        break;
      // case "regReqEmpName":
      //   var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];
      //   sm.set("USE_CODE", rec.get("CODE_ID2"));
      //   sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
      //   break;
      case "txtUseName":
        me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME_FULL"));
        me.getView().down("#txtUseCode").setValue(rec.get("CODE_ID2"));
        break;
    }
    ct.getView().close();
  },
  onSetAddrDept: function (cfield, cName, deptCode, deptName) {
    var me = this;

    var form = cfield.up("form").getForm();

    if (cfield.name == "Department_Name") {
      form.findField("CNFRM_EMP_CODE").setValue(deptCode);
      form.findField("Department_Name").setValue(deptName);
    }
  },
  onSetAddrMan: function (field, cName, empCode, empName) {
    var me = this;

    var form = field.up("form").getForm();

    if (field.name == "CNFRM_EMP_NAME") {
      form.findField("CNFRM_EMP_CODE").setValue(empCode);
      form.findField("CNFRM_EMP_NAME").setValue(empName);
    }
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    switch (textfield.name) {
      case "CNFRM_EMP_NAME": {
        if (event.getKey() == event.ENTER && textfield.getValue().length > 0) {
          if (!win) {
            var win;
            win = Ext.create("iPlusERP.view.common.window.FrmHR107_Window");
            win.getController().onSetView(me, textfield, "");
            win.lookup("tf_02").setValue(textfield.getValue());
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
      case "Department_Name": {
        if (event.getKey() == event.ENTER && textfield.getValue().length > 0) {
          if (!win) {
            var win;
            win = Ext.create("iPlusERP.view.common.window.FrmHR108_Window");
            win.getController().onSetView(me, textfield, "");
            win.down("#textfieldFrmHR108_Window_02").setValue(textfield.getValue());
          }
          win.show();
        }
        break;
      }

      case "col_custName": {
        if (event.getKey() == event.ENTER && textfield.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = textfield.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = textfield.getValue();
            win.getController().pParam2 = "";
            //						win.getController().onView();
          }
          win.show();
          win.down("#tf_Search").setValue(textfield.getValue());
          win.getController().onView();
        }
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();
    var regCNFRMNo = me.getView().down("#regCNFRMNo").getValue();
    var CNFRM_DATE = Ext.util.Format.date(me.getView().down("#regCNFRMDate").getValue(), "Ymd");

    // 그리드 유효성 체크!
    if (!me.onCheckTMA103M() || !me.onCheckTMA103D()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_IUD",
      params: {
        TMA103VO: Ext.encode(me.onItemWMA103_MAIN(form)),
        TMA104VO: Ext.encode(me.onItemWMA103_DETAIL()),
      },
      success: function (response) {
        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success == "false") {
          me.getView().getEl().unmask();
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        showToast(TITLE_INFO, MESSAGE_REG);
        me.getView().getEl().unmask();
        me.onView_01(obj.PURCHASE_CNFRM_NO, CNFRM_DATE);
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA103_MAIN()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onItemWMA103_MAIN: function (form) {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();
    var CNFRM_DATE = Ext.util.Format.date(me.getView().down("#regCNFRMDate").getValue(), "Ymd");
    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.CNFRM_DATE = CNFRM_DATE;

    record.CNFRM_EMP_CODE = gUserId;
    record.CNFRM_DEPT_CODE = CNFRM_DATE;

    record.OPMAN_CODE = gUserId;
    record.IRU = "IU";

    return record;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA103_DETAIL()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onItemWMA103_DETAIL: function () {
    var me = this;

    let items = [];

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();

    var CNFRM_DATE = Ext.util.Format.date(values.CNFRM_DATE, "Ymd");
    var RegplantCode = me.getView().down("#combo_02").getValue();
    var regCNFRMNo = me.getView().down("#regCNFRMNo").getValue();

    //디테일 스토어
    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.get("SELECT_FLAG")) {

      // }
      if (record.dirty) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.data.CNFRM_DELIVERY_DATE = Ext.util.Format.date(record.get("CNFRM_DELIVERY_DATE"), "Ymd");
        record.set("PURCHASE_CNFRM_NO", regCNFRMNo);
        record.set("CNFRM_EMP_CODE", gUserId);
        record.set("CNFRM_DEPT_CODE", gDeptCode);
        record.set("CNFRM_DATE", CNFRM_DATE);
        record.set("CURRENCY_CODE", record.get("CURRENCY_CODE") == "" ? "" : record.get("CURRENCY_CODE"));
        record.set("OPMAN_CODE3", gUserId);
        record.set("IRU", "IU");

        items.push(record.data);
      }
    }
    console.log(items);
    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckTMA103M()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onCheckTMA103M: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down("#ReqMainList");
    const store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
    }

    return isThere;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckTMA103D()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onCheckTMA103D: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down("#ReqDetailList");
    const store = grid.getStore();

    var CNFRM_DATE = Ext.util.Format.date(me.getView().down("#regCNFRMDate").getValue(), "Ymd");

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("CNFRM_DELIVERY_DATE") < CNFRM_DATE) {
        showToast("알림", "확정납기일이 구매확정일보다 이전입니다.");
        return;
      }

      // if (record.get("ORDER_GBN_CODE") == "") {
      //   showToast("알림", "발주구분는 필수입력 사안입니다");
      //   isThere = false;
      //   return;
      // }

      if (record.get("CNFRM_DELIVERY_DATE") == "") {
        showToast("알림", "확정납기일 필수입력 사안입니다");
        isThere = false;
        return;
      }

      if (record.get("CUSTOMER_CODE") == "") {
        showToast("알림", "구매처는 필수입력 항목입니다.");
        isThere = false;
        return;
      }

      if (record.get("PURCHASE_QTY") == 0) {
        showToast("알림", "확정수량 필수입력 사안입니다");
        isThere = false;
        return;
      }

      if (record.get("USE_CODE") == "") {
        return;
      }
    }
    return isThere;
  },

  onDelete: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();

    isThere = false;
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        isThere = true;
        return;
      }
    });

    if (!isThere) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    Ext.MessageBox.show({
      title: "알림",
      msg: "삭제 하시겠습니까?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
          store.each(function (record) {
            if (record.get("CHECK_FLAG")) {
              record.set("FACTORY_CODE", gFactoryCode);
              record.set("EMPLOYEE_NO", gUserId);
              record.set("IUD", "D");
              record.set("OPMAN_CODE", gUserId);
              store.remove(record);
            }
          });

          store.sync({
            success: function () {
              me.onView_Main(store);

              return;
            },
            callback: function () {
              return;
            },
          });
        }
      },
    });
  },
});
