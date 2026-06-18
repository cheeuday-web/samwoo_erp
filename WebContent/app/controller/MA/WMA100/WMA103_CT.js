Ext.define("iPlusERP.controller.MA.WMA100.WMA103_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA103_CT",
  rSelect: 0,
  isThere: true,
  rSRecord: false,

  init: function () {
    this.control({
      WMA103_VW: {},
      "WMA103_VW #ReqMainList": {
        select: this.onSelect,
      },
      "WMA103_VW #ReqDetailList": {
        beforeedit: this.onBeforeEdit,
      },
      "WMA103_VW form textfield": {
        keypress: this.onKeyDown,
      },
      "WMA103_VW button": {
        click: "onBtnClick",
      },

    });

    this.onInit();
  },

  onHeaderDblClick: function (event, target) {
    const headerCt = Ext.getCmp(target.id); // 클릭된 헤더 DOM 요소 가져오기
    if (headerCt) {
      const column = headerCt.getColumnManager().getHeaderAtIndex(headerCt.headerIndex); // 컬럼 식별
      if (column) {
        Ext.Msg.alert("알림", column.text + " 헤더를 더블클릭하셨습니다.");
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Store()
   * 내용설명 : 안전재고 미달품목현황에서 '선택건 구매요청으로 이동' 버튼 클릭시 발생
   *-------------------------------------------------------------------------*/
  onSet_Store: function (rec) {
    var me = this;
    var store = this.getViewModel().getStore("gridStore_ReqDetailList");
    store.removeAll();
    store.add(rec);
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  // onChange: function (combo, record) {
  //   var me = this;

  //   switch (combo.itemId) {
  //     case "dtDeliveryDate": {
  //       //요청납기일
  //       var detailStore = me.getView().down("#ReqDetailList").getStore();

  //       for (var i = 0; i < detailStore.getCount(); i++) {
  //         var rec = detailStore.getAt(i);
  //         if (rec.get("PURCHASE_QTY") == 0) rec.set("DELIVERY_DATE", me.getView().down("#dtDeliveryDate").getValue());
  //       }
  //     }
  //   }
  // },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#ReqDetailList");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (Number(sm.get("PURCHASE_QTY") > 0)) {
      showToast("알림", "구매확정 품목은 수정이 불가능합니다.");
      return false;
    } else {
      //
      if (context.field == "PURCHASE_QTY") {
        var qty = context.record.get("PURCHASE_QTY");

        context.record.set("PURCHASE_QTY", qty);
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.getView().down("#regReqEmpName").setValue(gBaseName); // 세부정보 폼 초기화
    me.getView().down("#regReqEmpCode").setValue(gUserId); // 세부정보 폼 초기화
    me.getView().down("#regReqDeptName").setValue(gDeptName); // 세부정보 폼 초기화
    me.getView().down("#regReqDeptCode").setValue(gDeptCode); // 세부정보 폼 초기화
    me.getView().down("#regPlantCode").setValue(gPlantCode); // 세부정보 폼 초기화
    me.getView().down("#regPlantName").setValue(gPlantName); // 세부정보 폼 초기화


    me.getView().down("#regReqDate").setValue(getServerDateSync());
    me.getView().down("#dtDeliveryDate").setValue(getServerDateSync());
    me.getView().down("#df_Search01_FromDate").setValue(getServerDateSync());
    me.getView().down("#df_Search01_ToDate").setValue(getServerDateSync());

    me.onSetCombo_01();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew()
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;
    // list grid deselectAll
    me.getView().down("#ReqMainList").getSelectionModel().deselectAll(true);

    me.getView().down("#form_Main").reset(); // 세부정보 폼 초기화
    me.onSetCombo_01();
    me.getView().down("#regReqDate").setValue(getServerDate());
    me.getView().down("#ReqDetailList").getStore().removeAll(); // 세부내역 초기화
    me.getView().down("#ReqDetailList").getStore().clearData(); // 세부내역 초기화
    me.getView().down("#regReqEmpName").setValue(gBaseName); // 요청자 본인으로 초기화
    me.getView().down("#regReqEmpCode").setValue(gUserId); // 요청자 본인으로 초기화
    me.getView().down("#regReqDeptName").setValue(gDeptName); // 요청부서 본인부서 초기화
    me.getView().down("#regReqDeptCode").setValue(gDeptCode); // 요청부서 본인부서 초기화
    me.getView().down("#dtDeliveryDate").setValue(getServerDate()); //요청납기일 당일세팅
    me.getView().down("#regPlantCode").setValue(gPlantCode); // 세부정보 폼 초기화
    me.getView().down("#regPlantName").setValue(gPlantName); // 세부정보 폼 초기화
    me.getView().down("#txtReqNo").setValue(""); // 구매요청번호 초기화

    me.getView().down("#regReqDate").setValue(getServerDateSync());
    me.getView().down("#dtDeliveryDate").setValue(getServerDateSync());
    // me.getView().down("#df_Search01_FromDate").setValue(getServerDateSync());
    // me.getView().down("#df_Search01_ToDate").setValue(getServerDateSync());
    me.rSRecord = false;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_01()
   * 내용설명 : 사업장 세팅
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
          //					me.onView();
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 구매요청  조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var REQ_NO = me.getView().down("#txtReqNo").getValue();
    // var BASE_NAME = gBaseName;
    var BASE_NAME = me.getView().down("#txtReqName").getValue();

    var SEARCH_ITEM_NAME = me.getView().down("#tf_Search").getValue();

    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    var storeDetail = this.getViewModel().getStore("gridStore_ReqDetailList");

    store.removeAll();
    store.clearData();

    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        REQ_NO: REQ_NO,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            storeDetail.removeAll();
            storeDetail.clearData();
            me.getView().down("#txtReqNo").setValue("");
            return;
          }

          gridMain.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onGetMaxMainNo: function (record, date) {
    Ext.Ajax.request({
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA103_MAX_NO",
      async: false,
      params: {
        REQ_DATE: date,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        if (Number(obj.length) > 0) {
          me.getView().down("#regReqNo").setValue(obj[0].PURCHASE_REQ_NO);
        }
      },
      failure: function () {
        Ext.Msg.alert("알림", "신규요청이 생성되지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.");
        return;
      },
    });
  },

  onView2: function (pMainNo, pReqDate) {
    var me = this;
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var REQ_NO = me.getView().down("#txtReqNo").getValue();
    var BASE_NAME = gBaseName;
    var REQ_EMP_CODE = gUserId;
    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    var storeDetail = this.getViewModel().getStore("gridStore_ReqDetailList");

    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: Ext.util.Format.date(pReqDate, "Ymd"),
        TO_DATE: Ext.util.Format.date(pReqDate, "Ymd"),
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        REQ_NO: pMainNo,
        SEARCH_ITEM_NAME: ''
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            storeDetail.removeAll();
            storeDetail.clearData();
            me.getView().down("#txtReqNo").setValue("");
            showToast("알림", "삭제된 건 입니다.");
            return;
          }

          gridMain.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_Main()
   * 내용설명 : 구매요청 메인 그리드 조회
   *-------------------------------------------------------------------------*/
  onView_Main: function (pStore) {
    var me = this;
    var gridMain = me.getView().down("#ReqMainList");
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var DEPARTMENT_NAME = me.getView().down("#txtReqDept").getValue();
    var BASE_NAME = me.getView().down("#txtReqName").getValue();
    var REQ_NO = me.getView().down("#txtReqNo").getValue();

    var store = this.getViewModel().getStore("gridStore_ReqMainList");
    var storeDetail = this.getViewModel().getStore("gridStore_ReqDetailList");

    store.load({
      params: {
        PLANT_CODE: PLANT_CODE,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        DEPARTMENT_NAME: DEPARTMENT_NAME,
        BASE_NAME: BASE_NAME,
        REQ_NO: REQ_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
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
   * 내용설명 : 구매요청품목 조회
   *-------------------------------------------------------------------------*/
  onDetailView: function (value) {
    var me = this;

    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var REQ_NO = value;
    var Cnt = 0;

    var store = this.getViewModel().getStore("gridStore_ReqDetailList");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PURCHASE_REQ_NO: REQ_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          } else {
            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);
              if (rec.get("PURCHASE_QTY") > 0) {
                Cnt++;
              }
            }

            if (Cnt > 0) {
              me.getView().down("#regReqDate").setReadOnly(true);
            } else {
              me.getView().down("#regReqDate").setReadOnly(false);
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

      me.rSRecord = record;

      var form = me.getView().down("#form_Main");

      form.getForm().loadRecord(record);

      var ReqNo = record.get("PURCHASE_REQ_NO");

      me.onDetailView(ReqNo);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 : 버튼 기능
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btnJumpOutput": {
        //				me.onBtn_AddWork(btn); // 공정추가
        break;
      }
      case "btn_AddMaterial": {
        me.onBtn_AddMaterial(btn); // 품목 추가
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
      case "btn_OrderNo": {
        me.onSet_OrderNo(btn); // 선택사항 초기화
        break;
      }
      case "btn_Delivery_Apply": {
        me.onSet_Apply_Bulk(btn);
        break;
      }
      case "btn_UseCode_Apply": {
        me.onSet_Apply_Bulk(btn);
        break;
      }
    }
  },

  onView_PlanStock: function (grid, rowIndex, colIndex) {
    var me = this;
    var win;
    var rec = grid.getStore().getAt(rowIndex);

    console.log(rec);

    if (!win) {
      win = Ext.create("iPlusERP.view.MA.common.InfoPlanStock");
      win.getController().pCtrl = me;
      win.getController().pRecord = rec;
    }
    win.show();
  },

  onSet_OrderNo: function () {
    var me = this;
    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();

    if (store.getCount() === 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
      return;
    }
    var win = Ext.create("Ext.window.Window", {
      title: "수주/생산No 조회",
      width: "80%",
      height: "80%",
      closeToolText: "닫기",
      layout: "fit",
      modal: true,
      resizable: false,
      scrollable: true,
      monitorResize: true,
      items: [
        {
          xtype: "WSA322_VW",
          columns: [],
        },
      ],
    });
    win.show();
    win.down("commonToolbar2").setHidden(true);
    win.down("#btn_Move_WSA311").setHidden(true);
    win.down("#btn_Move_WCS503").setHidden(true);

    // 'CNT' 컬럼을 히든시킨다
    win.down("#gridOrderList").columnManager.getHeaderByDataIndex("CNT").setHidden(true);
    // 'DIVIDED' 컬럼을 히든시킨다
    win.down("#gridOrderList").columnManager.getHeaderByDataIndex("DIVIDED").setHidden(true);

    win.down("#gridOrderList").on("itemdblclick", function (view, record, item, index, e, eOpts) {
      var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];
      for (i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("T_ORDER_NO", record.get("ORDER_NO"));
        rec.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
        rec.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
        rec.set("T_ITEM_CODE", record.get("ITEM_CODE"));
        rec.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
      }
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));
      win.close();
    });
  },
  onSet_Apply_Bulk: function (btn) {
    var me = this;
    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();

    if (store.getCount() === 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
      return;
    }

    switch (btn.itemId) {
      case "btn_Delivery_Apply":
        for (i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          rec.set("DELIVERY_DATE", me.getView().down("#dtDeliveryDate").getValue());
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));
        break;
      case "btn_UseCode_Apply":
        for (i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          rec.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
          rec.set("USE_NAME", me.getView().down("#txtUseName").getValue());
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));
        break;
    }

    // var win = Ext.create("Ext.window.Window", {
    //   title: "수주/생산No 조회",
    //   width: "80%",
    //   height: "80%",
    //   closeToolText: "닫기",
    //   layout: "fit",
    //   modal: true,
    //   resizable: false,
    //   scrollable: true,
    //   monitorResize: true,
    //   items: [
    //     {
    //       xtype: "WSA322_VW",
    //       columns: [],
    //     },
    //   ],
    // });
    // win.show();
    // win.down("commonToolbar2").setHidden(true);
    // win.down("#btn_Move_WSA311").setHidden(true);
    // win.down("#btn_Move_WCS503").setHidden(true);

    // // 'CNT' 컬럼을 히든시킨다
    // win.down("#gridOrderList").columnManager.getHeaderByDataIndex("CNT").setHidden(true);
    // // 'DIVIDED' 컬럼을 히든시킨다
    // win.down("#gridOrderList").columnManager.getHeaderByDataIndex("DIVIDED").setHidden(true);

    // win.down("#gridOrderList").on("itemdblclick", function (view, record, item, index, e, eOpts) {
    //   var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];
    //   for (i = 0; i < store.getCount(); i++) {
    //     var rec = store.getAt(i);
    //     rec.set("T_ORDER_NO", record.get("ORDER_NO"));
    //     rec.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
    //     rec.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
    //     rec.set("T_ITEM_CODE", record.get("ITEM_CODE"));
    //     rec.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
    //   }

    //   win.close();
    // });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Menu_Click()
   * 내용설명 : 요청일 적용
   *-------------------------------------------------------------------------*/
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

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

    var search1 = me.getView().down("#txtReqNo").getValue(),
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

    me.getView().down("#txtReqNo").setValue("");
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_CopyMaterial()
   * 내용설명 : 선택품목 다른이름으로 저장
   *-------------------------------------------------------------------------*/
  onBtn_CopyMaterial: function (btn) {
    var me = this;

    var store = me.getView().down("#ReqDetailList").getStore();
    me.getView().down("#form_Main").reset(); // 세부정보 폼 초기화
    me.onSetCombo_01();
    me.getView().down("#regReqDate").setValue(getServerDate());
    me.getView().down("#dtDeliveryDate").setValue(getServerDate());
    me.getView().down("#regReqEmpName").setValue(gBaseName); // 세부정보 폼 초기화
    me.getView().down("#regReqEmpCode").setValue(gUserId); // 세부정보 폼 초기화
    me.getView().down("#regReqDeptName").setValue(gDeptName); // 세부정보 폼 초기화
    me.getView().down("#regReqDeptCode").setValue(gDeptCode); // 세부정보 폼 초기화
    me.getView().down("#regReqNo").setValue("");
    me.getView().down("#regPlantName").setValue(gPlantName);
    me.getView().down("#regPlantCode").setValue(gPlantCode);

    for (var i = 0; i < store.getCount(); i++) {
      rec = store.getAt(i);
      rec.set("PURCHASE_QTY", 0);
      rec.set("DELIVERY_DATE", getServerDate());
    }

    showToast(replaceLocale("알림"), replaceLocale("[저장] 버튼을 눌러 다른이름으로 저장을 완료하시기 바랍니다."));
    // store.each(function (record) {
    //   if (!record.get('SELECT')) {
    //     store.remove(record);
    //   } else {
    //   }
    // });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가 도움창
   *-------------------------------------------------------------------------*/
  onBtn_AddMaterial: function (btn) {
    var me = this;

    if (me.getView().down("#regReqNo").getValue() != "") {
      showToast(replaceLocale(TITLE_INFO), "[신규] 버튼을 누른후 작업을 진행하시 바랍니다.");
      return;
    }

    var win;

    if (!win) {
      win = Ext.create("iPlusERP.view.common.window.AddMaterial");
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down("#ReqDetailList");
      win.getController().pParam1 = "";
      win.getController().pParam2 = "";

      // 하단 바(footer toolbar) 가져오기
      var bbar = win.down("toolbar[dock='bottom']");
      if (bbar) {
        // "적용" 버튼의 인덱스 찾기
        var applyBtn = bbar.down("#btn_Apply");
        if (applyBtn) {
          var index = bbar.items.indexOf(applyBtn);
          bbar.insert(index + 1, {
            xtype: "button",
            text: "조회",
            // iconCls: "x-fa fa-search",
            handler: function () {
              win.getController().onView();
            },
          });
        }
      }
    }
    win.show();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetMultiMaterial()
   * 내용설명 : 품목 세팅
   *-------------------------------------------------------------------------*/
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    var store = me.getView().down("#ReqDetailList").getStore();
    var MaterialNames = "";
    var NowDate = Ext.util.Format.date(me.getView().down("#regReqDate").getValue(), "Ymd");

    pStore.each(function (record, index) {
      record.set("FACTORY_CODE", gFactoryCode);
      record.set("MATERIAL_CODE", record.get("MATERIAL_CODE"));
      record.set("MATERIAL_FLAG", record.get("MATERIAL_FLAG"));
      record.set("MATERIAL_SPEC", record.get("MATERIAL_SPEC"));
      record.set("UNIT_NAME", record.get("UNIT_NAME"));
      record.set("LEAD_TIME", record.get("LEAD_TIME"));
      record.set("LOCATION", record.get("LOCATION"));
      record.set("DELIVERY_DATE", me.getView().down("#dtDeliveryDate").getValue());
      record.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
      record.set("USE_NAME", me.getView().down("#txtUseName").getValue());
      record.set("DELETE_FLAG", "0");
      record.set("SAVE_TIME_STOCK_QTY", 0);
      record.set("PURCHASE_SEQNO", 0);
      record.set("ESTIMATE_COMPANY", "");
      record.set("REFERENCE", "");
      record.set("PURCHASE_QTY", 0);
      record.set("REQ_QTY", 0);
      record.set("EMERGENCY_FLAG", false);
      record.set("CHECK_FLAG", false);
      record.set("DRAWING_NO", "");
      record.set("T_ORDER_NO", "");
      record.set("T_ORDER_HISTNO", 0);
      record.set("T_ORDER_SEQNO", 0);

      Ext.Ajax.request({
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
        async: false,
        params: {
          FACTORY_CODE: gFactoryCode,
          NOW_DATE: NowDate,
          MATERIAL_CODE: record.get("MATERIAL_CODE"),
          // PLANT_CODE: record.get("PLANT_CODE")
          PLANT_CODE: ""
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);
          if (Number(obj.length) > 0) {
            record.set("SAVE_TIME_STOCK_QTY", Number(obj[0].NOW_QTY));
          }
        },
        failure: function () {
          Ext.Msg.alert(
            "알림",
            "재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
          );
          return;
        },
      });
      record.commit();
      store.add(record);
    });
    //=====================================================
    //고객사 요청에 의해 수적처리
    //2025-05-12
    //=====================================================
    // pStore.each(function (record, index) {
    //   //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
    //   var cnt = 0;

    //   for (var i = 0; i < store.getCount(); i++) {
    //     var Drecord = store.getAt(i);

    //     if (Drecord.get("MATERIAL_CODE") == record.get("MATERIAL_CODE")) {
    //       if (MaterialNames == "") {
    //         MaterialNames = record.get("MATERIAL_NAME");
    //       } else {
    //         MaterialNames = MaterialNames + "," + record.get("MATERIAL_NAME");
    //       }
    //       cnt = cnt + 1;
    //     }
    //   }
    //   //같은제품이 존재하지 않는 경우에만 레코드 add
    //   if (cnt == 0) {
    //     record.set("FACTORY_CODE", gFactoryCode);
    //     record.set("MATERIAL_CODE", record.get("MATERIAL_CODE"));
    //     record.set("MATERIAL_FLAG", record.get("MATERIAL_FLAG"));
    //     record.set("MATERIAL_SPEC", record.get("MATERIAL_SPEC"));
    //     record.set("UNIT_NAME", record.get("UNIT_NAME"));
    //     record.set("LEAD_TIME", record.get("LEAD_TIME"));
    //     record.set("LOCATION", record.get("LOCATION"));
    //     record.set("DELIVERY_DATE", me.getView().down("#dtDeliveryDate").getValue());
    //     record.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
    //     record.set("USE_NAME", me.getView().down("#txtUseName").getValue());
    //     record.set("DELETE_FLAG", "0");
    //     record.set("SAVE_TIME_STOCK_QTY", 0);
    //     record.set("PURCHASE_SEQNO", 0);
    //     record.set("ESTIMATE_COMPANY", "");
    //     record.set("REFERENCE", "");
    //     record.set("PURCHASE_QTY", 0);
    //     record.set("REQ_QTY", 0);
    //     record.set("EMERGENCY_FLAG", false);
    //     record.set("CHECK_FLAG", false);
    //     record.set("DRAWING_NO", "");
    //     record.set("T_ORDER_NO", "");
    //     record.set("T_ORDER_HISTNO", 0);
    //     record.set("T_ORDER_SEQNO", 0);
    //     Ext.Ajax.request({
    //       url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
    //       async: false,
    //       params: {
    //         FACTORY_CODE: gFactoryCode,
    //         NOW_DATE: NowDate,
    //         MATERIAL_CODE: record.get("MATERIAL_CODE"),
    //       },
    //       success: function (response) {
    //         var obj = JSON.parse(response.responseText);
    //         if (Number(obj.length) > 0) {
    //           record.set("SAVE_TIME_STOCK_QTY", Number(obj[0].NOW_QTY));
    //         }
    //       },
    //       failure: function () {
    //         Ext.Msg.alert(
    //           "알림",
    //           "재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
    //         );
    //         return;
    //       },
    //     });
    //     record.commit();
    //     store.add(record);
    //   }
    // });
    //=====================================================
    //복수 선택된 제품에 대한 알람
    //2025-05-12
    //=====================================================
    // if (MaterialNames != "") {
    //   //			showToast('알림','선택제품 중 기존에 추가한 ' +cnt+'개의 제품이 있습니다.기존제품은 추가되지 않습니다');
    //   showToast("알림", "선택제품 중 [" + MaterialNames + "]제품은 이미 추가되어있습니다.");
    // }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 : 도움창 실행
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;
    if (c.itemId == "col_useName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "col_tOderNo") {
      var win = Ext.create("Ext.window.Window", {
        title: "수주/생산No 조회",
        width: "80%",
        height: "80%",
        closeToolText: "닫기",
        layout: "fit",
        modal: true,
        resizable: false,
        scrollable: true,
        monitorResize: true,
        items: [
          {
            xtype: "WSA322_VW",
            columns: [],
          },
        ],
      });
      win.show();
      win.down("commonToolbar2").setHidden(true);
      win.down("#btn_Move_WSA311").setHidden(true);
      win.down("#btn_Move_WCS503").setHidden(true);

      // 'CNT' 컬럼을 히든시킨다
      win.down("#gridOrderList").columnManager.getHeaderByDataIndex("CNT").setHidden(true);
      // 'DIVIDED' 컬럼을 히든시킨다
      win.down("#gridOrderList").columnManager.getHeaderByDataIndex("DIVIDED").setHidden(true);

      win.down("#gridOrderList").on("itemdblclick", function (view, record, item, index, e, eOpts) {
        var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];
        sm.set("T_ORDER_NO", record.get("ORDER_NO"));
        sm.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
        sm.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
        sm.set("T_ITEM_CODE", record.get("ITEM_CODE"));
        sm.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
        win.close();
      });
    } else if (c.itemId == "regReqEmpName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmHR107_Window");
        win.getController().onSetView(me, c, "");
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "regReqDeptName") {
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
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetValue()
   * 내용설명 : 공통코드 받는 방식
   *-------------------------------------------------------------------------*/
  onSetValue: function (ct, rec, Code, Location) {
    var me = this;

    switch (Location.itemId) {
      case "col_useName":
        var sm = me.getView().down("#ReqDetailList").getSelectionModel().getSelection()[0];
        sm.set("USE_CODE", rec.get("CODE_ID"));
        sm.set("USE_NAME", rec.get("CODE_NAME"));
        break;
      case "txtUseName":
        me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME"));
        me.getView().down("#txtUseCode").setValue(rec.get("CODE_ID"));

        // var detailStore = me.getView().down("#ReqDetailList").getStore();
        // for (var i = 0; i < detailStore.getCount(); i++) {
        //   var record = detailStore.getAt(i);
        //   record.set("USE_CODE", rec.get("CODE_ID"));
        //   record.set("USE_NAME", rec.get("CODE_NAME"));
        // }
        break;
    }
    ct.getView().close();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetAddrDept()
   * 내용설명 : 요청부서 세팅
   *-------------------------------------------------------------------------*/
  onSetAddrDept: function (cfield, cName, deptCode, deptName) {
    var me = this;

    var form = cfield.up("form").getForm();

    if (cfield.name == "Department_Name") {
      form.findField("REQ_DEPT_CODE").setValue(deptCode);
      form.findField("Department_Name").setValue(deptName);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetAddrMan()
   * 내용설명 : 등록자 세팅
   *-------------------------------------------------------------------------*/
  onSetAddrMan: function (field, cName, empCode, empName) {
    var me = this;

    var form = field.up("form").getForm();

    if (field.name == "REQ_EMP_NAME") {
      form.findField("REQ_EMP_CODE").setValue(empCode);
      form.findField("REQ_EMP_NAME").setValue(empName);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyDown()
   * 내용설명 : 키를 누를 시 작동
   *-------------------------------------------------------------------------*/
  onKeyDown: function (textfield, event, options) {
    var me = this;

    switch (textfield.name) {
      case "REQ_EMP_NAME": {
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
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 : 선택하여 일괄삭제
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;
    var isThare = false;
    var isThare_01 = false;

    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();
    var grid_Main = me.getView().down("#ReqMainList");
    var store_Main = grid.getStore();
    var form = me.getView().down("#form_Main").getForm();

    isThere = false;
    isThare_01 = false;
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        isThere = true;
      }
      if (Number(record.get("PURCHASE_QTY")) <= 0) {
        isThare_01 = true;
        return;
      }
    });

    if (isThere && !isThare_01) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }
    if (!isThere && !isThare_01) {
      Ext.Msg.alert("알림", "구매확정되어 취소할 수 없습니다.");
      return;
    }
    if (isThere && isThare_01) {
      //삭제가능
    }
    if (!isThere && isThare_01) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }
    Ext.MessageBox.show({
      title: "알림",
      msg: "정말로 삭제하시겠습니까?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          if (me.getView().down("#regReqNo").getValue() != "") {
            me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
            Ext.Ajax.request({
              method: "POST",
              url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA103_IUD",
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
                me.onView();
              },
              failure: function () {
                me.getView().getEl().unmask();
              },
            });
          } else {
            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);
              if (rec.get("CHECK_FLAG")) {
                store.remove(rec);
              }
            }
          }
        }
      },
    });

    // Ext.MessageBox.show({
    //   title: '알림',
    //   msg: '삭제 하시겠습니까?',
    //   buttons: Ext.Msg.YESNO,
    //   icon: Ext.MessageBox.INFO,
    //   buttonText: {
    //     yes: '예(Y)',
    //     no: '아니요(N)',
    //   },
    //   fn: function (btn) {
    //     if (btn == 'yes') {
    //       //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    //       store.each(function (record) {
    //         if (record.get('CHECK_FLAG')) {
    //           record.set('EMPLOYEE_NO', gUserId);
    //           record.set('IUD', 'D');
    //           record.set('OPMAN_CODE', gUserId);
    //           store.remove(record);
    //         }
    //       });
    //       store.sync({
    //         params: {
    //           IRU: 'D',
    //         },
    //         success: function () {
    //           me.onView_Main(store);
    //           return;
    //         },
    //         callback: function () {
    //           return;
    //         },
    //       });
    //     }
    //   },
    // });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRowRemove()
   * 내용설명 : 개별삭제
   *-------------------------------------------------------------------------*/
  onRowRemove: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    var grid_Material = me.getView().down("#ReqDetailList");
    var data = grid_Material.getSelectionModel().getSelection()[0];

    if (Number(data.get("PURCHASE_QTY")) != 0) {
      showToast("알림", "구매확정건은 삭제할 수 없습니다.");
      return;
    }
    if (sm) {
      sm.set("EMPLOYEE_NO", gUserId);
      sm.set("IUD", "D");
      store.remove(sm);
    }

    Ext.Msg.alert(
      "알림",
      "선택하신 구매요청등록 내역을 제거하였습니다.<br>변경사항을 반영하려면 [출하처리 저장]버튼을 클릭하여 저장하세요."
    );
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onPrint()
   * 내용설명 : 인쇄
   *-------------------------------------------------------------------------*/
  onPrint: function (btn) {
    var me = this;

    var grid = me.getView().down("#ReqMainList");
    var store = grid.getStore();

    var reqNoList = "";
    store.each(function (record) {
      if (record.get("PRINT_FLAG")) {
        reqNoList += record.get("PURCHASE_REQ_NO") + ",";
      }
    });

    if (reqNoList == "") {
      showToast("알림", "출력대상이 없습니다.");
      return;
    }

    var url = Ext.manifest.reportUrl + "MA/WMA100/WMA103_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA103");
    form.action = url;
    form.target = "viewer";
    form.method = "post";
    form.FACTORY_CODE.value = me.getView().down("#combo_02").getValue(); //회사코드
    form.FACTORY_NAME.value = me.getView().down("#combo_02").getDisplayValue(); //회사이름
    form.REQ_NO_LIST.value = reqNoList;

    form.submit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();
    var regReqNo = me.getView().down("#regReqNo").getValue();
    var reqDate = me.getView().down("#regReqDate").getValue();
    // 그리드 유효성 체크!
    if (!me.onCheckTMA103M() || !me.onCheckTMA103D()) {
      return;
    }

    me.getView().down("#regReqNo").setValue(regReqNo);

    me.rSelect = 0;

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA103_IUD",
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
        me.onView2(obj.PURCHASE_REQ_NO, reqDate);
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
    var REQ_DATE = Ext.util.Format.date(values.REQ_DATE, "Ymd");
    var RegplantCode = gPlantCode;
    var REQ_EMP_CODE = me.getView().down("#regReqEmpCode").getValue();
    var REQ_DEPT_CODE = me.getView().down("#regReqDeptCode").getValue();

    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.OPMAN_CODE = gUserId;
    record.REQ_EMP_CODE = REQ_EMP_CODE;
    record.REQ_DEPT_CODE = REQ_DEPT_CODE;
    record.PLANT_CODE = RegplantCode;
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

    var grid = me.getView().down("#ReqDetailList");
    var store = grid.getStore();

    var REQ_DATE = Ext.util.Format.date(values.REQ_DATE, "Ymd");
    var RegplantCode = gPlantCode;
    var REQ_EMP_CODE = me.getView().down("#regReqEmpCode").getValue();
    var REQ_DEPT_CODE = me.getView().down("#regReqDeptCode").getValue();
    var PURCHASE_REQ_NO = me.getView().down("#regReqNo").getValue();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.data.DELIVERY_DATE = Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd");
        record.set("PURCHASE_REQ_NO", PURCHASE_REQ_NO);
        record.set("REQ_DATE", REQ_DATE);
        record.set("PLANT_CODE", RegplantCode);

        record.set("OPMAN_CODE3", gUserId);
        record.set("OPMAN_CODE", gUserId);
        items.push(record.data);

        record.set("IRU", record.get("CHECK_FLAG") ? "D" : "IU");
      }
    }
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
    var REQ_DATE = me.getView().down("#regReqDate").getValue();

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
    var REQ_DATE = me.getView().down("#regReqDate").getValue();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("DELIVERY_DATE") < REQ_DATE) {
        showToast("알림", "요청납기일이 작성일보다 이전입니다.");
        return;
      }

      if (record.get("DELIVERY_DATE") == "") {
        return;
      }

      if (record.get("REQ_QTY") == 0) {
        showToast("알림", "요청수량은 필수입력 항목입니다.");
        return;
      }

      if (record.get("USE_CODE") == "") {
        return;
      }
      if (record.get("T_ORDER_NO") == "" || !record.get("T_ORDER_NO")) {
        showToast("알림", "수주/생산No를 입력하시기 바랍니다.");
        return;
      }
    }

    return isThere;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckTMA103D()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onCheckTMA103D_01: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down("#ReqDetailList");
    const store = grid.getStore();
    var REQ_DATE = me.getView().down("#regReqDate").getValue();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    // if (modifiedRecords.length == 0 && removedRecords.length == 0) {
    //   Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
    //   return;
    // }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("DELIVERY_DATE") < REQ_DATE) {
        showToast("알림", "요청납기일이 작성일보다 이전입니다.");
        return;
      }

      if (record.get("DELIVERY_DATE") == "") {
        return;
      }

      if (record.get("REQ_QTY") == 0) {
        showToast("알림", "요청수량은 필수입력 항목입니다.");
        return;
      }

      if (record.get("USE_CODE") == "") {
        return;
      }
      // if (record.get("T_ORDER_NO") == "") {
      //   showToast("알림", "수주/생산No를 입력하시기 바랍니다.");
      //   return;
      // }
    }

    return isThere;
  },
});
