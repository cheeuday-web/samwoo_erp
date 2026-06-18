/***************************************************************************
 * 프로그램명 : 구매관리 > 재고관리 > 재품입고현황
 * 파  일  명 : WMA626
 * 작  성  자 :
 * 작  성  일 : 2019.04.25
 * 수정이력
 *    1. 2019.04.25
 *       - 수정자   :
 *       - 수정내역 :
 *
 * 설      명 :  controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.MA.WMA600.WMA626Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA626",

  rSelect: 0,
  rSelectRecord: false,
  rDeptRecords: "",

  init: function () {
    this.control({
      WMA626: {},
      "WMA626 #gridOrderList": {
        select: this.onSelect,
      },
      "WMA626 menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WMA626 textfield": {
        specialkey: this.onKeyPress,
      },
      "WMA626 #tf_Search": {
        change: this.onChange,
      },
      "WMA626 button": {
        click: this.onBtn_Click,
      },
    });

    /*		this.onSet_Factory();
				this.onSet_Dept();*/
    this.onSetPanel_Warehouse();
  },

  onSet_Factory: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue(gPlantCode);
  },

  onSet_Dept: function () {
    var me = this;

    var treepanel = me.getView().down("treepanel");

    var store = Ext.getStore("common.store_GetDepartment2");
    treepanel.setStore(store);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  onChange: function (field, value) {
    var me = this;

    //field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
  },

  onSet_cboStore_Factory: function () {
    //사업장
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

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == "tfSaleManName") {
      // 선택사항 > 영업담당
      const win = Ext.create("iPlusERP.view.common.window.AddUsers");

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = false; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle("영업 담당 추가");
    }

    if (field.itemId == "serchCustName") {
      const win = Ext.create("iPlusERP.view.common.window.AddCustomer");

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle("거래처");
    }
  },

  // 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("store_01");
    var zero_flag = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
    console.log("zero_flag: ", zero_flag);
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        YEAR: "",
        VIEW_DATE1: me.getView().down("#df_Search01_ToDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd")
          : "",
        VIEW_DATE2: me.getView().down("#df_Search01_FromDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd")
          : "",
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue().toString(),
        WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse").getValue().toString(),
        ZERO_FLAG: zero_flag,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record = store.findRecord("M_ORDER_NO", me.rSelectRecord ? me.rSelectRecord.get("M_ORDER_NO") : "");
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down("#gridOrderList");
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        title: "수주현황 리스트",
        fileName: "수주현황 리스트.xlsx",
        includeSummary: true,
      });
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case "btn_Apply2": {
        me.onBtn_Menu_Click(btn); // 반출일 적용
        break;
      }
      case "btn_Apply3": {
        me.onBtn_Menu_Click(btn); // 반입일 적용
        break;
      }
      case "btn_Apply4": {
        me.onBtn_Menu_Click(btn); // 반입일 적용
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
      case "btn_OptionApply2": {
        me.onView_OptionField2(btn); // 선택사항 적용
        break;
      }
      case "btn_OptionReset2": {
        me.onReset_OptionField2(btn); // 선택사항 초기화
        break;
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate04") {
      me.onSet_BtnText(btn, "수주일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText(btn, "납기일", menu);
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

      if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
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
        toDate.setDate(toDate.getDate() - 1);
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

    if (btn.itemId == "btn_SearchDate04") {
      if (me.rSelectRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchCustName").getValue(),
      search2 = me.getView().down("#SearchItem").getValue(),
      search3 = me.getView().down("#serchOrderNo").getValue(),
      search4 = me.getView().down("#serchPoNo").getValue();

    if (search1 || search2 || search3 || search4) {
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

    me.getView().down("#serchCustName").setValue("");
    me.getView().down("#SearchItem").setValue("");
    me.getView().down("#serchOrderNo").setValue("");
    me.getView().down("#serchPoNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue(),
      opt2 = me.getView().down("#cboOrderGbn2").getValue(),
      opt3 = me.getView().down("#tfSaleManName").getValue(),
      opt4 = me.getView().down("#serchCustName").getValue();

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

    me.getView().down("#serchCustName").setValue("");
    me.getView().down("#serchCustCode").setValue("");

    me.getView().down("#cboPlant").setValue(gPlantCode);
    me.getView().down("#cboOrderGbn2").setValue(null);
    me.getView().down("#tfSaleManName").setValue(null);
    me.getView().down("#tfSaleManCode").setValue(null);
  },

  onView_OptionField2: function (btn) {
    var me = this;

    me.rDeptRecords = "";

    var tree = me.getView().down("treepanel");
    var records = tree.getView().getChecked();

    var isThere = false;
    names = [];
    Ext.Array.each(records, function (rec) {
      names.push(rec.get("id"));
      isThere = true;
    });

    if (isThere) {
      btn.up("button").setText("영업부서 설정됨");
      me.rDeptRecords = names.join(",");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField2: function (btn) {
    var me = this;

    btn.up("button").setText("영업부서");

    var tree = me.getView().down("treepanel");
    var records = tree.getView().getChecked();

    Ext.Array.each(records, function (rec) {
      rec.set("checked", false);
    });

    me.rDeptRecords = "";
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

    if (item) {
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

    var store = this.getViewModel().getStore("cboStoreOrderGbn");
    if (value) {
      var record = store.findRecord("CODE_ID", value);
      if (record) {
        return record.get("CODE_NAME");
      }
    }
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();

    me.onView();
  },

  // 상세조건 > 검색어 > 거래처
  onSetMultiCustomer: function (field, pStore) {
    var me = this;
    var customerCode = "";
    var customerName = "";

    pStore.each(function (record, index) {
      customerCode += record.get("CUSTOMER_CODE") + ",";
      customerName += record.get("CUSTOMER_NAME") + ",";
    });

    var custNm = customerName.substring(0, customerName.length - 1); // 마지막 , 지우기 위해 사용

    me.getView().down("#serchCustCode").setValue(customerCode); //거래처 코드
    me.getView().down("#serchCustName").setValue(custNm); //거래처명

    me.onView_OptionField(me.getView().down("#btn_OptionApply"));
  },

  // grid => 사업장 (renderer)
  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = me.getViewModel().getStore("storeCombo_Plant");
    if (value) {
      var findRecord = store.findRecord("CODE_ID", value);
      if (findRecord) {
        return findRecord.get("CODE_NAME");
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetPanel_Warehouse()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_Warehouse: function () {
    var me = this;

    var store = this.getViewModel().getStore("panelStore_WareHouse");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TYPE_FLAG: "1,3",
        NOT_USE_FLAG: "0",
        SEARCH_NAME: "",
        NOW_QTY_FLAG: "1",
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
});
