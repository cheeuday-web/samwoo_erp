Ext.define("iPlusERP.controller.MA.WMA300.WMA301_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA301_CT",

  rSelect: 0,
  rRecord: false,
  rCustCode: "",
  rCustName: "",
  // rCustCode_01: "",
  rSelectKey: false,
  rCustKey: "",

  init: function () {
    this.control({
      WMA301_VW: {},
      "WMA301_VW menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WMA301_VW #grid_OutExe1": {
        select: this.onSelect,
        //기능보류
        itemdblclick: this.onitemdblclick,
      },
      "WMA301_VW #grid_OutExe1 checkcolumn": {
        beforecheckchange: this.onBeforeCheckChange,
        checkchange: this.onCheckChange,
      },
      "WMA301_VW #grid_OutExe2": {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
        select: this.onSelect_02,
        itemdblclick: this.onitemdblclick,
      },
      "WMA301_VW button": {
        click: this.onBtn_Click,
      },
      "WMA301_VW textfield": {
        keyup: this.onKeyUp,
        change: this.onChange,
        specialkey: this.onSpecialkey,
      },
    });

    this.onSet_Plant();
    this.onSet_BeginValue();
    this.onSet_ClosingDate();
  },

  onSpecialkey: function (field, e) {
    var me = this;
    switch (field.itemId) {
      case "tf_Barcode": {
        if (e.getKey() === e.ENTER) {
          me.onView_Out1_01(field.getValue());
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ClosingDate()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_ClosingDate: function () {
    var me = this,
      store = this.getViewModel().getStore("store_ClosingDate");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#tf_ClosingDate").setValue(records[0].get("FINISH_DAY").replace(/-/gi, ""));
          me.getView()
            .down("#tf_Info")
            .setValue(
              "<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " +
              records[0].get("FINISH_DAY") +
              " 입니다."
            );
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
      case "tfCustName": {
        if (value.length > 0) {
          field.getTrigger("search").hide();
          //					field.getTrigger('clear').show();
        } else {
          field.getTrigger("search").show();
          //					field.getTrigger('clear').hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }
      case "tfCustName_01": {
        if (value.length > 0) {
          // field.getTrigger("search").hide();
        } else {
          // field.getTrigger("search").show();
          me.onRemove_FieldValue(field);
        }
        break;
      }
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
        case "serchCustName":
        case "serchPurchaseReqNo":
        case "searchPurchaseReqName":
        case "serchOrderNo":
        case "serchOrderReqName":
        case "tf_Search":
          var win;
          me.onView();

          break;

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
          // if (!win) {
          //   win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
          //   win.getController().pCtrl = me;
          //   win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          //   win.getController().pParam1 = field.getValue();
          //   win.getController().pParam2 = "";
          //   win.getController().onView();
          // }
          // win.show();

          break;

        case "tfCustName_01":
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
          // if (!win) {
          //   win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
          //   win.getController().pCtrl = me;
          //   win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          //   win.getController().pParam1 = field.getValue();
          //   win.getController().pParam2 = "";
          //   win.getController().onView();
          // }
          // win.show();

          break;
      }
    }
  },
  onSet_Plant: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue(gPlantCode);
    me.getView().down("#cboPlant").originalValue = gPlantCode;
  },

  onSet_BeginValue: function () {
    var me = this;

    var form = me.getView().down("#form_Main");

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = "fieldDirtyCls01";
    });
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  onNew: function () {
    var me = this;

    me.rSelectKey = false;
    me.rRecord = false;

    var form = me.getView().down("#form_Main");

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form.getForm().reset();

    var outStore = me.getViewModel().getStore("gridStore_OutExe2");
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }
  },

  onView: function () {
    var me = this;
    me.onView_Out1();
  },

  onView_Out1: function () {
    var me = this;
    var store = me.getViewModel().getStore("gridStore_OutExe1");
    var custCode = me.getView().down("#tfCustCode").getValue();
    var custName = me.getView().down("#tfCustName").getValue();

    store.removeAll();
    store.clearData();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        ORDER_TODATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        DELIVERY_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd"),
        DELIVERY_TODATE: Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd"),
        SEARCH_CUST_NAME: custCode != "" ? custCode : custName,
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
        PURCHASE_REQ_NO: me.getView().down("#serchPurchaseReqNo").getValue(),
        ORDER_NO: me.getView().down("#serchOrderNo").getValue(),
        PLANT_CODE: "", //me.getView().down('#cboPlant').getValue(),
        ORDER_REQ_NAME: me.getView().down("#serchOrderReqName").getValue(),
        OPMAN_CODE: gUserId,
        PURCHASE_REQ_NAME: me.getView().down("#searchPurchaseReqName").getValue(),
        CUST_CODE: me.getView().down("#tfCustCode").getValue(),
        DELI_FORECAST_NO: me.getView().down("#serchDeliforeNo").getValue(),
        FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          // me.onNew();

          // me.rCustCode = "";
          // me.rCustName = "";
          // me.getView().down("#tf_SelectCustName").setValue("");
          // me.getView().down("#tf_SelectCustCode").setValue("");
        }
      },
    });
  },

  onView_Out1_01: function (barcode) {
    var me = this;
    var store = me.getViewModel().getStore("gridStore_OutExe1");
    var custCode = me.getView().down("#tfCustCode").getValue();
    var custName = me.getView().down("#tfCustName").getValue();
    store.removeAll();
    store.clearData();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        ORDER_TODATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        DELIVERY_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd"),
        DELIVERY_TODATE: Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd"),
        SEARCH_CUST_NAME: custCode != "" ? custCode : custName,
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
        PURCHASE_REQ_NO: me.getView().down("#serchPurchaseReqNo").getValue(),
        ORDER_NO: me.getView().down("#serchOrderNo").getValue(),
        PLANT_CODE: "", //me.getView().down('#cboPlant').getValue(),
        ORDER_REQ_NAME: me.getView().down("#serchOrderReqName").getValue(),
        OPMAN_CODE: gUserId,
        PURCHASE_REQ_NAME: me.getView().down("#searchPurchaseReqName").getValue(),
        CUST_CODE: me.getView().down("#tfCustCode").getValue(),
        DELI_FORECAST_NO: barcode,
        FLAG: "1",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            Ext.Msg.alert("알림", "해당 바코드로 조회된 데이터가 없습니다.");
            me.getView().down("#tf_Barcode").setValue("");
            return;
          }
          me.getView().down("#tf_Barcode").setValue("");
        }
      },
    });
  },
  onView_Out3: function () {
    var me = this;

    var store = me.getViewModel().getStore("gridStore_OutExe3");
    store.removeAll();
    store.clearData();
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_NO: "",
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

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;
    me.rSelect = index;
    me.rRecord = record;
    // me.rCustCode = record.get("CUSTOMER_CODE");
  },
  onSelect_02: function (rowmodel, record, index, eOpts) {
    var me = this;
    // console.log('onSelect_02');
    me.rSelect = index;
    me.rRecord = record;
  },
  /******************************************
   * 버튼 클릭 이벤트.
   ******************************************/
  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 접수일 적용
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
      case "btn_MoveOutPlan": {
        me.onBtn_MoveOutPlan(btn);
        break;
      }
      case "btn_RegOutExe": {
        me.onBtn_RegOutExe(btn);
        break;
      }
      case "btn_PrtBarcode": {
        me.onBtn_PrtBarcode(btn);
        break;
      }
      case "btn_Manufacture": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddCustomer");
          win.getController().pCtrl = me;
          win.getController().pLocation = btn; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pSingleFlag = true; //체크박스 추가
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },
  /******************************************
   * 바코드출력 대상 수집.
   ******************************************/
  onItemsBarcode: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();
    // console.log("store.getCount()", store.getCount());
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      console.log("record.get('PRINT_FLAG')", record.get("PRINT_FLAG"));
      console.log("record.get('SYSTEM_LOT_NO')", record.get("SYSTEM_LOT_NO"));

      if (record.get("PRINT_FLAG")) {
        /*레코드에 없는 값을 세팅한다.*/
        record.set("EMPLOYEE_NO", gUserId);
        record.set("SEQ", i + 1);
        record.set("BIGO", record.get("REMARK"));
        record.set("LOT_NO", record.get("SYSTEM_LOT_NO") == "" ? "" : record.get("SYSTEM_LOT_NO"));
        record.set("SERIAL_NO", record.get("LOT_INFO")); //SERIAL_NO에 LOT_NO 세팅
        record.set("LOT_QTY", !record.get("LOT_QTY") ? record.get("FAKE_INPUT_QTY") : record.get("LOT_QTY"));
        items.push(record.data);
      }
    }
    // console.log(items);
    return items;
  },
  /********************************
   * 바코드 버튼기능.
   *********************************/
  onBtn_PrtBarcode: function () {
    var me = this;
    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();

    var arrayItems = [];

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      if (rec.get("PRINT_FLAG")) {
        arrayItems.push(rec.data);
      }
    }
    if (!me.onItemsBarcode().length) {
      showToast("알림", "출력할 내용이 없습니다.");
      return;
    }
    // console.log(me.getView().down("#tfCustName_01").getValue());
    /*1. 테이블에 데이타를 쌓는다*/
    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_BARCODE2_IUD", //새경로
      params: {
        data: Ext.util.JSON.encode(me.onItemsBarcode()),
      },
      success: function (response) {
        /*2.바코드를 출력한다.*/
        var w = window.open("", "viewer");
        // var url = Ext.manifest.reportUrl + "common/supplyViewBarcode2.jsp?";
        var url = Ext.manifest.reportUrl + "MA/WMA300/WMA301_REPORT.jsp?";
        var form = document.getElementById("printForm_Label_TMA301");
        form.action = url;
        form.target = "viewer";
        form.method = "post";
        form.EMPLOYEE_NO.value = gUserId;
        form.CUSTOMER_NAME.value = me.getView().down("#tfCustName_01").getValue();
        form.submit();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale("시스템"),
          replaceLocale("바코드 출력 중에 문제가 발생했습니다.") +
          "<br><br>" +
          replaceLocale("계속 문제가 발생할 경우 관리자에게 문의하세요.")
        );
        return;
      },
    });
  },
  /***************************************************
   * 가입고대상적용 버튼 기능
   ****************************************************/
  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down("#grid_OutExe1");
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_OutExe2");
    var outStore = outGrid.getStore();
    const store_close = this.getViewModel().getStore("store_ClosingDate");
    var form = me.getView().down("#form_Main").getForm();

    var selectRecrods = [];

    for (var i = 0; i < selectStore.getCount(); i++) {
      var record = selectStore.getAt(i);
      var cRecord = record.copy(null);

      if (record.get("SELECT")) {
        isThere = true;

        var searchRecord = outStore.findRecord("RECORD_KEY", record.get("RECORD_KEY"));

        if (!searchRecord) {
          cRecord.set("FAKE_INPUT_NO", "", { dirty: false });
          cRecord.set("FAKE_INPUT_SEQNO", 0), { dirty: false };
          cRecord.set(
            "FAKE_INPUT_DATE",
            Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd"),
            { dirty: false }
          );
          cRecord.set("IUD", "IU", { dirty: false });
          cRecord.set("OPMAN_CODE", gUserId, { dirty: false });
          cRecord.set("SCM_CONFIRM_FLAG", "0", { dirty: false });
          cRecord.set("SYSTEM_LOT_NO", record.get("LOT_SEQ"), { dirty: false });
          cRecord.set("VIEW_LOT_NO", record.get("LOT_INFO"), { dirty: false });
          cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_UNIT_QTY") * record.get("FAKE_INPUT_UPRICE"));
          cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"), { dirty: false });
          cRecord.set("FAKE_UNIT_QTY", record.get("ENABLE_UNIT_QTY"), { dirty: false });
          cRecord.set("MANUFACTORY_CUSTOMER_NAME", "", { dirty: false });
          cRecord.set("MANUFACTORY_CUSTOMER_CODE", "", { dirty: false });

          selectRecrods.push(cRecord);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "가입고처리대상을 선택하세요.");
      return;
    }

    if (form.findField("FAKE_INPUT_NO").getValue() != "") {
      if (outStore.getCount() > 0) {
        outStore.removeAll();
        outStore.clearData();
      }
    }
    outStore.add(selectRecrods);
    form.reset();

    me.rSelectKey = false;
    form.loadRecord(selectRecrods[0]);
    form.findField("FAKE_INPUT_DATE").setValue(getServerDateSync());

    //form.reset() 후 다시 세팅
    me.onSet_ClosingDate();
  },

  onReg: function (btn) {
    var me = this;
    const store_01 = this.getViewModel().getStore("store_ClosingDate");
    const store_02 = me.getView().down("#grid_OutExe2").getStore();
    var shouldStop = false; // ← 제어 변수

    //제조lot를 입력하고 Lot관리 안함인경우 경고메세지 표시하고 저장을 막는다.
    for (var i = 0; i < store_02.getCount(); i++) {
      var rec = store_02.getAt(i);

      Ext.Ajax.request({
        url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO312_01_LIST",
        async: false,
        params: {
          MATERIAL_FLAG: "",
          MATERIAL_CODE: rec.get("MATERIAL_CODE"),
          MATERIAL_NAME: "",
          MATERIAL_SPEC: "",
          ITEM_KIND1: "",
          ITEM_KIND2: "",
          ITEM_KIND3: "",
          USE_FLAG: "",
          SEARCH_GUBUN: "0",
          PLANT_CODE: "",
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);

          /* LOT 관리를 안하는 경우(0) 제조LOT를 입력하지 않는다. */
          if (obj[0].LOT_FLAG == "0") { /* Lot 관리 여부 조회값 */
            if (rec.get("LOT_INFO") != "") { /* 제조lot 입력값 */
              shouldStop = true;
              Ext.Msg.alert(
                replaceLocale("알림"),
                replaceLocale("*품목명 : ") +
                replaceLocale(obj[0].MATERIAL_NAME) +
                "<br><br>" +
                replaceLocale("Lot관리를 하지않는 품목입니다.") +
                "<br><br>" +
                replaceLocale("제조Lot 입력하려면 자재정보의 Lot 관리여부를 '관리함'으로 변경하시기 바랍니다.")
              );
              return;
            }
          }

          // if (rec.get("LOT_INFO") != "" && obj[0].LOT_FLAG == "0") {
          //   shouldStop = true;
          //   Ext.Msg.alert(
          //     replaceLocale("알림"),
          //     replaceLocale("*품목명 : ") +
          //     replaceLocale(obj[0].MATERIAL_NAME) +
          //     "<br><br>" +
          //     replaceLocale("Lot관리를 하지않는 품목입니다.") +
          //     "<br><br>" +
          //     replaceLocale("제조Lot 입력하려면 자재정보의 Lot 관리여부를 '관리함'으로 변경하시기 바랍니다.")
          //   );
          //   return;
          // } else {
          //   shouldStop = true;
          //   Ext.Msg.alert(
          //     replaceLocale("알림"),
          //     replaceLocale("*품목명 : ") +
          //     replaceLocale(obj[0].MATERIAL_NAME) +
          //     "<br><br>" +
          //     replaceLocale("Lot관리대상 품목계정은 원재료, 부재료, 사급자재, 제품입니다.")
          //   );
          //   return;
          // }
        },
        failure: function () {
          Ext.Msg.alert(
            replaceLocale("알림"),
            replaceLocale("품목정보 사용여부를 체크하는중에 문제가 발생하였습니다.") +
            "<br>" +
            replaceLocale("계속 문제가 발생할 경우 관리자에게 문의하세요.")
          );
          shouldStop = true;
        },
      });

      //함수를 탈출한다.
      if (shouldStop) {
        return;
      }
    }
    //마감일을 조회한다
    store_01.load({
      params: {
        FACTORY_CODE: gFactoryCode, // 사업장 코드
        PLANT_CODE: gPlantCode,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length > 0) {
            //매출마감일을 세팅한다.
            me.getView().down("#tf_ClosingDate").setValue(records[0].get("FINISH_DAY").replace(/-/gi, ""));
            me.getView()
              .down("#tf_Info")
              .setValue(
                "<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " +
                records[0].get("FINISH_DAY") +
                " 입니다."
              );

            //저장한다
            me.onReg_01();
          }
        }
      },
    });
  },
  //==========================================
  //가입고 메인등록 함수
  //==========================================
  onReg_01: function (btn) {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();
    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();

    var CLOSING_DATE = me.getView().down("#tf_ClosingDate").getValue();
    var FAKE_INPUT_DATE_ORIGIN = me.getView().down("#tf_FakeInputDate_Origin").getValue();
    var FAKE_INPUT_DATE = Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd");
    var Main_No = me.getView().down("#tfFakeInputNo").getValue();

    if (store.getCount() == 0) {
      Ext.Msg.alert("알림", "가입고처리 대상이 없습니다.");
      return;
    }

    if (values.M_CUSTOMER_CODE == "") {
      Ext.Msg.alert("알림", "가입고처리 대상이 없습니다.");
      return;
    }

    if (Main_No != "") {
      if (FAKE_INPUT_DATE_ORIGIN <= CLOSING_DATE) {
        Ext.Msg.alert("알림", "가입고일은 입출고 마감일 이전으로 선택할 수 없습니다.");
        return;
      }
    } else {
      if (FAKE_INPUT_DATE <= CLOSING_DATE) {
        Ext.Msg.alert("알림", "가입고일은 입출고 마감일 이전으로 선택할 수 없습니다.");
        return;
      }
    }

    if (!me.onChk_StoreOutExe2()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale("알림"),
      msg: replaceLocale("저장 하시겠습니까?"),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: replaceLocale("예(Y)"),
        no: replaceLocale("아니요(N)"),
      },

      fn: function (btn) {
        if (btn == "yes") {
          //저장
          Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_03_IUD",
            params: {
              TMA203VO: Ext.encode(me.onItemsTMA203(form)),
              TMA204VO: Ext.encode(me.onItemsTMA204()),
            },
            success: function (response) {
              var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
              if (obj && obj.success == "false") {
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                me.onNew();
                me.onView();
                me.rSelectKey = false;
                return;
              }
              me.getView().down("#tfFakeInputNo").setValue(obj.FAKE_INPUT_NO);
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView_OutMain("000001", obj.FAKE_INPUT_NO);
              me.onView_OutDetail("000001", obj.FAKE_INPUT_NO);
              me.onView_Out1();
              me.rSelectKey = obj.FAKE_INPUT_NO;
            },
            failure: function () { },
          });
        }
      },
    });
    // form.submit({
    //   url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_03_IUD",
    //   params: {
    //     FACTORY_CODE: gFactoryCode,
    //     OPMAN_CODE: gUserId,
    //     DEPT_CODE: gDeptCode,
    //     IUD: "IU",
    //   },
    //   waitMsg: "가입고처리중...",
    //   success: function (fp, res) {
    //     var obj = JSON.parse(res.response.responseText);
    //     me.rSelectKey = obj.SERIAL_KEY;
    //     me.onReg_OutDetail(me.rSelectKey, form); // 디테일 저장
    //   },
    //   failure: function (response, request) {
    //     Ext.Msg.alert(
    //       "시스템",
    //       "가입고를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
    //     );
    //     return;
    //   },
    // });
  },
  onItemsTMA203: function (form) {
    var me = this;
    const record = form.getValues();

    record.FACTORY_CODE = gFactoryCode;
    record.OPMAN_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.IUD = "IU";

    return record;
  },

  onItemsTMA204: function () {
    var me = this;

    let items = [];
    var grid = me.getView().down("#grid_OutExe2");
    const store = grid.getStore();

    // console.log(store);
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      record.set("FACTORY_CODE", gFactoryCode);
      record.set("SCM_CONFIRM_FLAG", "0");
      record.set("OPMAN_CODE", gUserId);
      record.set("DEPT_CODE", gDeptCode);
      record.set("IUD", "IU");
      record.set("PLANT_CODE", gPlantCode);
      record.set("SCM_CONFIRM_FLAG", "");
      items.push(record.data);
    }
    // console.log(items);
    return items;
  },

  onDelete: function () {
    var me = this;

    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();
    var sCnt = 0;

    const close_date = me.getView().down("#tf_ClosingDate").getValue();
    const fake_input_date = me.getView().down("#df_FAKE_INPUT_DATE").getValue();

    if (close_date >= fake_input_date) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("마감일 이전 입/출고 내역은 삭제할 수 없습니다."));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      if (rec.get("DELETE")) {
        sCnt += 1;
      }
    }

    if (!me.rSelectKey) {
      var records = [];
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("OPMAN_CODE", gUserId);
        rec.set("IUD", "D");
        records.push(rec);
      }
      store.remove(records);
      return;
    }

    Ext.MessageBox.show({
      title: "알림",
      msg: sCnt + "건의 가입고내역을 삭제할까요?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_03_IUD",
            params: {
              // TMA206VO_DEL: Ext.encode(me.onItemsTMA206_Delete()),
              TMA204VO_DEL: Ext.encode(me.onItemsTMA204_Delete()),
            },
            success: function (response) {
              var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
              if (obj && obj.success == "false") {
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              // if (obj && obj.success == "stockError") {

              //   Ext.MessageBox.show({
              //     title: replaceLocale("알림"),
              //     msg:
              //       replaceLocale("처리중 문제가 발생했습니다 ") +
              //       "<br>" +
              //       replaceLocale("상세내용을 확인하시고 재처리하시기바랍니다.") +
              //       "<br>" +
              //       "<br>" +
              //       obj.message,
              //     buttons: Ext.Msg.OK,
              //     icon: Ext.MessageBox.INFO,
              //   });
              //   return;
              // }

              // if (obj && obj.success == "sapError") {
              //   console.log(obj.success);
              //   Ext.MessageBox.show({
              //     title: TITLE_ERROR,
              //     msg: obj.message,
              //     icon: Ext.MessageBox.ERROR,
              //     buttons: Ext.Msg.OK,
              //   });
              //   showToast(TITLE_INFO, MESSAGE_REG);
              //   me.onView_OutDetail("000001", me.getView().down("#tfFakeInputNo").getValue());
              //   me.onView();
              //   return;
              // }
              showToast(TITLE_INFO, MESSAGE_DELETE);
              me.onView_OutDetail("000001", me.getView().down("#tfFakeInputNo").getValue());
              me.onView();
            },
            failure: function () { },
          });
        }
      },
    });
  },

  onItemsTMA204_Delete: function () {
    var me = this;

    let items = [];
    var grid = me.getView().down("#grid_OutExe2");
    const store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("DELETE")) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("FAKE_INPUT_QTY", record.get("FAKE_INPUT_QTY"));
        record.set("MATERIAL_CODE", record.get("MATERIAL_CODE"));
        record.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        record.set("SYSTEM_LOT_NO", record.get("LOT_INFO"));
        record.set("IUD", "D");
        items.push(record.data);
      }
    }
    return items;
  },


  onChk_StoreOutExe2: function () {
    var me = this;

    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (Number(rec.get("FAKE_INPUT_QTY")) == 0) {
        Ext.Msg.alert("알림", "가입고 수량을 입력하여 주시기 바랍니다.");
        onCellEditFocus2(i, "FAKE_INPUT_QTY", grid);

        return false;
      }
      if (Number(rec.get("FAKE_UNIT_QTY")) == 0) {
        Ext.Msg.alert("알림", "가입고 중량을 입력하여 주시기 바랍니다.");
        onCellEditFocus2(i, "FAKE_UNIT_QTY", grid);

        return false;
      }
      if (Number(rec.get("FAKE_INPUT_UPRICE")) == 0) {
        Ext.Msg.alert("알림", "가입고 단가를 입력하여주시기 바랍니다..");
        onCellEditFocus2(i, "FAKE_INPUT_UPRICE", grid);

        return false;
      }
      if (rec.get("WAREHOUSE_NAME") == "") {
        Ext.Msg.alert("알림", "입고창고를 선택하세요.");
        onCellEditFocus2(i, "WAREHOUSE_NAME", grid);

        return false;
      }
      if (rec.get("WL_NAME") == "") {
        Ext.Msg.alert("알림", "LOCATION을 선택하세요.");
        onCellEditFocus2(i, "WL_NAME", grid);

        return false;
      }

      // 고객사 요청에 결정하자
      // if (Math.ceil(rec.get("IN_BOX_QTY")) == 0) {
      //   Ext.Msg.alert("알림", "단위포장갯수를 선택하세요.");
      //   onCellEditFocus2(i, "WL_NAME", grid);

      //   return false;
      // }
      // if (Math.ceil(rec.get("OUT_BOX_QTY")) == 0) {
      //   Ext.Msg.alert("알림", "박스포장갯수 선택하세요.");
      //   onCellEditFocus2(i, "WL_NAME", grid);

      //   return false;
      // }
    }
    return true;
  },

  onView_OutMain: function (factoryCode, fakeinputNo) {
    var me = this;
    var store = me.getViewModel().getStore("formStore_OutExe");

    store.load({
      params: {
        FACTORY_CODE: factoryCode,
        FAKE_INPUT_NO: fakeinputNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var form = me.getView().down("#form_Main").getForm();
          form.loadRecord(records[0]);
        }
      },
    });
  },

  onView_OutDetail: function (factoryCode, fakeinputNo) {
    var me = this;

    var store = me.getViewModel().getStore("gridStore_OutExe2");
    store.removeAll();
    store.clearData();
    store.load({
      params: {
        FACTORY_CODE: factoryCode,
        FAKE_INPUT_NO: fakeinputNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }
        }
      },
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "발주일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText(btn, "납기일", menu);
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
      fromDate.setMonth(toDate.getMonth() - 1);
      toDate.setMonth(fromDate.getMonth() + 1);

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
        fromDate.setDate(toDate.getDate() - 1);
      } else if (gubun == "02") {
        fromDate.setDate(toDate.getDate() - 7);
      } else if (gubun == "03") {
        fromDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == "04") {
        fromDate.setFullYear(toDate.getFullYear() - 1);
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
    // console.log(settingText);
    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchCustName").getValue(),
      search2 = me.getView().down("#serchOrderNo").getValue(),
      search3 = me.getView().down("#serchOrderReqName").getValue(),
      search4 = me.getView().down("#searchPurchaseReqName").getValue(),
      search5 = me.getView().down("#serchPurchaseReqNo").getValue();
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

    me.getView().down("#serchCustName").setValue("");
    me.getView().down("#serchOrderNo").setValue("");
    me.getView().down("#serchOrderReqName").setValue("");
    me.getView().down("#searchPurchaseReqName").setValue("");
    me.getView().down("#serchPurchaseReqNo").setValue("");
    me.getView().down("#serchDeliforeNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue();
    if (opt1) {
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

    me.getView().down("#cboPlant").setValue(gPlantCode);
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

    if (item && item.xtype == "textfield") {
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

  onBeforeCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    // console.log("--onBeforeCheckChange");
    // console.log("me.rCustCode: ", me.rCustCode);
    // console.log("record.get(CUSTOMER_CODE): ", record.get("CUSTOMER_CODE"));

    if (me.rCustCode != "") {
      if (me.rCustCode != record.get("CUSTOMER_CODE")) {
        Ext.MessageBox.show({
          title: "알림",
          // msg: "여러 구매처를 선택할 수 없습니다. <br>선택하신 구매처로 변경할까요?",
          msg: replaceLocale("여러 구매처를 선택할 수 없습니다.") +
            "<br>" +
            replaceLocale("선택하신 구매처로 변경할까요?"),
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.WARNING,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function (btn) {
            if (btn == "yes") {
              var grid = checkcolumn.view;
              var store = grid.getStore();

              me.onNew();

              record.set("SELECT", true);
              store.each(function (record, index) {
                if (rowIndex != index) {
                  record.set("SELECT", false);
                }
              });
              grid.getSelectionModel().select(rowIndex);

              var outStore = me.getViewModel().getStore("gridStore_OutExe2");
              if (outStore.getCount() > 0) {
                outStore.removeAll();
                outStore.clearData();
              }

              me.onNew();

              me.rCustCode = record.get("CUSTOMER_CODE");
              me.rCustName = record.get("CUSTOMER_NAME");
              me.rCustKey = record.get("CUSTOMER_KEY");
              // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
              // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
              me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
              me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
            }
          },
        });
        return false;
      }
    }
  },
  //*******************************************************
  //* 대상을 더블클릭 하여 적용시킨다
  //*******************************************************
  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    // 선택(SELECT) 컬럼 더블클릭 시 로직 실행 방지
    var cell = e.getTarget('.x-grid-cell');
    if (cell) {
      var header = view.getHeaderByCell(cell);
      if (header && header.dataIndex === 'SELECT') {
        return;
      }
    }

    var selectGrid = me.getView().down("#grid_OutExe1");
    var selectStore = selectGrid.getStore();
    var outGrid = me.getView().down("#grid_OutExe2");
    var outStore = outGrid.getStore();
    var form = me.getView().down("#form_Main").getForm();
    var selectRecrods = [];
    var selectCnt = 0;

    var cRecord = record.copy(null);

    //하단 자재출고등록 리스트 삭제기능.
    if (view.grid.ownerGrid.itemId == "grid_OutExe2") {
      if (me.getView().down("#tfFakeInputNo").getValue() == "") {
        Ext.MessageBox.show({
          title: "알림",
          msg: " 가입고 처리대상에서 삭제하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function (btn) {
            if (btn == "yes") {
              outStore.remove(record);

              if (outStore.getCount() == 0) {
                form.reset();
                me.getView().down("#df_FAKE_INPUT_DATE").setValue(getServerDateSync());
                outStore.removeAll();
                outStore.clearData();

                me.getView().down("#tfCustCode_01").setValue("");
                me.getView().down("#tfCustName_01").setValue("");

                selectStore.each(function (record, index) {
                  if (record.get("SELECT")) {
                    selectCnt++;
                  }
                });
                if (selectCnt == 0) {
                  me.rCustCode = "";
                  me.rCustName = "";
                  me.rCustKey = "";
                  me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
                  me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
                }

                // me.rCustCode = "";
                // me.rCustName = "";
                // me.rCustKey = "";
                // me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
                // me.getView().down("#tf_SelectCustName").setValue(me.rCustName);

                // me.getView().down("#tfCustCode_01").setValue(me.rCustCode);
                // me.getView().down("#tfCustName_01").setValue(me.rCustName);

                // selectStore.each(function (record, index) {
                //   record.set("SELECT", false);
                // });
              }
            } else if (btn == "no") {
              return false;
            }
          },
        });
      }

      return;
    }

    //중복데이타는 추가 금지
    var cRec = outStore.findRecord("RECORD_KEY", record.get("RECORD_KEY"));

    if (cRec) {
      return false;
    }

    //더블클릭시 출고번호가 존재할경우 그리드를 클리어한다.
    if (view.grid.ownerGrid.itemId == "grid_OutExe1") {
      if (form.findField("FAKE_INPUT_NO").getValue() != "") {
        if (outStore.getCount() > 0) {
          me.getView().down("#tfFakeInputNo").setValue(null);
          outStore.removeAll();
          outStore.clearData();

          me.rCustCode = "";
          me.rCustName = "";
          me.rCustKey = "";
          me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
          me.getView().down("#tf_SelectCustName").setValue(me.rCustName);

        }
      }
    }

    if (form.findField("FAKE_INPUT_NO").getValue() != "") {
      if (outStore.getCount() > 0) {
        console.log("--1111");
        me.onNew();
        cRecord.set("FAKE_INPUT_NO", "");
        cRecord.set("FAKE_INPUT_SEQNO", 0);
        cRecord.set(
          "FAKE_INPUT_DATE",
          Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd")
        );
        cRecord.set("IUD", "IU");
        cRecord.set("OPMAN_CODE", gUserId);
        cRecord.set("SCM_CONFIRM_FLAG", "0");
        cRecord.set("SYSTEM_LOT_NO", "");
        cRecord.set("VIEW_LOT_NO", "");
        cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"));
        cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_QTY") * record.get("FAKE_INPUT_UPRICE"));
        selectRecrods.push(cRecord);

        me.rSelectKey = false;
        form.loadRecord(selectRecrods[0]);
        form.findField("FAKE_INPUT_DATE").setValue(getServerDateSync());
        outStore.add(selectRecrods);

        me.rCustCode = record.get("CUSTOMER_CODE");
        me.rCustName = record.get("CUSTOMER_NAME");
        me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
        me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
      }
    } else {
      console.log("--2222");
      // console.log("--onitemdblclick");
      // console.log("me.rCustCode: ", me.rCustCode);
      // console.log("record.get(CUSTOMER_CODE): ", record.get("CUSTOMER_CODE"));

      if (me.rCustCode != "") {
        if (me.rCustCode != record.get("CUSTOMER_CODE")) {
          Ext.MessageBox.show({
            title: "알림",
            msg: "여러 구매처를 선택할 수 없습니다. <br>선택하신 구매처로 변경할까요?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
              yes: "예(Y)",
              no: "아니요(N)",
            },
            fn: function (btn) {
              if (btn == "yes") {
                // me.rCustCode_01 = record.get("CUSTOMER_CODE");
                me.rCustCode = record.get("CUSTOMER_CODE");
                me.onNew();
                // console.log("--index: ", index);
                record.set("SELECT", true);
                //체크를 해제한다.
                for (var i = 0; i < selectStore.getCount() - 1; i++) {
                  var rec = selectStore.getAt(i);
                  if (i != index) {
                    rec.set("SELECT", false);
                  }
                }

                //적용대상 추가
                if (outStore.getCount() > 0) {
                  outStore.removeAll();
                  outStore.clearData();

                  cRecord.set("FAKE_INPUT_NO", "");
                  cRecord.set("FAKE_INPUT_SEQNO", 0);
                  cRecord.set(
                    "FAKE_INPUT_DATE",
                    Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd")
                  );
                  cRecord.set("IUD", "IU");
                  cRecord.set("OPMAN_CODE", gUserId);
                  cRecord.set("SCM_CONFIRM_FLAG", "0");
                  cRecord.set("SYSTEM_LOT_NO", "");
                  cRecord.set("VIEW_LOT_NO", "");
                  cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"));
                  cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_QTY") * record.get("FAKE_INPUT_UPRICE"));
                  selectRecrods.push(cRecord);
                } else {
                  cRecord.set("FAKE_INPUT_NO", "");
                  cRecord.set("FAKE_INPUT_SEQNO", 0);
                  cRecord.set(
                    "FAKE_INPUT_DATE",
                    Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd")
                  );
                  cRecord.set("IUD", "IU");
                  cRecord.set("OPMAN_CODE", gUserId);
                  cRecord.set("SCM_CONFIRM_FLAG", "0");
                  cRecord.set("SYSTEM_LOT_NO", "");
                  cRecord.set("VIEW_LOT_NO", "");
                  cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"));
                  cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_QTY") * record.get("FAKE_INPUT_UPRICE"));
                  selectRecrods.push(cRecord);
                }

                me.rSelectKey = false;
                form.loadRecord(selectRecrods[0]);
                form.findField("FAKE_INPUT_DATE").setValue(getServerDateSync());
                outStore.add(selectRecrods);

                me.rCustCode = record.get("CUSTOMER_CODE");
                me.rCustName = record.get("CUSTOMER_NAME");
                me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
                me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
              }
            },
          });
        } else {
          console.log("--33333");
          me.rCustCode = record.get("CUSTOMER_CODE");
          record.set("SELECT", true);
          cRecord.set("FAKE_INPUT_NO", "");
          cRecord.set("FAKE_INPUT_SEQNO", 0);
          cRecord.set(
            "FAKE_INPUT_DATE",
            Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd")
          );
          cRecord.set("IUD", "IU");
          cRecord.set("OPMAN_CODE", gUserId);
          cRecord.set("SCM_CONFIRM_FLAG", "0");
          cRecord.set("SYSTEM_LOT_NO", "");
          cRecord.set("VIEW_LOT_NO", "");
          cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"));
          cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_QTY") * record.get("FAKE_INPUT_UPRICE"));
          selectRecrods.push(cRecord);

          me.rSelectKey = false;
          form.loadRecord(selectRecrods[0]);
          form.findField("FAKE_INPUT_DATE").setValue(getServerDateSync());
          outStore.add(selectRecrods);
        }
      } else {
        console.log("--4444");
        me.rCustCode = record.get("CUSTOMER_CODE");
        me.rCustCode = record.get("CUSTOMER_CODE");
        me.rCustName = record.get("CUSTOMER_NAME");
        record.set("SELECT", true);

        cRecord.set("FAKE_INPUT_NO", "");
        cRecord.set("FAKE_INPUT_SEQNO", 0);
        cRecord.set(
          "FAKE_INPUT_DATE",
          Ext.util.Format.date(me.getView().down("#df_FAKE_INPUT_DATE").getValue(), "Ymd")
        );
        cRecord.set("IUD", "IU");
        cRecord.set("OPMAN_CODE", gUserId);
        cRecord.set("SCM_CONFIRM_FLAG", "0");
        cRecord.set("SYSTEM_LOT_NO", "");
        cRecord.set("VIEW_LOT_NO", "");
        cRecord.set("FAKE_INPUT_QTY", record.get("ENABLE_QTY"));
        cRecord.set("FAKE_INPUT_AMOUNT", record.get("ENABLE_QTY") * record.get("FAKE_INPUT_UPRICE"));
        selectRecrods.push(cRecord);

        me.rSelectKey = false;
        form.loadRecord(selectRecrods[0]);
        form.findField("FAKE_INPUT_DATE").setValue(getServerDateSync());
        outStore.add(selectRecrods);

        me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
        me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
      }
    }
  },
  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);
    var Cnt = 0;
    var store_02 = me.getView().down("#grid_OutExe2").getStore();

    grid.getSelectionModel().select(rowIndex);

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("SELECT")) {
        Cnt++;
      }
    }

    if (Cnt == 0) {
      if (store_02.getCount() == 0) {
        // console.log("--1111");
      } else {
        // console.log("--2222");
        me.onNew();
      }
      /*선택구매처 초기화*/
      me.rCustCode = "";
      me.rCustName = "";
      me.rCustKey = "";
      me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
      me.getView().down("#tf_SelectCustName").setValue(me.rCustName);

    } else {
      console.log("--3333");
      me.rCustCode = record.get("CUSTOMER_CODE");
      me.rCustName = record.get("CUSTOMER_NAME");
      me.rCustKey = record.get("CUSTOMER_KEY");

      me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
      me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
    }
  },

  onRemove_OutExe: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var store = grid.getStore();

    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set("OPMAN_CODE", gUserId);
    sm.set("IUD", "D");

    store.remove(sm);

    Ext.Msg.alert(
      "알림",
      "선택하신 출하처리내역을 제거하였습니다.<br>변경사항을 반영하려면 [출하처리 저장]버튼을 클릭하여 저장하세요."
    );
  },

  onPrint: function () {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();

    if (values.SHIPPING_NO == "") {
      Ext.Msg.alert("알림", "거래명세서 출력 대상이 없습니다.");
      return;
    }

    var url = reportUrl + "SA/WSA400/WSA402_01_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WSA402_01");
    form.action = url;
    form.target = "viewer";
    form.method = "post";
    form.FACTORY_CODE.value = gFactoryCode;
    form.SHIPPING_NO.value = values.SHIPPING_NO;
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },

  onOpenWindow: function (field) {
    var me = this;
    // console.log(field.itemId);
    switch (field.itemId) {
      case "col_ManufactoryCust": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddCustomer");
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().onView();
        }
        win.show();
      }

      case "tfCustName": {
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
      case "tfCustName_01": {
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
      }

      case "col_LocationName": {
        var win;
        // console.log(me.rRecord);
        if (!win) {
          // console.log(me.rRecord.get('WAREHOUSE_CODE'));
          win = Ext.create("iPlusERP.view.common.window.AddLocation");
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up("grid");
          win.getController().pSingleFlag = true;
          win.getController().pWareHouseCode = me.rRecord.get("WAREHOUSE_CODE");
          win.getController().pMaterialCode = "";
          win.getController().pGubun = "0";
        }
        win.show();
        break;
      }

      case "col_warehouseName": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up("grid");
          win.getController().pSingleFlag = "1";
          win.getController().pParam1 = "";
          win.getController().pParam2 = "WareHouse";
          win.getController().pParam3 = "ALL";
          win.getController().pParam4 = "1,3";
          win.down("#panel_BtnAll").setHidden(true);
          win.down("#grid_02").setHidden(true);
          win.getController().onStoreCombo_02();
        }
        win.show();
        break;
      }

      case "tfFakeInputNo": {
        var win = Ext.create("Ext.window.Window", {
          title: "가입고현황",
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
              xtype: "WMA302_VW",
            },
          ],
          bbar: [
            "->", // 오른쪽 정렬
            {
              text: replaceLocale("조회"),
              ui: "btnCls_other2",
              handler: function () {
                win.down("WMA302_VW").getController().onView();
              },
            },
            {
              text: replaceLocale("닫기"),
              ui: "btnCls_other2",
              handler: function () {
                win.close(); // 창 닫기 동작
              },
            },
          ],
        });
        win.show();
        win.down("commonToolbar2").setHidden(true);
        win.down("#btn_Move_WMA301").setHidden(true);
        win.down("WMA302_VW").down("#cboFactory").setValue(gFactoryCode);
        win.down("WMA302_VW").down("#cboFactory").setReadOnly(true);
        win.down("WMA302_VW").getController().onView();

        win.down("#reqMatGrid").on("itemdblclick", function (view, record, item, index, e, eOpts) {
          me.rSelectKey = record.get("FACTORY_CODE") + "/" + record.get("FAKE_INPUT_NO");
          me.onView_OutMain(record.get("FACTORY_CODE"), record.get("FAKE_INPUT_NO"));
          me.onView_OutDetail(record.get("FACTORY_CODE"), record.get("FAKE_INPUT_NO"));

          win.close();
        });
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WORK_Single()
   * 내용설명 : 입고창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;
    // console.log("**onSet_WORK_Single**");
    // console.log("Param: ", Param);
    if (Param == "WareHouse") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("WL_CODE", "000000");
      sm.set("WL_NAME", "미적용");
    } else if (Param == "Location") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("WL_CODE", record.get("WL_CODE"));
      sm.set("WL_NAME", record.get("WL_NAME"));
    }
  },
  onEdit: function (editor, context, eOpts) {
    var me = this;
    var record = context.record;

    if (context.field == "FAKE_UNIT_QTY" || context.field == "FAKE_INPUT_QTY") {
      if (record.get("UNIT_CODE") === "002") {
        record.set("FAKE_INPUT_AMOUNT", record.get("FAKE_INPUT_UPRICE") * record.get("FAKE_UNIT_QTY"));
      } else {
        record.set("FAKE_INPUT_AMOUNT", record.get("FAKE_INPUT_UPRICE") * record.get("FAKE_INPUT_QTY"));
      }

      //			if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '0') {
      //				record.set('ORDER_AMOUNT', Math.round(context.record.get('ORDER_PRICE') * context.record.get('SHIP_UNIT_QTY') / 11 * 10));
      //				record.set('VAT_AMOUNT', (record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')) - record.get('ORDER_AMOUNT'));
      //				record.set('TOTAL_AMOUNT', (record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
      //			} else if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '1') {
      //				record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
      //				record.set('VAT_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') * 0.1));
      //				record.set('TOTAL_AMOUNT',(record.get('ORDER_AMOUNT')) +(record.get('VAT_AMOUNT')));
      //			} else {
      //				record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
      //				record.set('VAT_AMOUNT', 0);
      //				record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
      //			}
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    // 그리드에서 출하등록(거래명세서)이 존재하면 그 row 수정 비활성화
    var me = this;
    // dataIndex 값을 확인하려면, 보통 그리드의 컬럼 정의에서 dataIndex 속성을 확인하거나,
    // 런타임에 context 객체를 활용할 수 있습니다.
    // 예를 들어, onBeforeEdit 함수의 context 파라미터에서 context.field 또는 context.column.dataIndex로 확인할 수 있습니다.
    // 아래는 콘솔에 dataIndex 값을 출력하는 예시입니다.
    // console.log("수정하려는 컬럼의 dataIndex:", context.field);

    var inputQty = Number(context.record.get("INPUT_QTY"));
    var inspectQty = Number(context.record.get("INSPECT_QTY"));

    if (context.field == "IN_BOX_QTY" || context.field == "OUT_BOX_QTY") {
    }
    switch (context.field) {
      case "IN_BOX_QTY":
      case "OUT_BOX_QTY":
        break;

      default:
        if (inputQty > 0) {
          showToast(
            "알림",
            replaceLocale("입고처리가 완료되었습니다.") + "<br>" + replaceLocale("입고등록 삭제후 수정할 수 있습니다.")
          );
          return false;
        }
        if (inspectQty > 0) {
          showToast(
            "알림",
            replaceLocale("수입검사등록이 완료되었습니다.") +
            "<br>" +
            replaceLocale("수입검사 삭제후 수정할 수 있습니다.")
          );
          return false;
        }

        break;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function (field) {
    var me = this;

    var grid = field.up("grid");
    // console.log(field.itemId);
    switch (field.itemId) {
      case "tfCustName": {
        field.setValue("");
        me.getView().down("#tfCustName").setValue("");
        me.getView().down("#tfCustCode").setValue("");
        // field.getTrigger("clear").hide();
        break;
      }
      case "tfCustName_01": {
        // field.setValue("");
        // me.getView().down("#tfCustName_01").setValue("");
        // me.getView().down("#tfCustCode_01").setValue("");
        // field.getTrigger("clear").hide();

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
    } else {
      me.getView().down("#tfCustCode_01").setValue("");
      me.getView().down("#tfCustName_01").setValue("");
    }
    field.setValue("");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSetSingleCustomer: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;
    // console.log(location.itemId);
    if (location.xtype == "textfield") {
      if (location.itemId == "tfCustName") {
        me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
        me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
      } else if (location.itemId == "tfCustName_01") {
        me.getView().down("#tfCustCode_01").setValue(record.get("CUSTOMER_CODE").trim());
        me.getView().down("#tfCustName_01").setValue(record.get("CUSTOMER_NAME").trim());
      }
    } else if (location.xtype == "button") {
      var grid = me.getView().down("#grid_OutExe2");
      var store = grid.getStore();
      var storeCnt = store.getCount();

      if (storeCnt == 0) {
        showToast(replaceLocale("알림"), "설정할 대상이 없습니다.");
        return;
      }

      for (var i = 0; i < storeCnt; i++) {
        rec = store.getAt(i);
        rec.set("MANUFACTORY_CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
        rec.set("MANUFACTORY_CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
      }
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("적용완료"));

    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("MANUFACTORY_CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("MANUFACTORY_CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },

  onSetSingleLocation: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set("WL_CODE", pRecord.get("WL_CODE"));
    record.set("WL_NAME", pRecord.get("WL_NAME"));
  },

  // 거래처 세팅
  // onSetSingleCustomer: function (field, pRecord) {
  //   var me = this;
  //   // console.log(field);

  //   field.setValue(pRecord.get("CUSTOMER_NAME"));
  //   field.setCodeValue(pRecord.get("CUSTOMER_CODE"));
  // },
});
