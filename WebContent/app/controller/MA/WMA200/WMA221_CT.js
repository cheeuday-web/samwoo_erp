Ext.define("iPlusERP.controller.MA.WMA200.WMA221_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA221_CT",
  rSelect: 0,
  rRecord: false,
  isThere: true,

  init: function () {
    this.control({
      WMA221_VW: {
        //					beforeclose: this.onBeforeClose
      },

      "WMA221_VW textfield ": {
        keyup: this.onKeyUp,
      },
      "WMA221_VW fieldset textfield": {
        //					keypress : this.onKeyUp,
        change: this.onChange,
      },
      "WMA221_VW button": {
        click: this.onBtnClick,
      },
      "WMA221_VW #grid_01": {
        select: this.onSelect,
      },
    });

    this.onInit();
  },
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    console.log(btn.itemId);
    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 발주일 적용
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
      case "btn_Move_WMA202": {
        me.onBtn_Move_WMA202(btn); // 수주등록으로 이동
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

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "발주일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText(btn, "납기일", menu);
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

      if (btn.itemId == "btn_SearchDate03" || btn.itemId == "btn_SearchDate04") {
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
      search2 = me.getView().down("#searchOrderNo").getValue(),
      search3 = me.getView().down("#searchPurchaseReqNo").getValue(),
      search4 = me.getView().down("#searchPurchaseReqName").getValue();

    if (search1 || search2 || search3 || search4) {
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
    me.getView().down("#searchOrderNo").setValue("");
    me.getView().down("#searchPurchaseReqNo").setValue("");
    me.getView().down("#searchPurchaseReqName").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OptionField()
   * 내용설명 : 사업장 적용
   *-------------------------------------------------------------------------*/
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboFactory").getValue();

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

    me.getView().down("#cboFactory").setValue(gPlantCode);
  },

  onBtn_Move_WMA202: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "발주내역을 선택하세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA202_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA202_VW", "발주등록");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
    });
  },

  onKeyUp: function (field, event, eOpts) {
    var me = this;
    console.log();
    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "tfCustName":
          var win;
          if (!win) {
            win = Ext.create("iPlusERP.view.common.window.AddCustomer");
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
            win.getController().onSetSearchName(field.getValue());
            win.getController().pSingleFlag = true; //체크박스 추가
            win.getController().onView();
          }
          win.show();

          break;
        case "searchItem":
        case "searchPurchaseReqName":
        case "searchPurchaseReqNo":
          var win;
          me.onView();

          break;
      }
    }
  },

  onSetCbo_VatFlag: function () {
    var me = this;
    var store = this.getViewModel().getStore("cbostore_VatFlag");
    store.load({
      params: {
        CODE_ID1: "537",
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },
  onSetCbo_VatGbn: function () {
    var me = this;

    var store = this.getViewModel().getStore("cbostore_VatGbn");
    store.load({
      params: {
        CODE_ID1: "531",
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onExcel()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onExcel: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var val = getServerDateSync();
    var sDuymd = Ext.util.Format.date(val, "Ymd");

    console.log(sDuymd);
    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        title: "발주현황_" + sDuymd,
        fileName: sDuymd + "_발주현황.xlsx",
        includeSummary: true,
      });
    } else {
      showToast("알림", "조회된 내용이 없습니다.");
      return;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_VATFlag()
   * 내용설명 : 부가세 구분
   *-------------------------------------------------------------------------*/
  onRenderer_VATFlag: function (value, meta, rec) {
    var me = this;

    var store = this.getViewModel().getStore("cbostore_VatFlag");
    var record = store.findRecord("CODE_ID2", value);
    if (record) {
      value = record.get("CODE_NAME_FULL");
    }

    if (value == null || value == "null") {
      value = "";
    }
    return value;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_VATGbn()
   * 내용설명 : 부가세 포함구분
   *-------------------------------------------------------------------------*/
  onRenderer_VATGbn: function (value, meta, rec) {
    //결제조건 스프레드 콤보 설정.
    var me = this;

    var store = this.getViewModel().getStore("cbostore_VatGbn");
    var record = store.findRecord("CODE_ID2", value);
    if (record) {
      value = record.get("CODE_NAME_FULL");
    }

    if (value == null || value == "null") {
      value = "";
    }
    return value;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var grid = checkcolumn.view;
    grid.getSelectionModel().select(rowIndex);
    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (sm.get("INPUT_FLAG") == "1") {
      console.log("INPUT_FLAG true");
      showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
      return false;
    } else if (sm.get("INSPECT_FLAG") == "1") {
      showToast("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
      return false;
    } else {
      return true;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];

    console.log("onBeforeEdit");
    console.log(sm.get("INPUT_FLAG"));

    if (sm.get("INPUT_FLAG") == "1") {
      console.log("INPUT_FLAG true");
      showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
      return false;
    } else if (sm.get("INSPECT_FLAG") == "1") {
      showToast("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
      return false;
    } else {
      return true;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit(obj)
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSetCombo_Factory();
    me.onSetCbo_VatFlag();
    me.onSetCbo_VatGbn();
    //		me.onSetCombo_FakeRegType();
    //		me.getView().down('#tfCustChargeName').setValue(gBaseName);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew(obj)
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore("cboStore_Factory");
    console.log(gFactoryCode);
    store.load({
      params: {
        CODE_ID1: "301", // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboFactory").setValue("000001");
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == "tfCustName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
        win.getController().onSetSearchName(field.getValue());
        win.getController().pSingleFlag = true; //체크박스 추가
        win.getController().onView();
      }
      win.show();
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_CUSTOMER: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;
    console.log(location.xtype);
    if (location.xtype == "textfield") {
      me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = this.getViewModel().getStore("store_01");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItem").getValue();
    var ORDER_FRDATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var ORDER_TODATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var DELIVERY_FRDATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var DELIVERY_TODATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var CUSTOMER_CODE = me.getView().down("#tfCustCode").getValue();
    var OPMAN_CODE = gUserId;
    var OUTPUT_REQ_NO = me.getView().down("#searchPurchaseReqNo").getValue();
    var OUTPUT_REQ_NAME = me.getView().down("#searchPurchaseReqName").getValue();
    var ORDER_NO = me.getView().down("#searchOrderNo").getValue();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        ORDER_FRDATE: ORDER_FRDATE,
        ORDER_TODATE: ORDER_TODATE,
        DELIVERY_FRDATE: DELIVERY_FRDATE,
        DELIVERY_TODATE: DELIVERY_TODATE,
        CUSTOMER_CODE: CUSTOMER_CODE,
        OPMAN_CODE: gUserId,
        OUTPUT_REQ_NO: OUTPUT_REQ_NO,
        OUTPUT_REQ_NAME: OUTPUT_REQ_NAME,
        ORDER_NO: ORDER_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            console.log("자료없음");
            return;
          } else {
            console.log("성공");
          }
        } else {
          console.log("조회실패");
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;
    console.log(context.grid.itemId);

    if (context.grid.itemId == "grid_01") {
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRegCheck()
   * 내용설명 : 저장시 유효성 검사
   *-------------------------------------------------------------------------*/
  onRegCheck: function (grid) {
    //유효성 검사
    var me = this;
    var chkCnt = 0;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        chkCnt++;
      }
      // if (record.get("CLOSING_FLAG") == "1") {
      //   chkCnt++;
      // }
    }

    if (chkCnt == 0) {
      isThere = false;
      Ext.Msg.alert("알림", "처리할 입고대기 마감건을 선택하여 주십시요.");
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    //유효성검사
    isThere = true;
    me.onRegCheck(grid);
    if (!isThere) {
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "IU");
      }
    }

    store.sync({
      success: function () {
        showToast("알림", "저장이 완료 되었습니다");
        console.log("store.sync");
        return;
      },
      callback: function () {
        store.reload();
        return;
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    isThere = false;
    store.each(function (record) {
      if (record.get("DELETE")) {
        isThere = true;
        return;
      }
    });

    if (!isThere) {
      showToast("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    store.each(function (record) {
      if (record.get("DELETE")) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "D");

        store.remove(record);
      }
    });

    store.sync({
      params: {
        IRU: "D",
      },
      success: function () {
        showToast("알림", "삭제가 완료 되었습니다.");
        return;
      },
      callback: function () {
        store.reload();
        return;
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRowCopy()
   * 내용설명 : 분할
   *-------------------------------------------------------------------------*/
  onRowCopy: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var data = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    //		var form = me.getView().down('#form_Main').getForm();

    var grid_Material = me.getView().down("#grid_01");
    var sm = grid_Material.getSelectionModel().getSelection()[0];

    //		if (Number(data.get('REVISION_SEQ')) != Number(sm.get('REVISION_SEQ'))) {
    //			return;
    //		}
    var record = {
      //조회쿼리 기준으로 세팅함.
      FACTORY_CODE: sm.get("FACTORY_CODE"),
      ORDER_NO: sm.get("ORDER_NO"),
      ORDER_SEQNO: sm.get("ORDER_SEQNO"),
      CUSTOMER_CODE: sm.get("CUSTOMER_CODE"),
      ORDER_DATE: sm.get("ORDER_DATE"),
      ORDER_EMP_NAME: sm.get("ORDER_EMP_NAME"),
      STATUS_GBN: sm.get("STATUS_GBN"),
      CUSTOMER_NAME: sm.get("CUSTOMER_NAME"),
      MATERIAL_CODE: sm.get("MATERIAL_CODE"),
      MATERIAL_NAME: sm.get("MATERIAL_NAME"),
      MATERIAL_SPEC: sm.get("MATERIAL_SPEC"),
      MANUFACTORY: sm.get("MANUFACTORY"),
      PART_NO: sm.get("PART_NO"),
      LOT_FLAG: sm.get("LOT_FLAG"),
      UNIT_NAME: sm.get("UNIT_NAME"),
      ORDER_QTY: sm.get("ORDER_QTY"),
      UNIT_QTY: sm.get("UNIT_QTY"),
      DELIVERY_DATE: sm.get("DELIVERY_DATE"),
      FAKE_INPUT_QTY: Number(sm.get("FAKE_INPUT_QTY")) / 2,
      FAKE_INPUT_UPRICE: sm.get("FAKE_INPUT_UPRICE"),
      FAKE_INPUT_AMOUNT: Number(sm.get("FAKE_INPUT_AMOUNT")) / 2,
      ORDER_UPRICE: sm.get("ORDER_UPRICE"),
      ORDER_AMOUNT: sm.get("ORDER_AMOUNT"),
      WAREHOUSE_CODE: sm.get("WAREHOUSE_CODE"),
      WAREHOUSE_NAME: sm.get("WAREHOUSE_NAME"),
      USE_CODE: sm.get("USE_CODE"),
      USE_NAME: sm.get("USE_NAME"),
      ACDFNM: sm.get("ACDFNM"),
      T_ORDER_NO: sm.get("T_ORDER_NO"),
      T_ORDER_HISTNO: sm.get("T_ORDER_HISTNO"),
      T_ORDER_SEQNO: sm.get("T_ORDER_SEQNO"),
      T_ORDER_ORIGIN_FLAG: sm.get("T_ORDER_ORIGIN_FLAG"),
      T_ITEM_CODE: sm.get("T_ITEM_CODE"),
      T_ITEM_NAME: sm.get("T_ITEM_NAME"),
      CF_FLAG: sm.get("CF_FLAG"),
      DRAWING_NO: sm.get("DRAWING_NO"),
      ADV_PAY: sm.get("ADV_PAY"),
      PLANT_CODE: sm.get("PLANT_CODE"),
      PLANT_NAME: sm.get("PLANT_NAME"),
      PURCHASE_REQ_NO: sm.get("PURCHASE_REQ_NO"),
      NGD_QTY: sm.get("NGD_QTY"),
      OUT_MAT_CNT: sm.get("OUT_MAT_CNT"),
      INSPECTFLAG: sm.get("INSPECTFLAG"),
      CURRENCY_CODE: sm.get("CURRENCY_CODE"),
      CURRENCY_RATE: sm.get("CURRENCY_RATE"),
      CODE_NAME_FULL: sm.get("CODE_NAME_FULL"),
      ORDER_FUPRICE: sm.get("ORDER_FUPRICE"),
      REMARK: sm.get("REMARK"),
      FAKE_INPUT_NO: sm.get("FAKE_INPUT_NO"),
      FAKE_INPUT_SEQNO: sm.get("FAKE_INPUT_SEQNO"),
      FAKE_FLAG: sm.get("FAKE_FLAG"),
      INSPECT_CONF_FLAG: sm.get("INSPECT_CONF_FLAG"),
      INPUT_FLAG: sm.get("INPUT_FLAG"),

      EXPIRE_DATE: sm.get("EXPIRE_DATE"),
      MANUFACTURE_DATE: sm.get("MANUFACTURE_DATE"),
      SYSTEM_LOT_NO: "",
      VIEW_LOT_NO: "",
    };

    store.insert(rowIndex + 1, record);

    //		onCellEditFocus2(rowIndex+1, 6, grid.ownerGrid);

    //		store.each(function(record, index) {
    //
    //			record.set('OPMAN_CODE', gUserId);
    //			record.set('IUD', 'IU');
    //
    //		});
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function (field) {
    var me = this;

    var grid = field.up("grid");

    switch (field.itemId) {
      case "tfCustName": {
        field.setValue("");
        me.getView().down("#tfCustName").setValue("");
        me.getView().down("#tfCustName").setCodeValue("");
        me.getView().down("#tfCustCode").setValue("");
        field.getTrigger("clear").hide();

        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case "tfCustName": {
        if (value.length > 0) {
          field.getTrigger("search").hide();
          // field.getTrigger("clear").show();
        } else {
          field.getTrigger("search").show();
          // field.getTrigger("clear").hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRemove_FieldValue()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRemove_FieldValue: function (field) {
    var me = this;

    if (field.itemId == "tfCustName") {
      me.getView().down("#tfCustCode").setValue("");
      me.getView().down("#tfCustName").setValue("");
      me.getView().down("#tfCustName").setCodeValue("");
    }
    field.setValue("");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onPrint()
   * 내용설명 : 출력물인쇄
   *-------------------------------------------------------------------------*/
  onPrint: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    var url = reportUrl + "MA/WMA200/WMA213_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA213");
    form.action = url;
    form.target = "viewer";
    form.method = "post";

    console.log(Ext.util.Format.date(me.getView().down("#dtFromdate").getValue(), "Ymd"));
    console.log(Ext.util.Format.date(me.getView().down("#dtTodate").getValue(), "Ymd"));

    form.FACTORY_CODE.value = gFactoryCode;
    form.SEARCH_ITEM_NAME.value = me.getView().down("#tf_Search").getValue();
    form.FROM_DATE.value = Ext.util.Format.date(me.getView().down("#dtFromdate").getValue(), "Ymd");
    form.TO_DATE.value = Ext.util.Format.date(me.getView().down("#dtTodate").getValue(), "Ymd");
    form.CUSTOMER_CODE.value = me.getView().down("#tfCustCode").getValue();
    form.EMPLOYEE_NO.value = gUserId;

    form.submit();
  },
  onSetSingleCustomer: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;
    console.log(location.xtype);
    if (location.xtype == "textfield") {
      me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
      me.getView().down("#tfCustName").setCodeValue(record.get("CUSTOMER_CODE").trim());
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },
});
