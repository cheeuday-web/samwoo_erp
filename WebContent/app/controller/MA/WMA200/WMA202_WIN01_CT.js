Ext.define("iPlusERP.controller.MA.WMA200.WMA202_WIN01_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA202_WIN01_CT",

  rSelect: 0,
  rSRecord: false,

  pCustCode: false,
  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2

  isThere: true,

  init: function () {
    this.control({
      WMA202_WIN01: {},

      "WMA202_WIN01 grid checkcolumn": {
        checkchange: this.onCheckChange,
      },
      "WMA202_WIN01 button": {
        click: "onBtnClick",
      },
      "WMA202_WIN01 textfield": {
        keyup: this.onKeyUp,
      },
    });
    this.onInit();
  },
  onKeyUp: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },
  onInit: function () {
    var me = this;

    //		me.onSet_cboStore_OrderGBN(); // 발주구분
    //		me.onSet_GridStore_OrderGBN(); //그리드 발주구분
    me.onSetCombo_01();
    me.getView().down("#tf_reqdeptNM").setValue("");
    me.getView().down("#tf_reqdeptCD").setValue("");
    //		me.onSetCombo_02();
  },

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    var strCustCode = "";

    if (checked) {
      strCustCode = record.get("CUSTOMER_CODE");

      if (me.pCustCode != "" && strCustCode != me.pCustCode) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "발주적용 거래처를 변경하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예",
            no: "아니요",
          },
          fn: function (btn) {
            if (btn == "yes") {
              me.getView().down("#txtCustCode").setValue(record.get("CUSTOMER_CODE"));
              me.getView().down("#txtCustName").setValue(record.get("CUSTOMER_NAME"));

              me.pCustCode = record.get("CUSTOMER_CODE");
            }
          },
        });
        return;
      } else {
        me.getView().down("#txtCustCode").setValue(record.get("CUSTOMER_CODE"));
        me.getView().down("#txtCustName").setValue(record.get("CUSTOMER_NAME"));
        me.pCustCode = record.get("CUSTOMER_CODE");
      }
    }

    //선택이 있는지 확인한다.
    var chkcnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get("CHECK_FLAG") == true) {
        chkcnt = chkcnt + 1;
      }
    }
    // 선택된정보가 없으면 구매처를 초기화 한다.
    if (chkcnt == 0) {
      me.getView().down("#txtCustCode").setValue("");
      me.getView().down("#txtCustName").setValue("");

      me.pCustCode = "";
    }
  },

  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    console.log(column);
    console.log(checked);

    var grid = column.up("grid");
    var store = grid.getStore();
    var cust_code = "";
    var cust_name = "";
    var cnt = false;

    store.each(function (record) {
      if (!cust_code) {
        cust_code = record.get("CUSTOMER_CODE");
        cust_name = record.get("CUSTOMER_NAME");
      } else {
        if (cust_code != record.get("CUSTOMER_CODE")) {
          cnt++;
        }
      }
    });

    if (cnt != 0) {
      showToast("알림", "여러 거래처를 선택할수 없습니다!");

      store.each(function (record) {
        record.set("CHECK_FLAG", false);
      });

      return;
    }

    me.getView().down("#txtCustCode").setValue(cust_code);
    me.getView().down("#txtCustName").setValue(cust_name);
  },

  onShow: function () {
    var me = this;

    this.getView().down("#tf_Search").focus();
  },

  onSetCombo_01: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        CODE_ID1: "131",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#combo_01").setStore(store);
          me.getView().down("#combo_01").setValue(store.getAt(0));
          // me.onView();
        }
      },
    });
  },
  onView: function () {
    var me = this;

    var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var PURCHASE_REQ_NO = me.getView().down("#searchPurchaseReqNo").getValue();
    var PURCHASE_CNFRM_NO = me.getView().down("#searchPurchaseCNFRMNo").getValue();

    var MATERIAL_NAME = "";
    var MATERIAL_SPEC = "";
    var REQ_EMP_NAME = me.getView().down("#searchReqEmpNM").getValue();

    var SEARCH_ITEM_NAME = me.getView().down("#searchItem").getValue();
    var PLANT_CODE = me.getView().down("#combo_01").getValue();
    var CUSTOMER_NAME = me.getView().down("#searchCustName").getValue();
    var REQ_DEPT_NAME = me.getView().down("#tf_reqdeptNM").getValue();
    var ORDER_GBN = me.pParam1;

    var grid = me.getView().down("#grid_ReqList");
    var store = grid.getStore();

    store.load({
      params: {
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        PURCHASE_REQ_NO: PURCHASE_REQ_NO,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
        REQ_EMP_NAME: REQ_EMP_NAME,
        REQ_DEPT_NAME: REQ_DEPT_NAME,
        PURCHASE_CNFRM_NO: PURCHASE_CNFRM_NO,
        PLANT_CODE: PLANT_CODE,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
        CUSTOMER_NAME: CUSTOMER_NAME,
        REQ_EMP_NAME: REQ_EMP_NAME,
        ORDER_GBN: ORDER_GBN, //발주구분
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.getView().down("#txtCustCode").setValue("");
          me.getView().down("#txtCustName").setValue("");
        }
      },
    });
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != "DELETE") {
      return false;
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Apply(btn);
        break;
      }
      case "btn_Apply1": {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case "btn_serch": {
        me.onView();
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
    }
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up("button").setText("검색어");

    me.getView().down("#searchPurchaseReqNo").setValue("");
    me.getView().down("#searchPurchaseCNFRMNo").setValue("");
    me.getView().down("#searchItem").setValue("");
    me.getView().down("#searchCustName").setValue("");
    me.getView().down("#searchReqEmpNM").setValue("");
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#searchPurchaseReqNo").getValue(),
      search2 = me.getView().down("#searchPurchaseCNFRMNo").getValue(),
      search3 = me.getView().down("#searchItem").getValue(),
      search4 = me.getView().down("#searchCustName").getValue();
    search5 = me.getView().down("#searchReqEmpNM").getValue();

    if (search1 || search2 || search3 || search4 || search5) {
      btn.up("button").setText("검색어 설정됨");
    } else {
      btn.up("button").setText("검색어");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "구매확정일", menu);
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
      toDate.setMonth(toDate.getMonth() + 1);
      fromDate.setMonth(fromDate.getMonth() - 1);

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
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == "02") {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == "03") {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == "04") {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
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
        defaultText + " " + Ext.util.Format.date(fromDate, "Y/m/d") + "~" + Ext.util.Format.date(toDate, "Y/m/d");
    }

    btn.setText(settingText);

    me.onView();
  },
  onBtn_Apply: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_ReqList");
    var store = grid.getStore();
    var custCode = me.getView().down("#txtCustCode").getValue();
    var custName = me.getView().down("#txtCustName").getValue();
    // var tempStore = grid.getStore(); 
    var records = []; // ✅ 여기로 이동 (중요)
    var tempStore = Ext.create('Ext.data.Store', {
      model: store.getModel()
    });

    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        records.push(record);
      }
    });

    if (tempStore.getCount() > 0) {
      tempStore.removeAll();
    }
    tempStore.add(records);

    me.pCtrl.onSet_ReqItem(me.pLocation, tempStore, custCode, custName);
    me.getView().close();
  },

  onChange: function (field, value) {
    var me = this;

    var grid = field.up("grid");
    var store = grid.getStore();

    if (value == "") {
      field.getTrigger("clear").hide();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    } else if (value && value !== lastFilterValue) {
      field.getTrigger("clear")[value.length > 0 ? "show" : "hide"]();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    }
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get("MATERIAL_CODE").toLowerCase().indexOf(value.toLowerCase()) > -1 ||
              item.get("MATERIAL_NAME").toLowerCase().indexOf(value.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down("#tf_Search").getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var store = field.up("grid").getStore();
    field.setValue();
    store.clearFilter();
    field.getTrigger("clear").hide();
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.itemId) {
      case "tf_reqdeptNM": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddDept");
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().onView();
        }
        win.show();
      }
    }
  },

  // win => 생산/개발부서 추가 (2)
  onSetSingleDept: function (field, pRecord) {
    var me = this;

    me.getView().down("#tf_reqdeptCD").setValue(pRecord.get("DEPT_CD"));
    me.getView().down("#tf_reqdeptNM").setValue(pRecord.get("DEPT_NM"));
  },
});
