/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>품목별 후가공절차등록 
 * 파  일  명 : WMA171Controller.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.01
 * 수정이력 
 *    1. 2023.11.01
 *       - 수정자   : 
 *       - 수정내역 :  

 * 설      명 : 품목별 후가공절차등록하는 controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.MA.WMA100.WMA171Controller", {
  extend: "Ext.app.ViewController", //controller

  alias: "controller.WMA171",

  newSelect: false, //newSelect 전역변수 false
  rSelect: 0, //rSelect 전역변수 0
  rIndex: 0,
  rSelectCustomer: "",

  init: function () {
    //view 시작 컨트롤
    this.control({
      WMA171: {
        // boxready: "onBoxReady",
      },
      "WMA171 menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WMA171 textfield": {
        keypress: this.onKeyPress,
      },
      "WMA171 #grid_01": {
        select: "onSelect",
      },
      "WMA171 button": {
        click: this.onClick_Btn,
      },
      "WMA171 #grid_01": {
        cellclick: "onCellClick_MATERIAL_CODE",
      },
      "WMA171 combo": {
        select: this.onComboSelect,
      },
    });

    this.onInit();
  },

  onInit: function () {
    var me = this;
    // me.onView();
    me.onSetCombo01();
  },
  onSet_cboStore_Plant: function () {
    var me = this;
    var store = this.getViewModel().getStore("storeCombo_Factory");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "131",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cbo_Factory").setStore(store);
          me.getView().down("#cbo_Factory").setValue(store.getAt(0));
        }
      },
    });
  },

  onView: function () {
    var me = this,
      grid = me.getView().down("#grid_01"),
      store = me.getViewModel().getStore("gridStore_01"),
      FACTORT_CODE = me.getView().down("#cbo_Factory").getValue(),
      ACCOUNT = me.getView().down("#cbo_Account").getValue(),
      ITEM_KIND1 = me.getView().down("#combo_01").getValue(),
      ITEM_KIND2 = me.getView().down("#combo_02").getValue(),
      ITEM_KIND3 = me.getView().down("#combo_03").getValue(),
      MATERIAL_CODE = me.getView().down("#txtMaterialCode").getValue(),
      MATERIAL_NAME = me.getView().down("#txtMaterialName").getValue(),
      MATERIAL_SPEC = me.getView().down("#txtMaterialSpec").getValue(),
      MANU_FACTORY = me.getView().down("#txtManuFactory").getValue(),
      PART_NO = me.getView().down("#txtPartNo").getValue(),
      SEARCH_ITEM_NMAE = me.getView().down("#tf_Search").getValue();

    store.load({
      params: {
        FACTORY_CODE: FACTORT_CODE,
        ACCOUNT: ACCOUNT,
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
        ITEM_KIND3: ITEM_KIND3,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
        MANU_FACTORY: MANU_FACTORY,
        PART_NO: PART_NO,
        SEARCH_ITEM_NMAE: SEARCH_ITEM_NMAE,
      },
      callback: function (records, op, success) {
        if (success) {
          var sm = grid.getSelectionModel().getSelection()[0];
          console.log(me.rIndex);
          grid.getSelectionModel().select(me.rIndex);
          me.onView_02();
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckTMA103D()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onCheckWMA171D: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down("#grid_02");
    const store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.get("SELECT_FLAG")) {
        if (!record.get("USE_CODE")) {
          showToast("알림", "사용용도 필수입력 항목입니다.");
          return;
        }
      }
    }

    return isThere;
  },

  onReg: function () {
    var me = this;
    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("GBN_NAME") == "") {
        showToast("알림", "발주구분을 선택하세요");
        return;
      }
      if (rec.get("AF_MATERIAL_NAME") == "") {
        showToast("알림", "가공후 품목을 선택하세요");
        return;
      }
      if (rec.get("CUSTOMER_NAME") == "") {
        showToast("알림", "후가공처를 선택하세요");
        return;
      }
      if (rec.get("GBN_CODE") != "001") {
        if (rec.get("BF_MATERIAL_NAME") == "") {
          showToast("알림", "투입자재를 선택하세요");
          return;
        }
      }
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_IUD",
      params: {
        TMA820VO: Ext.encode(me.onItemWMA171_DETAIL()),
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
        me.onView_02();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA172_DETAIL()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onItemWMA171_DETAIL: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    //    	var selectedRecords = store.queryBy(function (record) {
    //	        return record.get('SELECT_FLAG') === true;
    //	    });

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.dirty) {
        console.log(record);
        record.set("FACTORY_CODE", gFactoryCode); // 회사
        record.set("MATERIAL_CODE", me.rSelect.get("MATERIAL_CODE")); // 품목코드
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "IU");
        items.push(record.data);
      }
    }
    return items;
  },

  onCellClick_MATERIAL_CODE: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == "MATERIAL_CODE") {
      me.rSelect = record;
      me.onView_02();
      return;
    }
  },

  onView_02: function () {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: me.rSelect ? me.rSelect.get("MATERIAL_CODE") : "",
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSelect: function (rowModel, record, index, eOpts) {
    //검사항목명 선택시 나오는 대분류 중분류
    var me = this;

    me.rSelect = record;
    me.rIndex = 0;
    me.onView_02(me.rSelect);
  },

  onMenu_Show: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    if (item && item.xtype == "textfield") {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onClick_Btn: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Search": {
        // 검색
        me.onView_SearchField(btn);
        break;
      }
      case "btn_SearchReset": {
        // 초기화
        me.onReset_SearchField(btn);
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
      case "btn_Move_WMA171": {
        me.onBtn_Move_WMA171(btn); // 품목별 후가공절차등록으로 이동
        break;
      }
      case "onBtn_New": {
        me.onBtn_New(btn); // 행추가
        break;
      }
      case "onBtn_Delete": {
        me.onBtn_Delete(btn); // 행삭제
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WMA104()
   * 내용설명 : 구매요청 확정으로 이동
   *-------------------------------------------------------------------------*/
  onBtn_Move_WMA171: function (btn) {
    var me = this;

    //		if (!me.rRecord) {
    //			Ext.Msg.alert('알림', '구매요청내역을 선택하세요.');
    //			return;
    //		}

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA104_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA171", "품목별 후가공절차등록");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("MATERIAL_CODE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("MATERIAL_CODE"));
    });
  },

  onKeyPress: function (field, event, options) {
    var me = this,
      btn = me.getView().down("#btn_Search");

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#txtMaterialCode").getValue(),
      search2 = me.getView().down("#txtMaterialName").getValue(),
      search3 = me.getView().down("#txtMaterialSpec").getValue(),
      search4 = me.getView().down("#txtManuFactory").getValue(),
      search5 = me.getView().down("#txtPartNo").getValue();
    if (search1 || search2 || search3 || search4 || search5) {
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

    me.getView().down("#txtMaterialCode").setValue("");
    me.getView().down("#txtMaterialName").setValue("");
    me.getView().down("#txtMaterialSpec").setValue("");
    me.getView().down("#txtManuFactory").setValue("");
    me.getView().down("#txtPartNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cbo_Account").getValue();
    var opt2 = me.getView().down("#combo_01").getValue();
    var opt3 = me.getView().down("#combo_02").getValue();
    var opt4 = me.getView().down("#combo_03").getValue();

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

    me.getView().down("#cbo_Account").setValue(null);
    me.getView().down("#combo_01").setValue(null);
    me.getView().down("#combo_02").setValue(null);
    me.getView().down("#combo_03").setValue(null);
  },

  onClearTrigger: function (field) {
    var me = this;

    field.setValue("");
  },

  onBtn_New: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();
    var grid_01 = me.getView().down("#grid_01");
    var index = grid.getStore().getCount();
    var sm = "";
    grid_01.getSelectionModel().select(me.rSelect);
    sm = grid_01.getSelectionModel().getSelection()[0];

    var record = {
      FACTORY_CODE: gFactoryCode,
      MATERIAL_CODE: sm.get("MATERIAL_CODE"),
      GBN_NAME: "",
      BF_MATERIAL_NAME: "",
      BF_MATERIAL_CODE: "",
      AF_MATERIAL_NAME: "",
      BF_MATERIAL_CODE: "",
      COL_SEQ: index + 1,
      CUSTOMER_NAME: "",
      MN_UPRICE: 0,
      OPMAN_CODE: gUserId,
      IRU: "IU",
    };

    store.add(record); //store에 record 추가
    onCellEditFocus2(store.getCount() - 1, "CUSTOMER_NAME", grid); //CUSTOMER_NAME 포커스맞춤
  },

  onBtn_Delete: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_02"); // grid 컴포넌트 찾음
    var sm = grid.getSelectionModel().getSelection()[0]; // grid 선택된 Model 에서 DATA 를 선택한다
    var store = grid.getStore(); // grid에 store get

    var selectedRecords = store.queryBy(function (record) {
      return record.get("DELETE_FLAG") === true;
    });

    if (selectedRecords.getCount() === 0) {
      Ext.Msg.alert("알림", "삭제할 품목을 선택하세요.");
      return;
    }
    store.each(function (record) {
      if (record.get("DELETE_FLAG") == true) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "선택항목을 삭제하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예",
            no: "아니요",
          },
          fn: function (btn) {
            if (btn == "yes") {
              me.onDelete();
            }
          },
        });
        return false;
      }
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 : 구매요청 삭제
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_IUD",
      params: {
        TMA820VO: Ext.encode(me.onItemDelete()),
      },
      success: function (response) {
        showToast(replaceLocale("알림"), replaceLocale("삭제 하였습니다."));
        me.getView().getEl().unmask();
        me.onView_02();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale("알림"),
          replaceLocale("삭제하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.")
        );
        me.getView().getEl().unmask();
        return;
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemDelete()
   * 내용설명 : 구매요청 삭제 디테일
   *-------------------------------------------------------------------------*/
  onItemDelete: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_01");
    var grid02 = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");
    var index = grid02.getStore().getCount();

    var sm = "";
    grid.getSelectionModel().select(me.rSelect);
    sm = grid.getSelectionModel().getSelection()[0];
    console.log(store.getCount());
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.get("DELETE_FLAG") == true) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("MATERIAL_CODE", sm.get("MATERIAL_CODE"));
        record.set("OPMAN_CODE", gUserId); // OPMAN_CODE를 gUserId로 세팅
        record.set("IRU", "D");

        items.push(record.data);
      }
    }
    console.log(items);
    return items;
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.itemId) {
      case "col_CustName": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddCustomer");
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";

          win.getController().onView();
        }
        win.show();
      }
      case "Bf_MaterialName": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddMaterial");
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().pSingleFlag = true;
          win.getController().onView();
        }
        win.show();
      }
      case "Af_MaterialName": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddMaterial");
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().pSingleFlag = true;
          win.getController().onView();
        }
        win.show();
      }
      case "GBN_Name": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddOrderGBN");
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().pSingleFlag == "1";
          win.getController().onView();
        }
        win.show();
      }
    }
  },
  // 거래처 세팅
  onSetSingleCustomer: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.itemId == "col_CustName") {
      var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE").trim());
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME").trim());
    }

    if (sm.get("MATERIAL_CODE") != "" && record.get("CUSTOMER_CODE")) {
      me.onSetMnUprice(sm.get("MATERIAL_CODE"), record.get("CUSTOMER_CODE"));
    }
  },

  onSetSingleMaterial: function (location, record) {
    var me = this;

    var grid = me.getView().down("#grid_02"); // 수주품목 grid
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    if (location.name == "BF_MATERIAL_NAME") {
      console.log(record.get("MATERIAL_NAME"));
      sm.set("BF_MATERIAL_CODE", record.get("MATERIAL_CODE"));
      sm.set("BF_MATERIAL_NAME", record.get("MATERIAL_NAME"));
    } else if (location.name == "AF_MATERIAL_NAME") {
      sm.set("AF_MATERIAL_CODE", record.get("MATERIAL_CODE"));
      sm.set("AF_MATERIAL_NAME", record.get("MATERIAL_NAME"));
    }

    if (record.get("MATERIAL_CODE") != "" && sm.get("CUSTOMER_CODE")) {
      me.onSetMnUprice(record.get("MATERIAL_CODE"), sm.get("CUSTOMER_CODE"));
    }
  },
  onSetMnUprice: function (material_code, customer_code) {
    var me = this;
    var store = me.getViewModel().getStore("storeProUnitPrice");
    // var grid = me.getView().down("#grid_03");
    var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
    store.load({
      params: {
        CUSTOMER_CODE: customer_code,
        MATERIAL_CODE: material_code,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            sm.set("MN_UPRICE", 0);
          } else {
            sm.set("MN_UPRICE", records[0].get("INPUT_UPRICE"));
          }
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetMultiMaterial()
   * 내용설명 : 품목 세팅
   *-------------------------------------------------------------------------*/
  onSetMultiMaterial: function (location, pStore) {
    var me = this;
    pStore.each(function (record, index) {
      if (location.itemId == "Bf_MaterialName") {
        var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
        sm.set("BF_MATERIAL_CODE", record.get("MATERIAL_CODE").trim());
        sm.set("BF_MATERIAL_NAME", record.get("MATERIAL_NAME").trim());
      } else if (location.itemId == "Af_MaterialName") {
        var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
        sm.set("AF_MATERIAL_CODE", record.get("MATERIAL_CODE").trim());
        sm.set("AF_MATERIAL_NAME", record.get("MATERIAL_NAME").trim());
      }
    });
  },

  onSetSingleOrderGBN: function (location, record) {
    var me = this;

    if (location.itemId == "GBN_Name") {
      var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
      sm.set("GBN_CODE", record.get("GBN_CODE").trim());
      sm.set("GBN_NAME", record.get("GBN_NAME").trim());
    }
    if (sm.get("MATERIAL_CODE") != "" && sm.get("CUSTOMER_CODE")) {
      me.onSetMnUprice(sm.get("MATERIAL_CODE"), sm.get("CUSTOMER_CODE"));
    }
  },

  onComboSelect: function (field) {
    var me = this;

    console.log("field.itemId : ", field.itemId);
    switch (field.itemId) {
      case "cbo_Account": {
        me.getView().down("#combo_01").setValue(null);
        me.getView().down("#combo_02").setValue(null);
        me.getView().down("#combo_03").setValue(null);

        me.getView().down("#combo_01").getStore().removeAll();
        me.getView().down("#combo_02").getStore().removeAll();
        me.getView().down("#combo_03").getStore().removeAll();

        me.onSetCombo02();
        break;
      }
      case "combo_01": {
        // 대분류
        me.getView().down("#combo_02").setValue(null);
        me.getView().down("#combo_03").setValue(null);

        me.getView().down("#combo_02").getStore().removeAll();
        me.getView().down("#combo_03").getStore().removeAll();

        me.onSetCombo03(field.getValue());
        break;
      }
      case "combo_02": {
        // 대분류
        me.getView().down("#combo_03").setValue(null);
        me.onSetCombo04(me.getView().down("#combo_01").getValue(), field.getValue());
        break;
      }
    }
  },
  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        TAC_CODE: "A0403",
        DR_CR_FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
          records = records.filter(function (record) {
            return record.get("CODE_ID") !== "1120202" && record.get("CODE_ID") !== "1120402";
          });
          store.loadRecords(records);
        }
      },
    });
  },
  onSetCombo02: function () {
    var me = this;

    let itemGbn = "A";
    let itemId = me.getView().down("#cbo_Account").getValue();
    if (itemId == "1120202" || itemId == "1120402") {
      itemGbn = "A";
    } else if (itemId == "1120802" || itemId == "1120902" || itemId == "1121004") {
      itemGbn = "B";
    }
    if (itemId == "1120502") {
      itemGbn = "C";
    }

    var store = this.getViewModel().getStore("storeCombo_02");
    store.load({
      params: {
        ITEM_GBN: itemGbn,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetCombo03: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_03");
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_04");
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
});
