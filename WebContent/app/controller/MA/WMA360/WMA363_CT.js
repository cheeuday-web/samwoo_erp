Ext.define("iPlusERP.controller.MA.WMA360.WMA363_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA363_CT",

  rSelect: 0,
  isThere: true,
  rSelectRecord: false,
  rCustCode: false,

  searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
  searchStr: "", //검색한 문자열

  init: function () {
    this.control({
      WMA363_VW: {
        boxready: "onBoxReady",
      },
      "WMA363_VW fieldset textfield": {
        change: this.onChange,
      },
      "WMA363_VW #grid_01": {
        cellclick: this.onCellClick_grid_01,
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
      },
      "WMA363_VW #grid_02": {
        select: this.onSelect,
      },
      "WMA363_VW grid checkcolumn ": {
        beforecheckchange: this.onbeforecheckchange,
      },
      "WMA363_VW button": {
        click: "onBtn_Click",
      },
      "WMA363_VW grid textfield": {
        keydown: this.onKeydown_Grid,
      },
      "WMA363_VW textfield ": {
        keyup: this.onKeyUp,
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBoxReady
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onBoxReady: function () {
    var me = this;

    me.onSetCombo_Factory();
    me.onSet_GridStore_OrderGBN(); //그리드 발주구분
    me.onSetCombo_InputRegType();
  },

  onCellClick_grid_01: function (table, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    console.log(record.get("INPUT_CLOSING_FLAG"));
    if (record.get("INPUT_CLOSING_FLAG")) {
      return;
    }
    var grid = me.getView().down("#grid_01");
    var columns = grid.getColumns(); // 컬럼 리스트 가져오기
    var column = columns[cellIndex]; // 클릭된 셀의 컬럼 정보
    var dataIndex = column.dataIndex; // 클릭된 셀의 dataIndex 확인

    if (dataIndex === "VC_REQ_DATE") {
      record.set("CHECK_FLAG", true);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;

    return;
    console.log(context.field);
    if (context.field === "VC_REQ_DATE") {
      var record = context.record;
      record.set("CHECK_FLAG", true); // 체크박스를 선택 상태로 변경
    }
    // var gbnStore = me.getViewModel().getStore("GridCboStore_OrderGBN");
    // var rec = gbnStore.findRecord("GBN_CODE", context.value);

    // var Ori_WAREHOUSE_CODE = "";
    // var Ori_WAREHOUSE_NAME = "";

    // Ori_WAREHOUSE_CODE = context.record.get("WAREHOUSE_CODE");
    // Ori_WAREHOUSE_NAME = context.record.get("WAREHOUSE_NAME");

    // if (context.grid.ownerCt.itemId == "grid_01") {
    //   if (context.field == "ORDER_GBN_CODE") {
    //     context.record.set("WAREHOUSE_CODE", context.record.get("ORI_WAREHOUSE_CODE"));
    //     context.record.set("WAREHOUSE_NAME", context.record.get("ORI_WAREHOUSE_NAME"));
    //   }
    // }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (sm.get("INPUT_CLOSING_FLAG") == "1") {
      //showToast('알림','입고등록된 품목은 수정이 불가능합니다.');
      showToast("알림", "매입마감건 삭제 후 수정할 수 있습니다.");
      return false;
    } else {
      return true;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyUp()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeyUp: function (field, event, eOpts) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "tfSallerName":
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
        case "tf_Search":
          me.onView();
          //					me.onKeyup_SearchActName(field, event, eOpts);
          break;
      }
    }
  },

  onKeyup_SearchName: function (field, event, options) {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    if (event.getKey() != event.ENTER) {
      //Enter일 경우에만 동작
      return;
    }

    if (field.getValue() != me.searchStr) {
      //검색값이 변경되었다면 배열 초기화 및 검색값 재설정
      //change 이벤트의 반응속도가 느려서 별도의 searchStr 변수를 사용함.
      me.searchStr = field.getValue();
      me.searchIndexArr = [];

      grid.getView().bufferedRenderer.refreshView(0); //refresh 및 scroll 초기화
      grid.getView().bufferedRenderer.scrollTo(0);
    }

    if (me.searchIndexArr.length == 0) {
      //검색값이 변경되었을 경우 검색index를 생성한다.
      store.each(function (record) {
        var value = record.get("ACT_NAME");
        var result = me.strMarkRedPlus(field.getValue(), value);

        if (value != result) {
          me.searchIndexArr.push(store.indexOf(record));
        }
      });

      if (me.searchIndexArr.length == 0) {
        //그래도 0이라면, 검색값을 찾지 못함. 종료.
        return;
      }
    } else {
      //첫번째 index를 맨 뒤로 보낸다. 그로인해 항상 0번째 인덱스를 이용해서 찾을 수 있음
      var tmp = me.searchIndexArr.shift();
      me.searchIndexArr.push(tmp);
    }

    grid.getView().bufferedRenderer.scrollTo(me.searchIndexArr[0]); //해당 위치로 스크롤 이동
    grid.getSelectionModel().select(me.searchIndexArr[0]); //선택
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
    if (regExp_escape(search)) {
      return subject;
    }
    return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:red;'><b>$1</b></span>");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_CUSTOMER: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.xtype == "textfield") {
      me.getView().down("#tfSallerCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#tfSallerName").setValue(record.get("CUSTOMER_NAME").trim());
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSelect()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rCustCode = record.get("CUSTOMER_CODE");

    var Customer_Code = record.get("CUSTOMER_CODE");
    me.onView_02(Customer_Code); // detail
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger_Grid()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger_Grid: function (field) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        field.setValue("");
        sm.set("CUSTOMER_CODE", "");
        sm.set("CUSTOMER_NAME", "");
        break;
      }
      case "WAREHOUSE_NAME": {
        field.setValue("");
        sm.set("WAREHOUSE_CODE", "");
        sm.set("WAREHOUSE_NAME", "");
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeydown_Grid()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeydown_Grid: function (field, event) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        if (event.getKey() == "13" && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = grid;
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
            win.on("close", function () {
              if (win.getController().rCloseFlag != "1") {
                me.onClearTrigger_Grid(field);
              }
            });
          }
          win.show();
        }
        break;
      }
      case "WAREHOUSE_NAME": {
        if (event.getKey() == "13" && field.getValue().length > 0) {
          var win;

          if (!win) {
            win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
            //						win.getController().pCtrl = me;
            //						win.getController().pLocation = grid;
            //						win.getController().pParam1 = field.getValue();
            //						win.getController().pParam2 = '';
            //						win.getController().onView();
            //						win.on("close", function() {
            //							if (win.getController().rCloseFlag != '1') {
            //								me.onClearTrigger_Grid(field);
            //							}
            //						});
            win.getController().pCtrl = me;
            win.getController().pLocation = grid;
            win.getController().pSingleFlag = "1";
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Click()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtn_Click: function (btn) {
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
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 접수일 적용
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
    var opt2 = me.getView().down("#cboFactory").getValue();

    if (opt1 || opt2) {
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

    me.getView().down("#cboFactory").setValue(gFactoryCode);
    me.getView().down("#cboInputRegType").setValue();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#SearchMaterialCode").getValue(),
      search2 = me.getView().down("#serchMaterialName").getValue(),
      search3 = me.getView().down("#serchMaterialSpec").getValue();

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

    me.getView().down("#SearchMaterialCode").setValue("");
    me.getView().down("#serchMaterialName").setValue("");
    me.getView().down("#serchMaterialSpec").setValue("");
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "입고일", menu);
    }
  },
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
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);
      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
    } else {
      if (gubun == "01") {
        fromDate.setDate(fromDate.getDate());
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

    if (btn.itemId == "btn_SearchDate04") {
      if (me.rRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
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
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var grid = checkcolumn.view;
    grid.getSelectionModel().select(rowIndex);

    if (record.get("INPUT_VC_FLAG") == true) {
      Ext.Msg.alert(
        "알림",
        "매입전표처리가 진행된건은 선택 할 수 없습니다.<br>매입전표처리 삭제 후 진행하시기 바랍니다."
      );
      return false;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_InputRegType(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_InputRegType: function () {
    var me = this;

    var store = this.getViewModel().getStore("cboStore_InputRegType");
    store.load({
      params: {
        CODE_ID1: "126",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboInputRegType").setValue("0"); //전체 세팅
        }
      },
    });
  },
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
          me.getView().down("#cboFactory").setValue(gFactoryCode);
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == "tfSallerName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체) 위치를 win창에 보내기
        win.getController().onSetSearchName(c.getValue());
        win.getController().pSingleFlag = true; //체크박스 추가
        win.getController().onView();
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
        win.getController().pParam2 = "WareHouse";
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "tfSallerName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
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

    if (c.dataIndex == "CUSTOMER_NAME") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    } else if (c.dataIndex == "USE_NAME") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "col_LocationName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA600.WMA662_VW_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = me.rSelectRecord.get("WAREHOUSE_CODE");
        win.getController().pParam2 = "Location";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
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
      case "tfUseName":
        me.getView().down("#tfUseName").setValue(rec.get("CODE_NAME_FULL"));
        me.getView().down("#tfUseCode").setValue(rec.get("CODE_ID2"));
        break;
    }

    switch (Location.dataIndex) {
      case "USE_NAME":
        var sm = me.getView().down("#grid_01").getSelectionModel().getSelection()[0];
        sm.set("USE_CODE", rec.get("CODE_ID2"));
        sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
        break;
    }

    ct.getView().close();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSetSingleCustomer: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.xtype == "textfield") {
      if (location.itemId == "tfSallerName") {
        me.getView().down("#tfSallerCode").setValue(record.get("CUSTOMER_CODE").trim());
        me.getView().down("#tfSallerName").setValue(record.get("CUSTOMER_NAME").trim());

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
          var sm = store.getAt(i);

          sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
          sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        }
      }
    } else if (location.xtype == "gridpanel") {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Warehouse()
   * 내용설명 : 창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    if (pRocation.xtype != "textfield") {
      if (Param == "Location") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("WL_CODE", record.get("WL_CODE"));
        sm.set("WL_NAME", record.get("WL_NAME"));
      } else if (Param == "WareHouse") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      }
    } else {
      var store = me.getView().down("#gird_01").getStore();
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE").trim());
        rec.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME").trim());
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    me.onView_01();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_01()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView_01: function () {
    var me = this;
    var grid = me.getView().down("#grid_02");
    var store = this.getViewModel().getStore("store_02");
    var store_01 = this.getViewModel().getStore("store_01");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var INPUT_FRDATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
    var INPUT_TODATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
    var INPUT_VC_MONTH = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ym");
    var CUSTOMER_CODE = me.getView().down("#tfSallerCode").getValue();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        INPUT_FRDATE: INPUT_FRDATE,
        INPUT_TODATE: INPUT_TODATE,
        INPUT_VC_MONTH: INPUT_VC_MONTH,
        CUSTOMER_CODE: CUSTOMER_CODE,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            store_01.removeAll();
            store_01.clearData();
            return;
          }
          var record = store.findRecord("CUSTOMER_CODE", me.rCustCode);

          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        } else {
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_02()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView_02: function (Customer_Code) {
    var me = this;
    var store = this.getViewModel().getStore("store_01"); //디테일 그리드

    store.load({
      params: {
        FACTORY_CODE: me.getView().down("#cboFactory").getValue(),
        INPUT_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        INPUT_TODATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        INPUT_VC_MONTH: Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ym"),
        CUSTOMER_CODE: Customer_Code,
        OPMAN_CODE: gUserId,
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
        REG_FLAG: me.getView().down("#cboInputRegType").getValue(),
        MATERIAL_CODE: me.getView().down("#SearchMaterialCode").getValue(),
        MATERIAL_NAME: me.getView().down("#serchMaterialName").getValue(),
        MATERIAL_SPEC: me.getView().down("#serchMaterialSpec").getValue(),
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

      if (record.get("CHECK_FLAG") == true) {
        if (record.get("INPUT_QTY") == 0) {
          showToast("알림", "입고 수량이 0입니다.");
          onCellEditFocus2(i, "INPUT_QTY", grid);
          isThere = false;
          return;
        }

        if (record.get("WAREHOUSE_NAME") == "") {
          showToast("알림", "입고창고를 선택하세요.");
          onCellEditFocus2(i, "WAREHOUSE_NAME", grid);
          isThere = false;
          return;
        }
        if (record.get("WL_NAME") == "") {
          showToast("알림", "LOCATION을 선택하세요.");
          onCellEditFocus2(i, "WL_NAME", grid);
          isThere = false;
          return;
        }
        console.log("VC_REQ_DATE: ", record.get("VC_REQ_DATE"));

        if (record.get("VC_REQ_DATE") == "" || record.get("VC_REQ_DATE") == null) {
          showToast("알림", "매입마감일을 선택하세요.");
          onCellEditFocus2(i, "VC_REQ_DATE", grid);
          isThere = false;
          return;
        }

        chkCnt++;
      }
    }
    // console.log(chkCnt);
    if (chkCnt == 0) {
      isThere = false;
      showToast("알림", "처리할 매입마감건을 선택하여 주십시요.");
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

      if (record.get("CHECK_FLAG")) {
        console.log(i);
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("INPUT_NO", record.get("INPUT_NO"));
        record.set("INPUT_SEQNO", record.get("INPUT_SEQNO"));
        // record.set("INPUT_VC_MONTH", Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd"));
        record.set("INPUT_VC_MONTH", Ext.util.Format.date(record.get("VC_REQ_DATE"), "Ym"));
        record.set("INPUT_VC_DATE", Ext.util.Format.date(record.get("VC_REQ_DATE"), "Ymd"));
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "IU");
      }
    }

    store.sync({
      success: function () {
        showToast("알림", "매입을 마감하였습니다.");
        me.onView();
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
        record.set("INPUT_NO", record.get("INPUT_NO"));
        record.set("INPUT_SEQNO", record.get("INPUT_SEQNO"));
        record.set("INPUT_VC_MONTH", record.get("VC_REQ_MONTH"));
        record.set("INPUT_VC_DATE", record.get("VC_REQ_DATE"));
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
        showToast("알림", "매입마감을 해제 해제하였습니다.");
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
      case "tfSallerName": {
        field.setValue("");
        me.getView().down("#tfSallerName").setValue("");
        me.getView().down("#tfSallerCode").setValue("");
        me.getView().down("#tfSallerName").setCodeValue("");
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
      case "tfSallerName": {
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
   * 이벤트명 : onRemove_FieldValue()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRemove_FieldValue: function (field) {
    var me = this;

    if (field.itemId == "tfSallerName") {
      me.getView().down("#tfSallerCode").setValue("");
      me.getView().down("#tfSallerName").setValue("");
      me.getView().down("#tfSallerName").setCodeValue("");
    }
    field.setValue("");
  },
});
