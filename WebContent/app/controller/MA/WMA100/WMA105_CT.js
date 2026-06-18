/***************************************************************************
 * 프로그램명 : 구매관리 > 구매요청관리 > 일괄자재 소요산출
 * 파  일  명 : WMA105_CT
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 일괄자재 소요산출 Controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.MA.WMA100.WMA105_CT.js", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA105_CT",

  rSelect: 0,
  rSelect02: 0,
  rRecord: false,
  rRecord02: false,
  rCustCode: false,
  rCustCode_01: false,
  rSelectKey: false,

  init: function () {
    this.control({
      "WMA105_VW menu": {},
      "WMA105_VW #grid_01": {
        select: this.onSelect,
      },
      //      "WMA105_VW #grid_01 checkcolumn": {
      //        checkchange: this.onCheckChange,
      //      },
      "WMA105_VW #grid_02": {
        select: this.onSelect_02,
        celldblclick: this.onCellDblClick,
      },
      "WMA105_VW button": {
        click: this.onBtn_Click,
      },
      "WMA105_VW textfield": {
        keyup: this.onKeyUp,
      },

      // "WMA105_VW #searchField": {
      //   change: this.onChange,
      // },
    });

    this.onInit();
  },
  onCellDblClick: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    console.log("**onCellDblClick**");
    var me = this;
    // var column = grid.getHeaderCt().getHeaderAtIndex(cellIndex);
    // if (column && (column.dataIndex === "NOT_INPUT_QTY" || column.dataIndex === "NOT_OUTPUT_QTY")) {
    //   var win = Ext.create("iPlusERP.view.MA.WMA100.WMA105_WIN01");
    //   win.show();

    //   var winController = win.getController();
    //   winController.showWindow(
    //     record.get("MATERIAL_NAME"),
    //     record.get("MATERIAL_CODE"),
    //     record.get("MATERIAL_SPEC"),
    //     record.get("LEAD_TIME"),
    //     record.get("SAFE_INVOICE"),
    //     record.get("NOW_QTY")
    //   );
    // }

    // 1. grid(View)에서 Header Container를 통해 컬럼 정보를 가져옵니다.
    var column = grid.getHeaderCt().getHeaderAtIndex(cellIndex);

    // 2. 해당 컬럼의 dataIndex 속성에 접근합니다.
    var dataIndex = column.dataIndex;
    // 활용 예시
    if (dataIndex === "NOT_OUTPUT_QTY") {
      // 불출요청량 컬럼을 더블클릭했을 때의 로직
      var win = Ext.create("iPlusERP.view.MA.WMA100.WMA105_WIN01");
      win.show();

      var winController = win.getController();
      winController.showWindow(
        record.get("MATERIAL_NAME"),
        record.get("MATERIAL_CODE"),
        record.get("MATERIAL_SPEC"),
        record.get("LEAD_TIME"),
        record.get("SAFE_INVOICE"),
        record.get("NOW_QTY"),
        Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Y-m-d"), // 시작일 추가
        Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Y-m-d")  // 종료일 추가
      );
      winController.onView();
    }
  },

  onChange: function (field) {
    var me = this;

    var fValue = field.getValue();
    console.log(field.itemId);
    switch (field.itemId) {
      case "searchField": {
        var grid = me.getView().down("#grid_02");
        grid.getView().refresh();
        break;
      }
    }
  },

  onInit: function () {
    var me = this;

    me.onSet_BeginValue();
    me.onSet_Plnat();
    // me.getView().down("#cboPlant").setValue(0);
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

        case "searchField":
          me.onBtn_MoveOutPlan();
          break;
      }
    }
  },

  onSet_Plnat: function () {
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
        }
      },
    });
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

  onView: function () {
    var me = this;
    var store = me.getViewModel().getStore("gridStore_01"); // 상단 스토어

    var outStore = me.getViewModel().getStore("gridStore_02"); // 하단 스토어
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        FROM_DELIVERY: Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd"),
        TO_DELIVERY: Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd"),
        MATERIAL_CODE: me.getView().down("#serchMaterialCode").getValue(),
        MATERIAL_NAME: me.getView().down("#serchMeterialName").getValue(),
        MATERIAL_SPEC: me.getView().down("#searchMaterialSpec").getValue(),
        ORDER_NO: me.getView().down("#serchOrderNo").getValue(),
        CUSTOMER_CODE: me.getView().down("#tfCustName").getValue(),
        SEARCH_ITEM: me.getView().down("#tf_Search").getValue(),
        //				PLANT_CODE 			: '', //me.getView().down('#cboPlant').getValue(),
        PLANT_CODE: me.getView().down("#cboPlant").getValue().toString(),
        OPMAN_CODE: gUserId,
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
    me.rCustCode = record.get("CUSTOMER_CODE");
  },

  onSelect_02: function (rowmodel, record, index, eOpts) {
    var me = this;
    console.log("**onSelect_02**");
    me.rSelect02 = index;
    me.rRecord02 = record;
  },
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
      case "btn_Apply3": {
        me.onBtn_Menu_Click(btn); // 조회기준일 적용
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
        me.onBtn_MoveOutPlan(btn); // 소요자재내역 집계
        break;
      }
      case "btn_Move_WCO315": {
        me.onBtn_Move_WCO315(btn); // 구매 요청 생성으로 이동
        break;
      }
      case "btn_Move_WCO319": {
        me.onBtn_Move_WCO319(btn); // 자재마스터로 이동
        break;
      }
      case "btn_PURCHASE": {
        me.onBtn_PURCHASE(btn); // 구매요청
        break;
      }
      case "btn_Delete": {
        me.onBtn_DELETE(btn); // 구매요청 삭제
        break;
      }
      case "btn_WareHouseCode_Apply": { //창고 일괄등록
        me.onSet_Apply_Bulk(btn);
        break;
      }
      case "btn_UseCode_Apply": { //사용용도 일괄등록
        me.onSet_Apply_Bulk(btn);
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Apply_Bulk()
   * 내용설명 : 적용버트 클리기능
   *-------------------------------------------------------------------------*/
  onSet_Apply_Bulk: function (btn) {
    var me = this;
    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    if (store.getCount() === 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
      return;
    }
    switch (btn.itemId) {
      case "btn_WareHouseCode_Apply":
        console.log(me.getView().down("#tf_WareCode").getValue());
        console.log(me.getView().down("#tf_WareCode").getCodeValue());
        for (i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          if (rec.get("SELECT_FLAG")) {
            rec.set("WAREHOUSE_NAME", me.getView().down("#tf_WareCode").getValue());
            rec.set("WAREHOUSE_CODE", me.getView().down("#tf_WareCode").getCodeValue());
          }
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("창고") + " " + replaceLocale("적용완료"));
        break;
      case "btn_UseCode_Apply":
        for (i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          if (rec.get("SELECT_FLAG")) {
            rec.set("USE_CODE", me.getView().down("#tf_UseName").getCodeValue());
            rec.set("USE_NAME", me.getView().down("#tf_UseName").getValue());
          }
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("사용용도") + " " + replaceLocale("적용완료"));
        break;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_PURCHASE()
   * 내용설명 : 구매요청
   *-------------------------------------------------------------------------*/
  onBtn_PURCHASE: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");
    var isThere = false;

    // if (!me.rRecord) {
    //   Ext.Msg.alert("알림", "소요자재내역을 선택하세요.");
    //   return;
    // }

    var selectedRecords = store.queryBy(function (record) {
      return record.get("SELECT_FLAG") === true;
    });

    console.log(selectedRecords.getCount());
    if (selectedRecords.getCount() === 0) {
      Ext.Msg.alert("알림", "품목을 선택하세요.");
      return;
    }

    if (isThere == false) {
      store.each(function (record) {
        if (record.dirty) {
          isThere = true;
        }
      });
    }

    if (isThere) {
      Ext.MessageBox.show({
        title: "알림",
        msg: "구매 요청을 하시겠습니까? <br>※ 선택된 값만 적용됩니다.",
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: "예",
          no: "아니요",
        },
        fn: function (btn) {
          if (btn == "yes") {
            me.onReg();
          }
        },
      });
      return false;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckTMA103M()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onCheckTMA103M: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down("#grid_02");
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
        if (!record.get("DELIVERY_DATE")) {
          showToast("알림", "요청납기일은 필수입력 항목입니다.");
          return;
        }

        if (record.get("PURCHASE_QTY") == 0) {
          showToast("알림", "구매확정량은 필수입력 항목입니다.");
          return;
        }

        if (!record.get("CUSTOMER_CODE")) {
          showToast("알림", "구매처는 필수입력 항목입니다.");
          return;
        }

        if (!record.get("WAREHOUSE_CODE")) {
          showToast("알림", "창고명은 필수입력 항목입니다.");
          return;
        }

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

    //		 그리드 유효성 체크!
    if (!me.onCheckTMA103M() || !me.onCheckTMA103D()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_IUD",
      params: {
        TMA103VO: Ext.encode(me.onItemWMA105_MAIN()),
        TMA104VO: Ext.encode(me.onItemWMA105_DETAIL()),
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
        me.onBtn_MoveOutPlan();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA105_MAIN()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onItemWMA105_MAIN: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get("SELECT_FLAG") == true) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("PURCHASE_REQ_NO", record.get("PURCHASE_REQ_NO"));
        record.set("PURCHASE_CNFRM_NO", record.get("PURCHASE_CNFRM_NO"));
        record.data.REQ_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
        record.set("REQ_EMP_CODE", gUserId);
        record.set("REQ_DEPT_CODE", gDeptCode);
        record.set("PLANT_CODE", me.getView().down("#cboPlant").getValue());
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "IU");

        items.push(record.data);
      }
    }

    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onItemWMA105_DETAIL()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onItemWMA105_DETAIL: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    var selectedRecords = store.queryBy(function (record) {
      return record.get("SELECT_FLAG") === true;
    });

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.get("SELECT_FLAG") == true) {
        if (record.dirty) {
          record.set("FACTORY_CODE", gFactoryCode); // 회사
          record.set("PURCHASE_REQ_NO", record.get("PURCHASE_REQ_NO")); // 구매요청번호
          record.set("PURCHASE_SEQNO", 0);
          record.set("PURCHASE_CNFRM_NO", record.get("PURCHASE_CNFRM_NO")); // 구매확정번호
          record.set("PURCHASE_CNFRM_SEQNO", 0); // 구매확정번호
          record.data.DELIVERY_DATE = Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd"); // 요청납기일=확정납기일,최근요청납기일
          record.set("MATERIAL_CODE", record.get("MATERIAL_CODE")); // 품목코드
          record.set("REQ_QTY", record.get("PURCHASE_QTY")); // 구매확정량 = 요청수량, 확정수량
          record.set("USE_CODE", record.get("USE_CODE") == "" ? "" : record.get("USE_CODE")); // 사용용도
          record.set("NOW_QTY", record.get("NOW_QTY")); // 현재고량 = 재고수량(저장시점)
          record.set("INPUT_UPRICE", record.get("INPUT_UPRICE")); // 구매단가 = 단가
          record.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE") == "" ? "" : record.get("CUSTOMER_CODE")); // 거래처코드

          record.set("PLANT_CODE", gPlantCode); // 사업장코드
          record.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE") == "" ? "" : record.get("WAREHOUSE_CODE")); // 창고코드
          record.set("CNFRM_TIME_STOCK_QTY", 0);
          record.set("T_ORDER_NO", record.get("ORDER_NO")); // 수주번호
          record.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO")); // 수주번호순번
          record.set("T_ITEM_CODE", record.get("ITEM_CODE")); // 제품코드
          record.set("CNFRM_EMP_CODE", gUserId); // 변경자

          record.set("CNFRM_DEPT_CODE", gDeptCode); // 변경자부서
          record.data.CNFRM_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd"); // 변경일
          record.set("OPMAN_CODE", gUserId);
          record.set("IRU", "IU");

          items.push(record.data);
        }
      }
    }
    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onCheckDelete()
   * 내용설명 : 구매요청 삭제 유효성 체크
   *-------------------------------------------------------------------------*/
  onCheckDelete: function () {
    var me = this;

    let isThere02 = true;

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
      if (record.get("DELETE_FLAG") == true) {
        if (record.get("ORDER_QTY") > 0) {
          showToast("알림", "발주건은 삭제할 수 없습니다.");
          return;
        }
      }
    }
    return isThere02;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_DELETE()
   * 내용설명 : 구매요청 삭제 버튼
   *-------------------------------------------------------------------------*/
  onBtn_DELETE: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore("gridStore_02");
    console.log("**onBtn_DELETE**");
    // if (!me.rRecord) {
    //   Ext.Msg.alert("알림", "소요자재내역을 선택하세요.");
    //   return;
    // }

    // var selectedRecords = store.queryBy(function (record) {
    //   return record.get("DELETE_FLAG") === true;
    // });
    // console.log("selectedRecords.getCount():", selectedRecords.getCount());
    // if (selectedRecords.getCount() === 0) {
    //   Ext.Msg.alert("알림", "삭제할 품목을 선택하세요.");
    //   return;
    // }
    var deleteCnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      rec = store.getAt(i);
      if (rec.get("DELETE_FLAG")) {
        deleteCnt++;
      }
    }
    console.log("deleteCnt:", deleteCnt);
    if (deleteCnt == 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("삭제 할 데이타가 없습니다."));
      return;
    }

    store.each(function (record) {
      if (record.get("DELETE_FLAG") == true) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "구매요청을 삭제 하시겠습니까? <br>※ 선택된 값만 적용됩니다.",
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
    var store = me.getViewModel().getStore("gridStore_02");
    var sm = grid.getSelectionModel().getSelection()[0];

    //		 그리드 유효성 체크!
    if (!me.onCheckDelete()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_IUD",
      params: {
        TMA103VO: Ext.encode(me.onItemDelete()),
      },
      success: function (response) {
        showToast(replaceLocale("알림"), replaceLocale("삭제 하였습니다."));
        me.getView().getEl().unmask();
        me.onBtn_MoveOutPlan();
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

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.get("DELETE_FLAG") == true) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("PURCHASE_REQ_NO", record.get("PURCHASE_REQ_NO"));
        record.set("PURCHASE_CNFRM_NO", record.get("PURCHASE_CNFRM_NO"));
        record.data.REQ_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
        record.set("REQ_EMP_CODE", gUserId);
        record.set("REQ_DEPT_CODE", gDeptCode);
        record.set("PLANT_CODE", me.getView().down("#cboPlant").getValue());
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "D");

        items.push(record.data);
      }
    }

    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WMA103()
   * 내용설명 : 구매 요청 생성으로 이동
   *-------------------------------------------------------------------------*/
  onBtn_Move_WCO315: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "소요자재내역을 선택하세요.");
      return;
    }

    if (!me.rRecord02) {
      Ext.Msg.alert("알림", "품목코드를 클릭 후 눌러주세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WCO315_VW");
    if (!childNode) {
      var xtype = onCreateTap("WCO315_VW", "구매단가등록");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord02;
      tabPanel.getActiveTab().getController().onView2(me.rRecord02.get("MATERIAL_CODE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord02;
      tabPanel.getActiveTab().getController().onView2(me.rRecord02.get("MATERIAL_CODE"));
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WCO319()
   * 내용설명 : 자재마스터로 이동 (구매소요일 변경)
   *-------------------------------------------------------------------------*/
  onBtn_Move_WCO319: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert("알림", "소요자재내역을 선택하세요.");
      return;
    }

    if (!me.rRecord02) {
      Ext.Msg.alert("알림", "품목코드를 클릭 후 눌러주세요.");
      return;
    }

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WCO319_VW");
    if (!childNode) {
      var xtype = onCreateTap("WCO319_VW", "자재마스터등록");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord02;
      tabPanel.getActiveTab().getController().getView().down("#combo_01").setValue(""); // 품목코드 전체 조회를 위해서 품목계정 combo 공란 처리 필요
      tabPanel.getActiveTab().getController().onView3(me.rRecord02.get("MATERIAL_CODE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord02;
      tabPanel.getActiveTab().getController().getView().down("#combo_01").setValue("");
      tabPanel.getActiveTab().getController().onView3(me.rRecord02.get("MATERIAL_CODE"));
    });
  },

  // 소요자재 내역 집계 btn
  //  onBtn_MoveOutPlan: function (btn) {
  //    var me = this;
  //    var orderNo = false; // 수주번호
  //    var orderNoFlag = false; // 서로 다른 수주번호 유무 확인용 변수
  //
  //    var selectStore = me.getViewModel().getStore("gridStore_01"); // 메인 그리드(상단)
  //    var outStore = me.getViewModel().getStore("gridStore_02"); // 그리드(하단)
  //
  //    if (!me.rRecord) {
  //      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("대상을 선택하세요."));
  //      return;
  //    }
  //
  //    selectStore.each(function (rec) {
  //      if (rec.get("SELECT")) {
  //        if (orderNo == false) {
  //          orderNo = rec.get("ORDER_NO");
  //        }
  //        console.log(orderNo);
  //        console.log(rec.get("ORDER_NO"));
  //        if (orderNo != rec.get("ORDER_NO")) {
  //          Ext.Msg.alert("알림", "수주번호가 서로 다릅니다. <br>수주번호를 확인해주세요.");
  //          orderNoFlag = false;
  //          return;
  //        }
  //        orderNoFlag = true;
  //      }
  //    });
  //
  //    if (outStore.getCount() > 0) {
  //      outStore.removeAll();
  //      outStore.clearData();
  //    }
  //
  //    if (orderNoFlag) {
  //      // (selectRecords.length > 0) {
  //
  //      var selectRecords = [];
  //
  //      for (var i = 0; i < selectStore.getCount(); i++) {
  //        var record = selectStore.getAt(i);
  //
  //        if (record.get("SELECT")) {
  //          selectRecords.push(record);
  //        }
  //      }
  //
  //      var allValue = "";
  //      for (var j = 0; j < selectRecords.length; j++) {
  //        var record = selectRecords[j];
  //        allValue += record.get("ORDER_NO") + record.get("ORDER_HISTNO") + record.get("ORDER_SEQNO");
  //        if (j < selectRecords.length - 1) {
  //          allValue += ","; // 각 값들을 구분하기 위한 콤마 추가
  //        }
  //      }
  //
  //      var ckNoShow = me.getView().down("#ck_NoShow").getValue(); // 체크박스가 체크되었는지 확인 (완료건 안보이기)
  //
  //      // 완료건은 안보이게
  //      if (ckNoShow) {
  //        outStore.load({
  //          url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_03_LIST",
  //          params: {
  //            FACTORY_CODE: gFactoryCode,
  //            OPMAN_CODE: gUserId,
  //            FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
  //            TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
  //            ALL: allValue,
  //          },
  //          waitMsg: "집계중...",
  //          success: function (fp, res) {
  //            var obj = JSON.parse(res.response.responseText);
  //          },
  //          failure: function (response, request) {
  //            Ext.Msg.alert(
  //              "시스템",
  //              "집계하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
  //            );
  //            return;
  //          },
  //        });
  //      }
  //      // 완료건 보이게
  //      else {
  //        outStore.load({
  //          url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_02_LIST",
  //          params: {
  //            FACTORY_CODE: gFactoryCode,
  //            OPMAN_CODE: gUserId,
  //            FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
  //            TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
  //            ALL: allValue,
  //          },
  //          waitMsg: "집계중...",
  //          success: function (fp, res) {
  //            var obj = JSON.parse(res.response.responseText);
  //          },
  //          failure: function (response, request) {
  //            Ext.Msg.alert(
  //              "시스템",
  //              "집계하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
  //            );
  //            return;
  //          },
  //        });
  //      }
  //    }
  //  },

  // 소요자재 내역 집계 btn
  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down("#grid_01"); // 메인 화면
    var selectStore = selectGrid.getStore();

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    var form = me.getView().down("#form_Main").getForm();

    var selectRecords = [];

    for (var i = 0; i < selectStore.getCount(); i++) {
      var record = selectStore.getAt(i);

      if (record.get("SELECT")) {
        isThere = true;
        selectRecords.push(record);
      }
    }

    if (!isThere) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("대상을 선택하세요."));
      return;
    }

    if (selectRecords.length > 0) {
      var allValue = "";
      for (var j = 0; j < selectRecords.length; j++) {
        var record = selectRecords[j];
        allValue += record.get("ORDER_NO") + record.get("ORDER_HISTNO") + record.get("ORDER_SEQNO");
        if (j < selectRecords.length - 1) {
          allValue += ","; // 각 값들을 구분하기 위한 콤마 추가
        }
      }

      var ckNoShow = me.getView().down("#ck_NoShow").getValue(); // 체크박스가 체크되었는지 확인

      if (ckNoShow) {
        store.load({
          url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_03_LIST",
          params: {
            FACTORY_CODE: gFactoryCode,
            OPMAN_CODE: gUserId,
            FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
            TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
            ALL: allValue,
          },
          waitMsg: "집계중...",
          success: function (fp, res) {
            var obj = JSON.parse(res.response.responseText);
          },
          failure: function (response, request) {
            Ext.Msg.alert(
              "시스템",
              "집계하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
            return;
          },
        });
      } else {
        store.load({
          url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_02_LIST",
          params: {
            FACTORY_CODE: gFactoryCode,
            OPMAN_CODE: gUserId,
            FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
            TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
            ALL: allValue,
            SEARCH_ITEM_NAME: me.getView().down("#searchField").getValue(),
          },
          waitMsg: "집계중...",
          success: function (fp, res) {
            var obj = JSON.parse(res.response.responseText);
          },
          failure: function (response, request) {
            Ext.Msg.alert(
              "시스템",
              "집계하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
            return;
          },
        });
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "수주일", menu);
    } else if (btn.itemId == "btn_SearchDate02") {
      me.onSet_BtnText02(btn, "납기일", menu);
    } else if (btn.itemId == "btn_SearchDate03") {
      me.onSet_BtnText03(btn, "조회기준일", menu);
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_BtnText()
   * 내용설명 : 수주일 세팅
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
   * 이벤트명 : onSet_BtnText02()
   * 내용설명 : 납기일 세팅
   *-------------------------------------------------------------------------*/
  onSet_BtnText02: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == "00") {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate03") {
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
   * 이벤트명 : onSet_BtnText03()
   * 내용설명 : 조회기준일 세팅
   *-------------------------------------------------------------------------*/
  onSet_BtnText03: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == "00") {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate02") {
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

    // me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchMaterialCode").getValue(),
      search2 = me.getView().down("#serchMeterialName").getValue(),
      search3 = me.getView().down("#searchMaterialSpec").getValue(),
      search4 = me.getView().down("#serchOrderNo").getValue();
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

    me.getView().down("#serchMaterialCode").setValue("");
    me.getView().down("#serchMeterialName").setValue("");
    me.getView().down("#searchMaterialSpec").setValue("");
    me.getView().down("#serchOrderNo").setValue("");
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

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);
    me.rCustCode = record.get("CUSTOMER_CODE");

    var order_no = record.get("ORDER_NO");
    for (var i = 0; i < store.getCount(); i++) {
      var currentRecord = store.getAt(i);

      if (order_no === currentRecord.get("ORDER_NO")) {
        currentRecord.set("SELECT", checked);
      } else {
        currentRecord.set("SELECT", false);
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
    } else if (location.itemId == "tfCustName") {
      me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
    }
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.itemId) {
      case "tfCustName": {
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
      case "tf_WareCode": {
        // var win;
        // if (!win) {
        //   win = Ext.create("iPlusERP.view.common.window.AddWareHouse");
        //   win.getController().pCtrl = me;
        //   win.getController().pLocation = field;
        //   win.getController().pTypeFlag = "1,2,3";
        // }
        // win.show();
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pSingleFlag = "1";
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().pParam3 = "ALL";
          win.getController().pParam4 = "1,2,3";
          win.down("#panel_BtnAll").setHidden(true);
          win.down("#grid_02").setHidden(true);
          win.getController().onStoreCombo_02();
        }
        win.show();
      }
      case "tf_UseName": {
        var win;
        if (!win) {
          win = Ext.create({ xtype: "FrmSY108_Window" });
          win.fireEvent("setView", me, "426", field);
        }
        win.show();
      }
    }
  },
  //   /*-------------------------------------------------------------------------
  //  * 이벤트명 : onSetSingleWareHouse
  //  * 내용설명 : 창고 일괄적용시 도움창
  //  *-------------------------------------------------------------------------*/
  //   onSetSingleWareHouse: function (field, pRecord) {
  //     var me = this;

  //     var grid = me.getView().down("#grid_02"); // 
  //     var record = grid.getSelectionModel().getSelection()[0];

  //     //일괄 적용  창고
  //     if (field.itemId == "tf_WareCode") {
  //       me.getView().down("#tf_WareCode").setValue(pRecord.get("WAREHOUSE_NAME"));
  //       me.getView().down("#tf_WareCode").setCodeValue(pRecord.get("WAREHOUSE_CODE"));
  //     }
  //     // 그리드
  //     else {
  //       record.set("WAREHOUSE_CODE", pRecord.get("WAREHOUSE_CODE"));
  //       record.set("WAREHOUSE_NAME", pRecord.get("WAREHOUSE_NAME"));
  //     }
  //   },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WORK_Single()
   * 내용설명 : 그리드 창고선택시 도움창 || 창고 일괄적용시 도움창
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    switch (pRocation.itemId) {
      case 'WareHouseName':
        var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
        sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        break;
      case 'tf_WareCode':
        me.getView().down("#tf_WareCode").setValue(record.get("WAREHOUSE_NAME"));
        me.getView().down("#tf_WareCode").setCodeValue(record.get("WAREHOUSE_CODE"));
        break;
    }

  },

  onOpen_Window: function (c) {
    var me = this;

    if (c.itemId == "col_useName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "WareHouseName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,2,3";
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
      case "col_useName":
        var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
        sm.set("USE_CODE", rec.get("CODE_ID"));
        sm.set("USE_NAME", rec.get("CODE_NAME"));
        break;
      case 'tf_UseName':
        me.getView().down("#tf_UseName").setValue(rec.get("CODE_NAME"));
        me.getView().down("#tf_UseName").setCodeValue(rec.get("CODE_ID"));
        break;
    }
    ct.getView().close();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer()
   * 내용설명 : 구성품 문자열 찾기
   *-------------------------------------------------------------------------*/
  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down("#searchField").getValue();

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
});
