Ext.define("iPlusERP.controller.MA.WMA600.WMA622_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA622_CT",
  rSelect: 0,
  isThere: true,
  rPlant: "",
  rWarehouseType: "",
  rWarehouseCodes: [],

  init: function () {
    this.control({
      "WMA622_VW button": {
        click: "onBtnClick",
      },
      "WMA622_VW textfield": {
        keyup: this.onKeyPress,
      },
      "WMA622_VW #tf_Search": {
        change: this.onChange,
      },
    });

    this.onInit();
  },
  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();
    field.getTrigger("clear").hide();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "searchItemCode":
        case "searchItemName":
        case "searchItemSpec":
        case "searchItemSpec_01":
        case "tf_Search":
          if (event.getKey() == event.ENTER) {
            this.onView();
          }
          break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_ArrowLeft": {
        me.onArrowLeft(btn);
        break;
      }
      case "btn_ArrowRight": {
        me.onArrowRight(btn);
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
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#searchItemCode").getValue(),
      search2 = me.getView().down("#searchItemName").getValue(),
      search3 = me.getView().down("#searchItemSpec").getValue();

    if (search1 || search2 || search3) {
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

    me.getView().down("#searchItemCode").setValue("");
    me.getView().down("#searchItemName").setValue("");
    me.getView().down("#searchItemSpec").setValue("");
  },
  onView_OptionField: function (btn) {
    var me = this;

    //		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
    var opt1 = me.getView().down("#cbo_WareHouse").getValue(),
      opt2 = me.getView().down("#cbo_MaterialFlag").getValue();
    if (opt1 || opt2) {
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
    me.getView().down("#cbo_MaterialFlag").setValue(null);
    me.getView().down("#cbo_WareHouse").setValue(null);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onArrowLeft()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE("l");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onArrowRight()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onArrowRight: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE("r");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WorkDT_DATE()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_WorkDT_DATE: function (inr) {
    var me = this;

    var WORKDT_DATE = me.getView().down("#df_Search_Month").getValue();
    if (inr == "l") {
      WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() - 1);
    } else if (inr == "r") {
      WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() + 1);
    }
    me.getView().down("#df_Search_Month").setValue(WORKDT_DATE);

    me.onView();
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
    console.log("--onInit");
    me.onSetCombo_Factory();
    me.onSetPanel_MaterialFlag();
    me.onSetPanel_Warehouse();
    me.onSetPanel_Warehouse_Type();
    me.onSetPanel_Factory();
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
        CODE_ID1: "301", // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboFactory").setValue(gFactoryCode);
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

    switch (field.itemId) {
      case "tf_Search": {
        // field.getTrigger("clear")[value && value.length > 0 ? "show" : "hide"]();
        break;
      }
    }
  },
  //	/*-------------------------------------------------------------------------
  //	 * 이벤트명 : onClearTrigger()
  //	 * 내용설명 :
  //	 *-------------------------------------------------------------------------*/
  //	onClearTrigger: function(field) {
  //    	var me = this;
  //    	console.log(field.itemId);
  //    	var grid = field.up('grid');
  //
  //		switch (field.itemId) {
  //			case 'tfCustName': {
  //
  //		    	field.setValue('');
  //		    	me.getView().down('#tfCustName').setValue('');
  //		    	me.getView().down('#tfCustCode').setValue('');
  //		    	field.getTrigger('clear').hide();
  //
  //				break;
  //			}
  //		}
  //    },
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
        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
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
  onSet_CUSTOMER: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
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
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_Vendor: function (location, record) {
    var me = this;

    if (location.xtype == "textfield") {
      me.getView().down("#WMA202_tfVendor").setValue(record.get("GETSPOT").trim());
      me.getView().down("#WMA202_tfVendor_Addr").setValue(record.get("GETADD").trim());
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    me.onView_01();
    me.onView_02();
    me.onView_03();
    me.onView_04();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_02()
   * 내용설명 : LOT별 재고현황
   *-------------------------------------------------------------------------*/
  // onView_01: function () {
  //   var me = this;

  //   var grid = me.getView().down("#grid_01");
  //   var store = this.getViewModel().getStore("store_01");

  //   var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
  //   var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
  //   var SEARCH_NAME = me.getView().down("#tf_Search").getValue();

  //   var WAREHOUSE_CODE = me.getView().down("#cbo_WareHouse").getValue().toString();
  //   var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue().toString();

  //   var OPMAN_CODE = gUserId;
  //   var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";

  //   var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
  //   var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
  //   var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();

  //   store.load({
  //     params: {
  //       FACTORY_CODE: FACTORY_CODE,
  //       DATE: DATE,
  //       SEARCH_NAME: SEARCH_NAME,
  //       //				MATERIAL_FLAG	: (MATERIAL_FLAG.chk_01) ? MATERIAL_FLAG : '',
  //       //				WAREHOUSE_CODE	: (WAREHOUSE_CODE.chk_02) ? WAREHOUSE_CODE : '',
  //       MATERIAL_FLAG: MATERIAL_FLAG,
  //       WAREHOUSE_CODE: WAREHOUSE_CODE,
  //       OPMAN_CODE: gUserId,
  //       ZERO_FLAG: ZERO_FLAG,
  //       MATERIAL_CODE: MATERIAL_CODE,
  //       MATERIAL_NAME: MATERIAL_NAME,
  //       MATERIAL_SPEC: MATERIAL_SPEC,
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         if (records.length == 0) {
  //           console.log("자료없음");
  //           return;
  //         } else {
  //           console.log("성공");
  //         }
  //       } else {
  //         console.log("조회실패");
  //       }
  //     },
  //   });
  // },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_02()
   * 내용설명 : LOT별 재고현황
   *-------------------------------------------------------------------------*/
  // onView_02: function () {
  //   var me = this;

  //   var grid = me.getView().down("#grid_02");
  //   var store = this.getViewModel().getStore("store_02");

  //   var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
  //   var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
  //   var SEARCH_NAME = me.getView().down("#tf_Search").getValue();
  //   //		var MATERIAL_FLAG = me.getView().lookup('cbg_01').getValue();
  //   //		var WAREHOUSE_CODE = me.getView().lookup('cbg_02').getValue();
  //   var WAREHOUSE_CODE = me.getView().down("#cbo_WareHouse").getValue().toString();
  //   var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue().toString();
  //   var OPMAN_CODE = gUserId;
  //   var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
  //   //		store.sorters.clear();

  //   var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
  //   var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
  //   var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
  //   store.load({
  //     params: {
  //       FACTORY_CODE: FACTORY_CODE,
  //       DATE: DATE,
  //       SEARCH_NAME: SEARCH_NAME,
  //       //				MATERIAL_FLAG	: (MATERIAL_FLAG.chk_01) ? MATERIAL_FLAG : '',
  //       //				WAREHOUSE_CODE	: (WAREHOUSE_CODE.chk_02) ? WAREHOUSE_CODE : '',
  //       MATERIAL_FLAG: MATERIAL_FLAG,
  //       WAREHOUSE_CODE: WAREHOUSE_CODE,
  //       OPMAN_CODE: gUserId,
  //       ZERO_FLAG: ZERO_FLAG,
  //       MATERIAL_CODE: MATERIAL_CODE,
  //       MATERIAL_NAME: MATERIAL_NAME,
  //       MATERIAL_SPEC: MATERIAL_SPEC,
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         if (records.length == 0) {
  //           console.log("자료없음");
  //           return;
  //         } else {
  //           console.log("성공");
  //         }
  //       } else {
  //         console.log("조회실패");
  //       }
  //     },
  //   });
  // },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_03()
   * 내용설명 : LOCATION별 재고현황
   *-------------------------------------------------------------------------*/
  // onView_03: function () {
  //   var me = this;

  //   var grid = me.getView().down("#grid_03");
  //   var store = this.getViewModel().getStore("store_03");

  //   var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
  //   var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
  //   var SEARCH_NAME = me.getView().down("#tf_Search").getValue();
  //   //		var MATERIAL_FLAG = me.getView().lookup('cbg_01').getValue();
  //   //		var WAREHOUSE_CODE = me.getView().lookup('cbg_02').getValue();
  //   var WAREHOUSE_CODE = me.getView().down("#cbo_WareHouse").getValue().toString();
  //   var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue().toString();
  //   var OPMAN_CODE = gUserId;
  //   var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
  //   //		store.sorters.clear();
  //   var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
  //   var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
  //   var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
  //   store.load({
  //     params: {
  //       FACTORY_CODE: FACTORY_CODE,
  //       DATE: DATE,
  //       SEARCH_NAME: SEARCH_NAME,
  //       //				MATERIAL_FLAG	: (MATERIAL_FLAG.chk_01) ? MATERIAL_FLAG : '',
  //       //				WAREHOUSE_CODE	: (WAREHOUSE_CODE.chk_02) ? WAREHOUSE_CODE : '',
  //       MATERIAL_FLAG: MATERIAL_FLAG,
  //       WAREHOUSE_CODE: WAREHOUSE_CODE,
  //       OPMAN_CODE: gUserId,
  //       ZERO_FLAG: ZERO_FLAG,
  //       MATERIAL_CODE: MATERIAL_CODE,
  //       MATERIAL_NAME: MATERIAL_NAME,
  //       MATERIAL_SPEC: MATERIAL_SPEC,
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         if (records.length == 0) {
  //           console.log("자료없음");
  //           return;
  //         } else {
  //           console.log("성공");
  //         }
  //       } else {
  //         console.log("조회실패");
  //       }
  //     },
  //   });
  // },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_04()
   * 내용설명 : Type별 재고현황
   *-------------------------------------------------------------------------*/
  onView_04: function () {
    var me = this;

    var grid = me.getView().down("#grid_04");
    var store = this.getViewModel().getStore("store_04");
    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();
    var WAREHOUSE_CODE = me.getView().down("#cbo_WareHouse").getValue().toString();
    var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue().toString();
    var OPMAN_CODE = gUserId;
    var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
    var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
    var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,
        MATERIAL_FLAG: MATERIAL_FLAG,
        WAREHOUSE_CODE: WAREHOUSE_CODE,
        OPMAN_CODE: gUserId,
        ZERO_FLAG: ZERO_FLAG,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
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

  onView_01: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = this.getViewModel().getStore("store_01");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();

    var MATERIAL_FLAG = me.getView().lookup("cbg_01").getValue();
    var WAREHOUSE_CODE = me.getView().lookup("cbg_02").getValue();
    var WAREHOUSE_TYPE = me.getView().lookup("cbg_03").getValue();
    var PLANT_CODE = me.getView().lookup("cbg_04").getValue();

    var OPMAN_CODE = gUserId;
    var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";

    var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
    var MATERIAL_SPEC = me.getView().down("#searchItemSpec_01").getValue();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,
        MATERIAL_FLAG: MATERIAL_FLAG.chk_01 ? MATERIAL_FLAG : "",
        WAREHOUSE_CODE: WAREHOUSE_CODE.chk_02 ? WAREHOUSE_CODE : "",
        WAREHOUSE_TYPE: WAREHOUSE_TYPE.chk_03 ? WAREHOUSE_TYPE : "",
        PLANT_CODE: PLANT_CODE.chk_04 ? PLANT_CODE : "",
        OPMAN_CODE: gUserId,
        ZERO_FLAG: ZERO_FLAG,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          } else {
          }
        } else {
        }
      },
    });
  },
  onView_02: function () {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = this.getViewModel().getStore("store_02");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();

    var MATERIAL_FLAG = me.getView().lookup("cbg_01").getValue();
    var WAREHOUSE_CODE = me.getView().lookup("cbg_02").getValue();
    var WAREHOUSE_TYPE = me.getView().lookup("cbg_03").getValue();
    var PLANT_CODE = me.getView().lookup("cbg_04").getValue();

    var OPMAN_CODE = gUserId;
    var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";

    var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
    var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,

        MATERIAL_FLAG: MATERIAL_FLAG.chk_01 ? MATERIAL_FLAG : "",
        WAREHOUSE_CODE: WAREHOUSE_CODE.chk_02 ? WAREHOUSE_CODE : "",
        WAREHOUSE_TYPE: WAREHOUSE_TYPE.chk_03 ? WAREHOUSE_TYPE : "",
        PLANT_CODE: PLANT_CODE.chk_04 ? PLANT_CODE : "",

        OPMAN_CODE: gUserId,
        ZERO_FLAG: ZERO_FLAG,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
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
  onView_03: function () {
    var me = this;

    var grid = me.getView().down("#grid_03");
    var store = this.getViewModel().getStore("store_03");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();

    var MATERIAL_FLAG = me.getView().lookup("cbg_01").getValue();
    var WAREHOUSE_CODE = me.getView().lookup("cbg_02").getValue();
    var WAREHOUSE_TYPE = me.getView().lookup("cbg_03").getValue();
    var PLANT_CODE = me.getView().lookup("cbg_04").getValue();

    var OPMAN_CODE = gUserId;
    var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
    //		store.sorters.clear();
    var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
    var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,

        MATERIAL_FLAG: MATERIAL_FLAG.chk_01 ? MATERIAL_FLAG : "",
        WAREHOUSE_CODE: WAREHOUSE_CODE.chk_02 ? WAREHOUSE_CODE : "",
        WAREHOUSE_TYPE: WAREHOUSE_TYPE.chk_03 ? WAREHOUSE_TYPE : "",
        PLANT_CODE: PLANT_CODE.chk_04 ? PLANT_CODE : "",

        OPMAN_CODE: gUserId,
        ZERO_FLAG: ZERO_FLAG,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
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
  onView_04: function () {
    var me = this;

    var grid = me.getView().down("#grid_04");
    var store = this.getViewModel().getStore("store_04");
    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();
    var MATERIAL_FLAG = me.getView().lookup("cbg_01").getValue();
    var WAREHOUSE_CODE = me.getView().lookup("cbg_02").getValue();
    var WAREHOUSE_TYPE = me.getView().lookup("cbg_03").getValue();
    var PLANT_CODE = me.getView().lookup("cbg_04").getValue();

    var OPMAN_CODE = gUserId;
    var ZERO_FLAG = me.getView().down("#chk_zeroFlag").getValue() ? "1" : "0";
    var MATERIAL_CODE = me.getView().down("#searchItemCode").getValue();
    var MATERIAL_NAME = me.getView().down("#searchItemName").getValue();
    var MATERIAL_SPEC = me.getView().down("#searchItemSpec").getValue();
    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,

        MATERIAL_FLAG: MATERIAL_FLAG.chk_01 ? MATERIAL_FLAG : "",
        WAREHOUSE_CODE: WAREHOUSE_CODE.chk_02 ? WAREHOUSE_CODE : "",
        WAREHOUSE_TYPE: WAREHOUSE_TYPE.chk_03 ? WAREHOUSE_TYPE : "",
        PLANT_CODE: PLANT_CODE.chk_04 ? PLANT_CODE : "",

        OPMAN_CODE: gUserId,
        ZERO_FLAG: ZERO_FLAG,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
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
   * 이벤트명 : onSetPanel_MaterialFlag()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_MaterialFlag_bak: function () {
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
  onSetPanel_MaterialFlag: function () {
    var me = this;

    var items = [];

    // 품목계정 패널
    var store = this.getViewModel().getStore("panelStore_MaterialFlag");
    store.load({
      params: {
        TAC_CODE: "A0403",
        DR_CR_FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            // 돌면서 배열 만듬
            items.push({
              boxLabel: record.get("CODE_NAME").trim(), // text 값
              name: "chk_01", // 체크된 값 가져올때 reference.name
              margin: "0 0 -7 0",
              //margin: (index==store.getCount()-1) ? '' : '0 0 -10 0', // panel박스에서 text값이 잘려서 나올때 적용하기
              inputValue: record.get("CODE_ID").trim(), //value 값
            });
          });
          me.getView().down("#panel_01").add({
            xtype: "checkboxgroup",
            reference: "cbg_01", // 체크된 값 가져올때 reference.name
            width: "100%",
            columns: 1,
            padding: "0 0 0 10",
            vertical: true,
            items: items,
          });
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetPanel_Warehouse()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_Warehouse: function () {
    var me = this;
    console.log("--onSetPanel_Warehouse");
    console.log("me.rWarehouseType: ", me.rWarehouseType);
    // 조회 조건 변경 시 검색어 초기화
    var searchField = me.getView().down("#tf_WarehouseSearch");
    if (searchField) {
      searchField.setValue("");
    }
    var store = me.getViewModel().getStore("panelStore_WareHouse");
    store.clearFilter();
    store.removeAll();
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TYPE_FLAG: me.rWarehouseType,
        NOT_USE_FLAG: "0",
        SEARCH_NAME: "",
        NOW_QTY_FLAG: "1",
        ITEM_CODE: "0",
        PLANT_CODE: me.rPlant,
      },
      callback: function (records, op, success) {
        if (success) {
          me.drawWarehouseCheckboxes();
        } else {
          console.log("op: ", op);
        }
      },
    });
  },

  drawWarehouseCheckboxes: function () {
    var me = this;
    var items = [];

    var panel = me.getView().down("#panel_02");
    if (!panel) return;

    panel.removeAll();

    var store = this.getViewModel().getStore("panelStore_WareHouse");
    store.each(function (record, index) {
      var code = record.get("WAREHOUSE_CODE").trim();
      items.push({
        boxLabel: record.get("WAREHOUSE_NAME").trim(),
        name: "chk_02",
        margin: "0 0 -7 0",
        inputValue: code,
        // 기존에 선택했던 코드라면 체크 상태 유지
        checked: Ext.Array.contains(me.rWarehouseCodes || [], code),
      });
    });

    panel.add({
      xtype: "checkboxgroup",
      reference: "cbg_02",
      itemId: "cbg_02",
      width: "100%",
      columns: 1,
      padding: "0 0 0 10",
      vertical: true,
      items: items,
      listeners: {
        // change: function (field, newValue) {
        //   var val = newValue.chk_02;
        //   if (val) {
        //     me.rWarehouseCodes = Ext.isArray(val) ? val : [val];
        //   } else {
        //     me.rWarehouseCodes = [];
        //   }
        // },
        change: function (field, newValue) {
          // newValue.chk_02에는 현재 체크된 모든 창고 코드들이 들어있습니다.
          var val = newValue.chk_02;

          if (val) {
            // [ 'W001', 'W002' ] 처럼 배열 형태로 바구니에 저장합니다.
            me.rWarehouseCodes = Ext.isArray(val) ? val : [val];
          } else {
            // 체크가 하나도 없으면 바구니를 비웁니다.
            me.rWarehouseCodes = [];
          }
        },
        scope: me,
      },

    });
  },

  onWarehouseSearch: function (tf, e) {
    var me = this;
    var value = tf.getValue();
    var store = this.getViewModel().getStore("panelStore_WareHouse");

    store.clearFilter();
    if (value) {
      store.filterBy(function (record) {
        return (
          record.get("WAREHOUSE_NAME").toUpperCase().indexOf(value.toUpperCase()) !== -1 ||
          record.get("WAREHOUSE_CODE").toUpperCase().indexOf(value.toUpperCase()) !== -1
        );
      });
    }
    me.drawWarehouseCheckboxes();
  },

  onWarehouseReset: function (btn) {
    var me = this;

    // 1. 저장된 체크 코드 바구니 비우기
    me.rWarehouseCodes = [];

    // 2. 검색어 필드 초기화
    var searchField = me.getView().down("#tf_WarehouseSearch");
    if (searchField) {
      searchField.setValue("");
    }

    // 3. 스토어 필터 제거
    var store = this.getViewModel().getStore("panelStore_WareHouse");
    store.clearFilter();

    // 4. 체크박스 목록 다시 그리기 (바구니가 비었으므로 모두 체크 해제됨)
    me.drawWarehouseCheckboxes();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetPanel_Warehouse_Type()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_Warehouse_Type: function () {
    var me = this;
    var items = [];

    // 창고구분 패널 (제품창고, 자재창고 등)
    var store = this.getViewModel().getStore("panelStore_WareHouseType");
    store.load({
      params: {},
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            // 돌면서 배열 만듬
            items.push({
              boxLabel: record.get("CODE_NAME").trim(),
              name: "chk_03",
              margin: "0 0 -7 0",
              inputValue: record.get("CODE_ID").trim(),
            });

          });
          me.getView().down("#panel_03").add({
            xtype: "checkboxgroup",
            reference: "cbg_03",
            itemId: "cbg_03",
            width: "100%",
            columns: 1,
            padding: "0 0 0 10",
            vertical: true,
            items: items,
            listeners: {
              change: "onWarehouseCheckChange",
              scope: me,
            },

          });
        }
      },
    });
  },
  onWarehouseCheckChange: function (checkbox, newValue, oldValue) {
    var me = this;
    var warehousePanel = me.getView().down("#panel_02");
    console.log(checkbox.itemId);

    var val = "";
    var items = checkbox.query("checkbox");
    if (items.length > 0) {
      var name = items[0].name;
      if (newValue && newValue[name]) {
        val = newValue[name];
        if (Ext.isArray(val)) {
          val = val.join(",");
        }
      }
    }
    console.log(checkbox.itemId);
    switch (checkbox.itemId) {
      case "cbg_03":
        me.rWarehouseType = val;
        break;
      case "cbg_04":
        me.rPlant = val;
        break;
    }
    console.log("me.rWarehouseType: ", me.rWarehouseType);
    console.log("me.rPlant: ", me.rPlant);

    me.onSetPanel_Warehouse();
  },

  onSetPanel_Factory: function () {
    var me = this;
    var items = [];

    var store = this.getViewModel().getStore("panelStore_Plant");
    store.load({
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            // 돌면서 배열 만듬
            items.push({
              boxLabel: record.get("CODE_NAME").trim(), // text 값
              name: "chk_04", // 체크된 값 가져올때 reference.name
              margin: "0 0 -7 0",
              //margin: (index==store.getCount()-1) ? '' : '0 0 -10 0', // panel박스에서 text값이 잘려서 나올때 적용하기
              inputValue: record.get("CODE_ID2").trim(), //value 값
            });
          });
          me.getView()
            .down("#panel_04")
            .add({
              xtype: "checkboxgroup",
              reference: "cbg_04", // 체크된 값 가져올때 reference.name
              itemId: "cbg_04",
              width: "100%",
              columns: 1,
              padding: "0 0 0 10",
              vertical: true,
              items: items,
              listeners: {
                change: "onWarehouseCheckChange",
                scope: me,
              },
            });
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

      if (record.get("CHECK_FLAG") == "1") {
        if (record.get("FAKE_INPUT_QTY") == 0) {
          showToast("알림", "가입고 수량이 0입니다.");
          isThere = false;
          return;
        }

        chkCnt++;
      }
    }

    if (chkCnt == 0) {
      isThere = false;
      showToast("알림", "처리할 가입고건을 선택하여 주십시요.");
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    //		var FAKE_INPUT_DATE = Ext.util.Format.date(me.getView().down('#dtFakeInpupDate').getValue(), 'Ymd');
    //		var store_01 = Ext.getStore('common.store_Function');
    //		store.load({
    //			url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
    //			params: {
    //				TABLE : 'TLT101',
    //	        	 MAIN_COLUMN : 'SYSTEM_LOT_NO',
    //	        	 DATE : FAKE_INPUT_DATE
    //			},
    //			callback: function(records, op, success) {
    //				if (success) {
    //
    //				}else{
    //					return
    //				}
    //			}
    //		});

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
        console.log(i);
        record.set("FAKE_INPUT_DATE", Ext.util.Format.date(me.getView().down("#dtFakeInpupDate").getValue(), "Ymd"));
        record.set("OPMAN_CODE", gUserId);
        record.set("EMP_CODE", gUserId);
        record.set("DEPT_CODE", gDeptCode);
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

    //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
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
      case "tf_Search": {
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
  onExcel: function () {
    var me = this;
    var grid = null,
      store = null,
      excel = { type: "xlsx", includeSummary: true };
    var subTitle = "";

    var itemId = me.getView().down("tabpanel").getActiveTab().itemId;

    if (itemId == "panel_01") {
      grid = me.getView().down("#grid_01");

      excel.title = "창고별 재고현황";
      excel.fileName = "창고별 재고현황.xlsx";
    } else if (itemId == "panel_02") {
      grid = me.getView().down("#grid_02");

      excel.title = "LOT별 재고현황" + subTitle;
      excel.fileName = "LOT별 재고현황" + subTitle + ".xlsx";
    } else if (itemId == "panel_03") {
      grid = me.getView().down("#grid_03");

      excel.title = "LOCATION 재고현황" + subTitle;
      excel.fileName = "LOCATION 재고현황" + subTitle + ".xlsx";
    }

    store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs(excel);
    } else {
      Ext.Msg.alert("알림", "데이터가 없습니다.");
    }
  },
});
