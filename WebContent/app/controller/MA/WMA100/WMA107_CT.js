Ext.define("iPlusERP.controller.MA.WMA100.WMA107_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA107_CT",
  rSelect: 0,
  isThere: true,

  init: function () {
    this.control({
      "WMA107_VW fieldset textfield": {
        keydown: this.onKeyDown,
        change: this.onChange,
      },
      "WMA107_VW button": {
        click: "onBtnClick",
      },
    });

    this.onInit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 : 버튼 기능
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_AddMaterial": {
        me.onBtn_AddMaterial(btn); // 품목 추가
        break;
      }
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 구매요청일 적용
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

    var search1 = me.getView().down("#tfCustName").getValue(),
      search2 = me.getView().down("#tf_Search").getValue();

    if (search1 || search2) {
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

    me.getView().down("#tfCustName").setValue("");
    me.getView().down("#tf_Search").setValue("");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyDown()
   * 내용설명 : 키 누를시
   *-------------------------------------------------------------------------*/
  onKeyDown: function (textfield, event, options) {
    var me = this;
    switch (textfield.itemId) {
      case "tf_Search":
        if (event.getKey() == event.ENTER) {
          this.onView();
        }
        break;
      case "tfCustName":
        if (event.getKey() == event.ENTER) {
          var win;
          if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = textfield; // field(=textfield전체)를
            // 위치를
            // win창에
            // 보내기
            win.getController().pParam1 = textfield.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
          }
          win.show();
        }
        break;
    }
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
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_LabelPrint: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (sm.get("FAKE_INPUT_NO") == "") {
      showToast("알림", "가입고 저장후, 출력할 수 있습니다.");
      return;
    }

    var url = reportUrl + "MA/WMA300/WMA301_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA301");
    form.action = url;
    form.target = "viewer";
    form.method = "post";

    console.log(sm);
    form.FACTORY_CODE.value = gFactoryCode;
    form.FAKE_INPUT_NO.value = sm.get("FAKE_INPUT_NO");
    form.OPMAN_CODE.value = gUserId;

    form.submit();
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
    me.onSet_cboStore_Plant();
  },

  onSet_cboStore_Plant: function () {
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
          me.getView().down("#cboPlant").setStore(store);
          // me.getView().down("#cboPlant").setValue(store.getAt(0));
          me.getView().down("#cboPlant").setValue(["001", "002", "003"]);
        }
      },
    });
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
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "301", // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboFactory").setValue(records[0].get("CODE_ID"));
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_FakeRegType: function () {
    var me = this;

    var store = this.getViewModel().getStore("cboStore_FakeRegType");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "126",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboFakeRegType").setValue(records[0].get("CODE_ID2"));
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function (field, value) {
    var me = this;
    console.log("asdfasdfasdf");
    switch (field.itemId) {
      case "tfCustName": {
        if (value.length > 0) {
          field.getTrigger("search").hide();
        } else {
          field.getTrigger("search").show();

          me.onRemove_FieldValue(field);
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    console.log(c.itemId);

    if (c.itemId == "tfCustName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를
        // 위치를 win창에
        // 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSetSingleCustomer: function (location, record) {
    var me = this;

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
   * 이벤트명 : onExcel()
   * 내용설명 : 엑셀 기능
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
        title: "입고현황_" + sDuymd,
        fileName: sDuymd + "_입고현황.xlsx",
        includeSummary: true,
      });
    } else {
      showToast("알림", "조회된 내용이 없습니다.");
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    console.log("조회시작");
    var grid = me.getView().down("#grid_01");
    var store = this.getViewModel().getStore("store_01");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var MATERIAL_NAME = me.getView().down("#tf_Search").getValue();
    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var CUSTOMER_CODE = me.getView().down("#tfCustCode").getValue();
    var OPMAN_CODE = gUserId;
    var PLANT_CODE = me.getView().down("#cboPlant").getValue().toString();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        CUSTOMER_CODE: CUSTOMER_CODE,
        OPMAN_CODE: gUserId,
        PLANT_CODE: PLANT_CODE,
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
      console.log("aaa : " + context.record.get("INSPECT_CONF_FLAG"));
      console.log("bbb : " + context.record.get("INSPECT_FLAG"));
      if (context.record.get("INSPECT_FLAG") == false && context.record.get("INSPECT_CONF_FLAG") == false) {
        if (context.field == "FAKE_INPUT_QTY" || context.field == "FAKE_INPUT_UPRICE") {
          var qty = context.record.get("FAKE_INPUT_QTY");
          var uprice = context.record.get("FAKE_INPUT_UPRICE");

          console.log(qty);
          console.log(uprice);
          context.record.set("FAKE_INPUT_AMOUNT", qty * uprice);

          context.record.set("CHECK_FLAG", true);
        }
      } else {
        if (context.record.get("INSPECT_FLAG") == true) {
          showToast("알림", "수입검사가 진행된 건입니다.");
          return;
        }
        if (context.record.get("INPUT_CONF_FLAG") == true) {
          showToast("알림", "입고검사가 진행된 건입니다.");
          return;
        }
      }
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

    // 그리드 유효성 체크!
    if (!me.onCheckWMA107()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA107_01_IUD",
      params: {
        TMA104VO: Ext.encode(me.onItemWMA107()),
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
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA107()
   * 내용설명 : 그리드 저장
   *-------------------------------------------------------------------------*/
  onItemWMA107: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("ORDER_CLOSING_FLAG", record.get("ORDER_CLOSING_FLAG"));
        record.data.CNFRM_DELIVERY_DATE = Ext.util.Format.date(record.get("CNFRM_DELIVERY_DATE"), "Ymd");

        items.push(record.data);
      }
    }
    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckWMA107()
   * 내용설명 : 유효성 체크
   *-------------------------------------------------------------------------*/
  onCheckWMA107: function () {
    var me = this;

    let isThere = true;
    var chkCnt = 0;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        chkCnt++;
      }
    }

    if (chkCnt == 0) {
      isThere = false;
      showToast("알림", "처리할 대상이 없습니다.");
      return;
    }

    return isThere;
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

    var grid_Material = me.getView().down("#grid_01");
    var sm = grid_Material.getSelectionModel().getSelection()[0];

    var record = {
      // 조회쿼리 기준으로 세팅함.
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
    isThere = false;
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        isThere = true;
        return;
      }
    });

    if (!isThere) {
      showToast("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    // 실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        record.set("FACTORY_CODE", gFactoryCode);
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
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function (field) {
    var me = this;

    var grid = field.up("grid");

    switch (field.itemId) {
      case "tfCustName": {
        me.onRemove_FieldValue(field);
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
    }
    field.setValue("");
  },
});
