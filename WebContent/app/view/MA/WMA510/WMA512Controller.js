Ext.define("iPlusERP.controller.MA.WMA510.WMA512Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA512",
  rRecord: false,
  rSelect: 0,
  rSelectKey: false,
  init: function () {
    this.control({
      "WMA512 #grid_01": {},
      "WMA512 #grid_02": {
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
        cellclick: "onCellClick",
      },
      "WMA512 button": {
        click: "onBtnClick",
      },
    });

    this.onInit();
  },
  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    me.rRecord = record;
  },
  onInit: function () {
    var me = this;
  },

  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var sm = context.record;
    var mainNo = me.getView().down("#tfOutputNo").getValue();

    if (mainNo != "") {
      Ext.Msg.alert("알림", "입고처리된 품목은 수정이 불가능합니다.<br>삭제후 다시 처리하세요.");
      return false;
    }
  },
  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        TO_DATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        OUTPUT_REQ_NO: me.getView().down("#txtOutputReqNo").getValue(),
        T_ORDER_NO: me.getView().down("#txtTOrderNo").getValue(),
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),

        WAREHOUSE_NAME: me.getView().down("#txtInWareHouse").getValue(),
        CUSTOMER_NAME: me.getView().down("#txtCustomerName").getValue(),
        PLANT_CODE: "",
        BASE_NAME: me.getView().down("#serchReqName").getValue(),
        DEPARTMENT_NAME: "",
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

  onView_01: function (output_no) {
    var me = this;
    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    store.load({
      params: {
        OUTPUT_NO: output_no,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().down("#tfOutputNo").setValue("");
            store.removeAll();
            store.clearData();
            return;
          }
        }
      },
    });
  },

  /*==============================================
   * 저장
   *==============================================*/
  onReg: function () {
    var me = this;

    //유효성검사
    if (!me.onRegCheck()) {
      return;
    }

    var isThare = false;

    var grid = this.getView().down("#grid_02");
    var store = grid.getStore();

    if (me.onItemWMA512_Main() == null) {
      showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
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
        console.log(btn.text);
        if (btn == "yes") {
          me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
          Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_IUD",
            params: {
              MAIN: Ext.encode(me.onItemWMA512_Main()),
              DETAIL: Ext.encode(me.onItemWMA512_Detail()),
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
              console.log(obj.OUTPUT_NO);
              me.getView().down("#tfOutputNo").setValue(obj.OUTPUT_NO);
              me.onView_01(obj.OUTPUT_NO);
              showToast(TITLE_INFO, MESSAGE_REG);
              me.getView().getEl().unmask();
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  /*==============================================
   * 메인 데이타 오브젝트 생성
   ==============================================*/
  onItemWMA512_Main: function () {
    var me = this;
    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();
    // var DEPT_CODE = me.getView().down('#txtRegOrderDeptCode').getValue();
    var PLANT_CODE = gPlantCode;
    var REG_DATE = Ext.util.Format.date(me.getView().down("#dfOutputDate").getValue(), "Ymd");

    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.OUTPUT_NO = me.getView().down("#tfOutputNo").getValue();
    record.OUTPUT_DATE = REG_DATE;
    record.OPMAN_CODE = gUserId;
    record.IRU = "IU";

    return record;
  },
  /*==============================================
   * 상세 데이타 오브젝트 생성
   ==============================================*/
  onItemWMA512_Detail: function () {
    var me = this;
    var grid = me.getView().down("#grid_02");
    const store = grid.getStore();
    let items = [];
    var modifiedRecords = store.getModifiedRecords(); //수정여부확인
    var removedRecords = store.getRemovedRecords(); //삭제여부확인

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      return items;
    }
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        record.set("IRU", "IU");
        record.set("OPMAN_CODE", gUserId);
        record.set("OUTPUT_SEQNO", i + 1);
        record.set("SAVE_TIME_STOCK_QTY", 0);
        items.push(record.data);
        console.log(record);
      }
    }

    return items;
  },
  /*==============================================
   * 삭제
   *==============================================*/
  onDelete: function () {
    var me = this;
    var isThare = false;
    let items = [];

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get("DELETE")) {
        isThare = true;
        return;
      }
    });

    if (!isThare) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    store.each(function (record) {
      if (record.get("DELETE")) {
        record.set("FCTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("IRU", "D");
        items.push(record.data);
        store.remove(record);
      }
    });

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
        console.log(btn.text);
        if (btn == "yes") {
          me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
          Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_IUD",
            params: {
              DELETE: Ext.encode(items),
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

              me.onView_01(me.getView().down("#txtOutputNo").getValue());
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },
  /* 신규버튼 이벤트 */
  onNew: function () {
    var me = this;

    me.rSelectKey = false;
    me.rRecord = false;

    var grid = me.getView().down("#grid_02");
    var form = me.getView().down("#form_Main");

    form.getForm().reset();
    grid.getStore().removeAll(); // 세부내역 초기화
    grid.getStore().clearData(); // 세부내역 초기화

    form.getForm().findField("M_OUTPUT_DATE").setValue(new Date());

    me.rRecord = false;
  },

  /* 버튼클릭 이벤트 */
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_AddMaterial":
        me.onBtn_AddMaterial(btn); // 품목 추가
        break;
      case "btn_Apply":
        me.onBtn_Menu_Click(btn);
        break;
      case "btn_Search":
        me.onView_SearchField(btn);
        // me.onView();
        break;
      case "btn_SearchReset":
        me.onReset_SearchField(btn);
        break;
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
      case "btn_PrtBarcode": {
        me.onBtn_PrtBarcode(btn);
        break;
      }
    }
  },

  onBtn_PrtBarcode: function () {
    var me = this;
    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    if (me.onItemsBarcode().length == 0) {
      showToast("알림", "출력할 내용이 없습니다.");
      return;
    } else {
      /*1. 테이블에 데이타를 쌓는다*/
      Ext.Ajax.request({
        method: "POST",
        url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA512_BARCODE_IUD",
        params: {
          data: Ext.util.JSON.encode(me.onItemsBarcode()),
        },
        success: function (response) {
          /*2.바코드를 출력한다.*/
          var w = window.open("", "viewer");
          var url = Ext.manifest.reportUrl + "MA/WMA500/WMA512_REPORT.jsp?";
          var form = document.getElementById("print_Label_TMA512");

          form.action = url;
          form.target = "viewer";
          form.method = "post";
          form.EMPLOYEE_NO.value = gUserId;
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
    }
  },
  onItemsBarcode: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_02");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      var rec = record.copy(null);

      if (record.get("PRINT_FLAG")) {
        /*레코드에 없는 값을 세팅한다.*/
        rec.set("EMPLOYEE_NO", gUserId);
        rec.set("SEQ", i + 1);
        rec.set("LOT_INFO", record.get("LOT_INFO"));
        rec.set("LOT_SEQ", 0);
        rec.set("LOT_QTY", record.get("OUTPUT_QTY"));
        rec.set("OUT_BOX_QTY", 0);
        rec.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        rec.set("MANUFACTORY_NAME", record.get("MANUFACTORY"));
        rec.set("BIGO", record.get("REFE"));
        rec.set("SERIAL_NO", record.get("SERIAL_NO"));
        items.push(rec.data);
      }
    }
    return items;
  },
  /*============================================
   * 이벤트명 : onBtn_MoveOutPlan()
   * 내용설명 : 기타입고의뢰대상 적용
   *============================================*/
  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down("#grid_01");
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_02");
    var outStore = outGrid.getStore();
    var selectRecrods = [];

    var form = me.getView().down("#form_Main").getForm();
    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    for (var i = 0; i < selectStore.getCount(); i++) {
      var record = selectStore.getAt(i);
      var cRecord = record.copy(null);

      if (record.get("SELECT")) {
        isThere = true;

        var searchRecord = outStore.findRecord("RECORD_KEY", record.get("RECORD_KEY"));

        if (!searchRecord) {
          cRecord.set("OUTPUT_NO", "");
          cRecord.set("OUTPUT_SEQNO", 0);
          cRecord.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dfOutputDate").getValue(), "Ymd"));
          cRecord.set("IUD", "IU");
          cRecord.set("OPMAN_CODE", gUserId);
          cRecord.set("INPUT_UPRICE", 0);
          cRecord.set("INPUT_AMOUNT", 0);
          cRecord.set("TAGET_VC_FLAG", 0);
          cRecord.set("OUTPUT_QTY", record.get("ORDER_QTY"), { dirty: false });
          cRecord.set("OUTPUT_UNIT_QTY", record.get("ORDER_UNIT_QTY"), { dirty: false });
          cRecord.set("SAVE_TIME_STOCK_QTY", record.get("NOW_QTY"));
          selectRecrods.push(cRecord);
          console.log(selectRecrods);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "입고처리대상을 선택하세요.");
      return;
    }

    if (form.findField("M_OUTPUT_NO").getValue() != "") {
      if (outStore.getCount() > 0) {
        outStore.removeAll();
        outStore.clearData();
      }
    }

    outStore.add(selectRecrods);

    //리셋은 맨 마지막에 처리
    form.reset();

    me.rSelectKey = false;
    // form.loadRecord(selectRecrods[0]);
    form.findField("M_OUTPUT_DATE").setValue(new Date());
    // form.findField('CUSTOMER_CODE').setValue(me.rCustCode);
    // form.findField('SELECT_CUSTOMER_CODE').setValue(me.rCustCode);
    // form.findField('SELECT_CUSTOMER_NAME').setValue(me.rCustName);
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#txtOutputReqNo").getValue();
    var search2 = me.getView().down("#serchReqName").getValue();
    var search3 = me.getView().down("#txtCustomerName").getValue();
    var search4 = me.getView().down("#txtInWareHouse").getValue();
    var search5 = me.getView().down("#txtTOrderNo").getValue();
    var search6 = me.getView().down("#txtOutputNo").getValue();

    if (search1 || search2 || search3 || search4 || search5 || search6) {
      btn.up("button").setText("검색어 설정됨");
    } else {
      btn.up("button").setText("검색어");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue(),
      opt2 = me.getView().down("#cbo_WareHouse_Out").getValue(),
      opt3 = me.getView().down("#cbo_WareHouse_In").getValue();
    if (opt1 || opt2 || opt3) {
      btn.up("button").setText("등록여부 설정됨");
    } else {
      btn.up("button").setText("등록여부");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("등록여부");

    me.getView().down("#cbo_WareHouse_In").setValue("");
    me.getView().down("#cbo_WareHouse_Out").setValue("");
    me.getView().down("#cboPlant").setValue("");
  },
  onReset_SearchField: function (btn) {
    var me = this;

    btn.up("button").setText("검색어");

    me.getView().down("#txtOutputNo").setValue("");
    me.getView().down("#txtOutputReqNo").setValue("");
    me.getView().down("#txtTOrderNo").setValue("");
    me.getView().down("#serchReqName").setValue("");
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;
    var btn = menu.up("button");
    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "입고의뢰일자", menu);
    }
  },
  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = new Date(),
      fromDate = new Date(),
      toDate = new Date(),
      gubun = menu.gubun;

    if (gubun == "00") {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);
      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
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
  /*============================================
   * 이벤트명 : onOpenWindow()
   * 내용설명 : 도움창 생성
   *============================================*/
  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == "tfOutputNo") {
      var win = Ext.create("Ext.window.Window", {
        title: "기타입고현황",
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
            xtype: "WMA513",
          },
        ],
        bbar: [
          "->", // 오른쪽 정렬
          {
            text: replaceLocale("조회"),
            ui: "default-small",
            handler: function () {
              win.down("WMA513").getController().onView(); // 조회 동작 실행
            },
          },
          {
            text: replaceLocale("닫기"),
            ui: "default-small",
            handler: function () {
              win.close(); // 창 닫기 동작
            },
          },
        ],
      });
      win.show();
      win.down("commonToolbar2").setHidden(true);
      win.down("WMA513").down("#btn_Move_WMA511").setHidden(true);
      win.down("WMA513").down("#btn_Move_WMA512").setHidden(true);
      win.down("WMA513").getController().onView();

      win.down("#grid_01").on("itemdblclick", function (view, record, item, index, e, eOpts) {
        // me.rSelectKey = gFactoryCode + "/" + record.get("OUTPUT_NO");
        me.getView().down("#tfOutputNo").setValue(record.get("OUTPUT_NO"));
        me.onView_01(record.get("OUTPUT_NO"));

        win.close();
      });
    } else if (c.itemId == "col_customerName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "col_WareHouse_In") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "WareHouse_In";
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,3";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_WareHouse_Out") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "WareHouse_Out";
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,3";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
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
        controller: "WSA322", // 컨트롤러 추가
        items: [
          {
            xtype: "WSA322_VW",
            columns: [],
          },
        ],
        bbar: [
          "->",
          {
            xtype: "button",
            text: "조회",
            iconCls: "x-fa fa-search",
            ui: "btnCls_other2",
            handler: function () {
              if (win) {
                var controller = win.getController();
                console.log(controller);
                if (controller && typeof controller.onView === "function") {
                  controller.onView();
                } else {
                  console.error("onView 함수가 정의되지 않았거나, 컨트롤러가 존재하지 않습니다.");
                }
              } else {
                console.error("win 객체가 존재하지 않습니다.");
              }
            },
          },
          {
            xtype: "button",
            text: "닫기",
            ui: "btnCls_other2",
            handler: function () {
              win.close();
            },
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
        var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
        console.log(record);
        sm.set("T_ORDER_NO", record.get("ORDER_NO"));
        sm.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
        sm.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
        sm.set("T_ITEM_CODE", record.get("ITEM_CODE"));
        sm.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
        win.close();
      });
    } else if (c.itemId == "col_LotInfo") {
      var grid = me.getView().down("#grid_02");
      var sm = grid.getSelectionModel().getSelection()[0];

      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmSY114_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        //				win.down('#grid_01').columnManager.getHeaderByDataIndex('SELECT').setHidden(true);
        win.down("#tf_Search").setValue(sm.get("MATERIAL_CODE"));
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "col_LocationName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddLocation");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = true;
        win.getController().pWareHouseCode = me.rRecord.get("IN_WAREHOUSE_CODE");
        win.getController().pMaterialCode = "";
        win.getController().pGubun = "0";
      }
      win.show();
    }
  },

  onView_OutMain: function (factoryCode, inputNo) {
    var me = this;

    var store = me.getViewModel().getStore("formStore_OutExe");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: inputNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var form = me.getView().down("#form_Main").getForm();
          form.loadRecord(records[0]);

          me.rCustCode = "";
          me.rCustName = "";
          form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
          form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OutMain()
   * 내용설명 : 입고등록 세부사항 조회
   *-------------------------------------------------------------------------*/
  onView_OutDetail: function (factoryCode, inputNo) {
    var me = this;

    me.rSelectKey = factoryCode + "/" + inputNo;
    var store = me.getViewModel().getStore("gridStore_OutExe2");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: inputNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }
          me.getView().down("#tfInputNo").setValue(inputNo);
        }
      },
    });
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
    }
    ct.getView().close();
  },

  /*============================================
   * 이벤트명 : onRegCheck()
   * 내용설명 : 저장전 유효성 체크
   *============================================*/
  onRegCheck: function () {
    var me = this;

    let isThere = true;

    // if (gUserId != me.getView().down('#txtRegOrderChargeNo').getValue()) {
    //   showToast('알림', '본인의 작성한 내역이 아닙니다. 수정할 수 없습니다.');
    //   isThere = false;
    //   return;
    // }

    const grid = me.getView().down("#grid_02");
    const store = grid.getStore();
    var REG_DATE = me.getView().down("#dfOutputDate").getValue();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      //품목
      if (record.get("MATERIAL_CODE") == "") {
        showToast("알림", "품목은 필수입력 항목입니다.");
        isThere = false;
        return;
      }
      //수량
      if (record.get("ORDER_QTY") == 0) {
        showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + " 입고수량은 필수입력 항목입니다.");
        isThere = false;
        return;
      }
      if (record.get("IN_BOX_QTY") == 0) {
        showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + " 포장수량은 필수입력 항목입니다.");
        isThere = false;
        return;
      }

      //사용용도
      if (record.get("USE_CODE") == "") {
        showToast("알림", record.get("MATERIAL_NAME") + " 품목의 " + " 사용용도는 필수입력 항목입니다.");
        isThere = false;
        return;
      }
      //입고창고
      if (record.get("IN_WAREHOUSE_CODE") == "") {
        showToast("알림", record.get("MATERIAL_NAME") + " 품목의" + " 입고창고는 필수입력 항목입니다.");
        isThere = false;
        return;
      }
      console.log("IN_WL_CODE: ", record.get("IN_WL_CODE"));
      console.log("OUT_WL_CODE: ", record.get("OUT_WL_CODE"));
      if (record.get("IN_WL_CODE") == "") {
        showToast("알림", record.get("MATERIAL_NAME") + " 품목의" + " 저장위치는 필수입력 항목입니다.");
        isThere = false;
        return;
      }
    }
    return isThere;
  },
  /*============================================
   * 이벤트명 : onEdit()
   * 내용설명 : 단가 변경시 금액계산
   *============================================*/
  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (editor.grid.itemId == "grid_02") {
      if (
        context.field == "INPUT_UPRICE" ||
        context.field == "INPUT_AMOUNT" ||
        context.field == "OUTPUT_UNIT_QTY" ||
        context.field == "OUTPUT_QTY"
      ) {
        if (context.record.get("UNIT") === "002") {
          context.record.set(
            "INPUT_AMOUNT",
            context.record.get("INPUT_UPRICE") * context.record.get("OUTPUT_UNIT_QTY")
          );
        } else {
          context.record.set("INPUT_AMOUNT", context.record.get("INPUT_UPRICE") * context.record.get("OUTPUT_QTY"));
        }
      }
    }
  },

  onSetSingleCustomer: function (location, record) {
    var me = this;

    if (location.xtype == "textfield") {
      var sm = me.getView().down("#grid_02").getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
    // else {
    //   var sm = location.getSelectionModel().getSelection()[0];
    //   sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
    //   sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    // }
  },
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;
    console.log(pRocation);
    console.log(record);
    console.log(Param);
    if (pRocation.xtype != "textfield") {
      if (Param == "Location") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("WL_CODE", record.get("WL_CODE"));
        sm.set("WL_NAME", record.get("WL_NAME"));
      } else if (Param == "WareHouse_Out") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));

        sm.set("OUT_WL_CODE", "000000");
        sm.set("OUT_WL_NAME", "미적용");
      } else if (Param == "WareHouse_In") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("IN_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("IN_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        sm.set("IN_WL_CODE", "000000");
        sm.set("IN_WL_NAME", "미적용");
      }
    }
  },
  onSet_Lot_Single: function (pRocation, record) {
    var me = this;

    var grid = pRocation.up("grid");

    if (pRocation.itemId == "col_LotInfo") {
      var sm = grid.getSelectionModel().getSelection()[0];
      sm.set("LOT_INFO", record.get("LOT_NO"));
      sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("OUT_WL_CODE", record.get("WL_CODE"));
      sm.set("OUT_WL_NAME", record.get("WL_NAME"));
      //sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    }
  },
  /*저장위치 세팅 */
  onSetSingleLocation: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set("IN_WL_CODE", pRecord.get("WL_CODE"));
    record.set("IN_WL_NAME", pRecord.get("WL_NAME"));
  },
});
