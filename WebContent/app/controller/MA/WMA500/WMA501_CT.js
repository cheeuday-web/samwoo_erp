Ext.define("iPlusERP.controller.MA.WMA500.WMA501_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA501_CT",

  rSelect: 0,
  rRecord: false,
  rCustCode: false,
  rWareHouseCode: false,
  rSelectKey: false,
  rSelectRecord: false,
  isThere: true,
  rNowQty: 0,

  searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
  searchStr: "", //검색한 문자열

  init: function () {
    this.control({
      WMA501_VW: {},

      "WMA501_VW grid": {
        select: this.onSelect,
        beforeedit: this.onBeforeEdit,
      },
      "WMA501_VW button": {
        click: this.onBtn_Click,
      },
      "WMA501_VW combo": {
        change: this.onComboChange,
      },
      "WMA501_VW #tf_searchString": {
        change: this.onChange,
        keyup: this.onKeyUp_SearchString,
      },
    });

    //추후에 주석해제 해야함(2023.06.21)
    //		this.onSet_ComboWAREHOUSE();
    this.onSet_Plant();
    this.onSet_Value();
    //		this.onSet_BeginValue();

    this.getView().down("#tf_ChargeName").setValue(gBaseName);
    this.getView().down("#tf_ChargeCode").setValue(gUserId);
  },

  onChange: function (field, value) {
    var me = this;
    var grid = me.getView().down("#mainGrid");

    switch (field.itemId) {
      case "tf_searchString": {
        if (value == "") {
          field.getTrigger("clear").hide();
        } else {
          field.getTrigger("clear").show();
        }
        break;
      }
    }
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue("");
  },

  onComboChange: function (field, value) {
    var me = this;
    // switch (field.itemId) {
    //   case "combo_Plant":
    //     // me.onSet_ComboWAREHOUSE();
    //     break;
    // }
  },
  onKeyUp_SearchString: function (field, event, options) {
    var me = this;
    var grid = me.getView().down("#grid_Req");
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
        var value = record.get("MATERIAL_CODE");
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

  strMarkRedPlus: function (search, subject) {
    if (regExp_escape(search)) {
      return subject;
    }
    return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:red;'><b>$1</b></span>");
  },
  onRenderer_Search2: function (value, meta, record) {
    var me = this;
    var grid = me.getView().down("#grid_Req");

    var searchString = me.getView().down("#tf_searchString").getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }

    return value;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#grid_Req");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (me.getView().down("#tf_ChargeCode").getValue().trim() != gUserId) {
      showToast("알림", " 본인의 작성 내역이 아닙니다. 수정할 수 없습니다.");
      return false;
    }

    if (Number(sm.get("OUTPUT_QTY") > 0)) {
      showToast("알림", "자재출고처리된 품목은 수정이 불가능합니다.");
      return false;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_cboStore_OrderGBN()
   * 내용설명 : 발주구분 콤보박스세팅
   *-------------------------------------------------------------------------*/
  onSet_cboStore_OrderGBN: function () {
    //발주구분
    var me = this;

    var store = this.getViewModel().getStore("cboStore_OrderGBN");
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

  // onSet_ComboWAREHOUSE: function () {
  //   var me = this;

  //   var store = this.getViewModel().getStore("cboStore_WAREHOUSE");

  //   store.load({
  //     params: {
  //       FACTORY_CODE: gFactoryCode,
  //       PLANT_CODE: gPlantCode,
  //       TYPE_FLAG: "",
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         me.getView().down("#cbo_WareHouse").setValue(records[0]);
  //         me.rWareHouseCode = records[0].get("WAREHOUSE_CODE");
  //       }
  //     },
  //   });
  // },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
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
    var form = me.getView().down("#form_Main");

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form.getForm().reset();
    me.getView().down("#grid_Req").getStore().removeAll(); // 세부내역 초기화
    me.getView().down("#grid_Req").getStore().clearData(); // 세부내역 초기화

    // me.getView().down("#cbo_WareHouse").setValue(me.rWareHouseCode);
    me.getView().down("#dfRegDate").setValue(getServerDateSync());
    me.getView().down("#tf_ChargeName").setValue(gBaseName);
    me.getView().down("#tf_ChargeCode").setValue(gUserId);
    me.getView().down("#combo_Plant").setValue(gPlantCode);
  },

  onView: function () {
    var me = this;
  },

  onBtn_Click: function (btn) {
    var me = this;
    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();

    switch (btn.itemId) {
      case "btn_AddMaterial": {
        if (me.getView().down("#tf_MainNo").getValue() != "") {
          me.onNew();
          me.onBtn_AddMaterial(btn);
          break;
        } else {
          me.onBtn_AddMaterial(btn);
          break;
        }
      }
      case "btn_Apply_01": {
        if (store.getCount() === 0) {
          Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          rec.set("WAREHOUSE_CODE", me.getView().down("#cbo_WareHouse_Req").getValue());
          rec.set("WAREHOUSE_NAME", me.getView().down("#cbo_WareHouse_Req").getRawValue());
          rec.set("WL_CODE", "000000");
          rec.set("WL_NAME", "미적용");
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("의뢰창고 적용완료"));
        break;
      }
      case "btn_Apply_OutDate": {
        if (store.getCount() === 0) {
          Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          rec.set("OUT_DATE", me.getView().down("#df_OutDate").getValue());
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("불출요청일 적용완료"));
        break;
      }
      case "btn_Apply_UseCode": {
        var detailStore = me.getView().down("#grid_Req").getStore();

        if (store.getCount() === 0) {
          Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          rec.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
          rec.set("USE_NAME", me.getView().down("#txtUseName").getValue());
        }
        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("사용용도 적용완료"));
        break;
      }
      case "btn_OrderNo": {
        me.onSet_OrderNo(btn); // 선택사항 초기화
        break;
      }
    }
  },
  //선택한 수주번호를 전체적용한다.
  onSet_OrderNo: function () {
    var me = this;
    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();

    if (store.getCount() === 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
      return;
    }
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
      items: [
        {
          xtype: "WSA322_VW",
          columns: [],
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
      var sm = me.getView().down("#grid_Req").getSelectionModel().getSelection()[0];
      for (i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("T_ORDER_NO", record.get("ORDER_NO"));
        rec.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
        rec.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
        rec.set("T_ITEM_CODE", record.get("ITEM_CODE"));
        rec.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
      }

      win.close();
    });
  },
  onBtn_AddMaterial: function (btn) {
    var me = this;
    var win;
    if (!win) {
      win = Ext.create("iPlusERP.view.common.window.AddMaterial");
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up("grid");
      win.getController().pOverapFlag = true;
      win.getController().pParam1 = "";
      win.getController().pParam2 = "";
      win.getController().pParam3 = "";

      // 하단 바(footer toolbar) 가져오기
      var bbar = win.down("toolbar[dock='bottom']");

      if (bbar) {
        // "적용" 버튼의 인덱스 찾기
        var applyBtn = bbar.down("#btn_Apply");
        if (applyBtn) {
          var index = bbar.items.indexOf(applyBtn);
          bbar.insert(index + 1, {
            xtype: "button",
            text: "조회",
            // iconCls: "x-fa fa-search",
            handler: function () {
              // 조회 로직 추가 가능
              win.getController().onView();
            },
          });
        }
      }
    }
    win.show();

    //		win.getController().onView2();
  },

  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    var store = me.getView().down("#grid_Req").getStore();
    var MaterialNames = "";
    var NowDate = Ext.util.Format.date(getServerDateSync(), "Ymd");
    // var cboStore = me.getView().down("#cbo_WareHouse").getStore();
    // var Rec_Warehouse_01 = cboStore.findRecord("WAREHOUSE_CODE", me.getView().down("#cbo_WareHouse").getValue());

    var records = [];

    pStore.each(function (record, index) {
      //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
      var cnt = 0;
      var findRecord = store.findRecord("MATERIAL_CODE", record.get("MATERIAL_CODE"));
      //같은제품이 존재하지 않는 경우에만 레코드 add
      if (!findRecord) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("MAT_SEQ", 0);
        record.set("OUT_DATE", Ext.util.Format.date(getServerDateSync(), "Y-m-d"));
        record.set("DELETE_FLAG", 0);
        record.set("PURCHASE_QTY", 0);
        record.set("ORDER_QTY", 0);
        record.set("USE_CODE", "001");
        record.set("USE_NAME", "생산");
        record.set("REFERENCE", "");
        record.set("OUT_GBN", "003");
        record.set("WAREHOUSE_CODE", "");
        record.set("WAREHOUSE_NAME", "");
        record.set("TMA108F_OUTPUT_REQ_NO", "");
        // record.set("SAVE_TIME_STOCK_QTY", 0);
        Ext.Ajax.request({
          url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
          async: false,
          params: {
            FACTORY_CODE: gFactoryCode,
            NOW_DATE: NowDate,
            MATERIAL_CODE: record.get("MATERIAL_CODE"),
            PLANT_CODE: ""
          },
          success: function (response) {
            var obj = JSON.parse(response.responseText);
            if (Number(obj.length) > 0) {
              record.set("SAVE_TIME_STOCK_QTY", Number(obj[0].NOW_QTY));
            }
          },
          failure: function () {
            Ext.Msg.alert(
              "알림",
              "재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
            return;
          },
        });

        records.push(record.copy(null));

        // Ext.Ajax.request({
        //   url: Ext.manifest.api_url + "/com/CS/WCS500/jvWCS503_04_GET_NOW_QTY",
        //   params: {
        //     SEARCH_ITEM_NAME: record.get("MATERIAL_CODE"),
        //     OUT_WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse").getValue(),
        //   },
        //   async: false,
        //   success: function (response) {
        //     var obj = JSON.parse(response.responseText);

        //     if (obj.length > 0) {
        //       me.rNowQty = Number(obj[0].STOCK_QTY);
        //     } else {
        //       me.rNowQty = 0;
        //     }

        //     record.set("FACTORY_CODE", gFactoryCode);
        //     record.set("MAT_SEQ", 0);
        //     record.set("OUT_DATE", Ext.util.Format.date(getServerDateSync(), "Y-m-d"));
        //     record.set("DELETE_FLAG", 0);
        //     record.set("PURCHASE_QTY", 0);
        //     record.set("ORDER_QTY", 0);
        //     record.set("USE_CODE", "001");
        //     record.set("USE_NAME", "생산");
        //     record.set("REFERENCE", "");
        //     record.set("SAVE_TIME_STOCK_QTY", me.rNowQty);
        //     record.set("OUT_GBN", "003");
        //     record.set("WAREHOUSE_CODE", me.getView().down("#cbo_WareHouse").getValue());

        //     records.push(record.copy(null));
        //   },
        //   failure: function () {
        //     Ext.Msg.alert(
        //       "알림",
        //       "선택한 C/S창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
        //     );
        //   },
        // });
      }
    });
    store.add(records);
  },

  onSet_Plant: function () {
    var me = this;

    me.getView().down("#combo_Plant").setValue(gPlantCode);
    me.getView().down("#combo_Plant").originalValue = gPlantCode;
  },
  onSet_Value: function () {
    var me = this;

    me.getView().down("#tf_ChargeName").setValue(gBaseName);
    me.getView().down("#tf_ChargeCode").setValue(gUserId);
    //		me.getView().down('#tf_DeptName').setValue(gDeptName);
    //		me.getView().down('#tf_DeptCode').setValue(gDeptCode);

    me.getView().down("#tf_ChargeName").originalValue = gBaseName;
    me.getView().down("#tf_ChargeCode").originalValue = gUserId;
    //		me.getView().down('#tf_DeptName').originalValue = gDeptName;
    //		me.getView().down('#tf_DeptCode').originalValue = gDeptCode;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRegCheck()
   * 내용설명 : 저장시 유효성 검사
   *-------------------------------------------------------------------------*/
  onRegCheck: function (grid) {
    //유효성 검사
    var me = this;
    var chkCnt = 0;

    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();
    //		var Now_Date = Ext.util.Format.date(getServerDateSync(), 'Ymd');

    var nowDate = getServerDateSync();
    nowDate.setDate(nowDate.getDate() - 14);

    var Now_Date = Ext.util.Format.date(nowDate, "Ymd");

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      var Output_Req_Date = Ext.util.Format.date(record.get("OUT_DATE"), "Ymd");

      //======================================================================
      //수정일 : 2020-08-13
      //수정자 : 유은조
      //수정내용 : 클라이언트 요구에 의해 불출요청일 제현재일로 2주전 까지로만 세팅
      //----------------------------------------------------------------------
      if (me.getView().down("#tf_MainNo").getValue().trim() == "") {
        //				if(Output_Req_Date.substring(0, 4) < nowDate.getFullYear()){
        //					showToast('알림','출고년도가 해당년도 이전이므로 처리가 불가능 합니다.');
        //					onCellEditFocus2(i, 'OUT_DATE', grid);
        //					isThere = false;
        //					return;
        //				}
        //===========================================================================
        //수정이력
        //1. 2020-10-14 14:00 차송혁주임 요청에 의해 주석처리 하여 배포함.
        //===========================================================================
        //				if(Output_Req_Date < Now_Date){
        //					showToast('알림','불출요청일은 현재일로부터 2주전 까지만 선택 가능합니다.');
        //					onCellEditFocus2(i, 'OUT_DATE', grid);
        //					isThere = false;
        //					return;
        //				}
      }
      //======================================================================

      if (record.get("ORDER_QTY") == 0) {
        showToast("알림", "입고 수량이 0입니다.");
        onCellEditFocus2(i, "ORDER_QTY", grid);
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
      if (record.get("USE_NAME") == "") {
        showToast("알림", "사용용도를 선택하세요.");
        onCellEditFocus2(i, "USE_NAME", grid);
        isThere = false;
        return;
      }
      if (record.get("T_ORDER_NO") == "" || record.get("T_ORDER_NO") == null) {
        showToast("알림", "수주를 선택하세요.");
        onCellEditFocus2(i, "T_ORDER_NO", grid);
        isThere = false;
        return;
      }
      chkCnt++;
    }

    if (chkCnt == 0) {
      isThere = false;
      showToast("알림", "저장 대상이 없습니다.");
      return;
    }
    chkCnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.dirty) {
        chkCnt++;
      }
    }
    if (chkCnt == 0) {
      isThere = false;
      showToast("알림", "저장 대상이 없습니다.");
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function (btn) {
    var me = this;
    var form = me.getView().down("#form_Main").getForm();
    var values = form.getFieldValues();
    var grid = me.getView().down("#grid_Req");

    //유효성검사
    isThere = true;
    me.onRegCheck(grid);

    if (!isThere) {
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
        //저장
        Ext.Ajax.request({
          method: "POST",
          url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_01_IUD",
          params: {
            MAIN_VO: Ext.encode(me.onItemsMain(form)),
            DETAIL_VO: Ext.encode(me.onItemsDetail()),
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
              me.rSelectKey = false;
              return;
            }
            me.getView().down("#tf_MainNo").setValue(obj.OUTPUT_REQ_NO);
            me.onView_OutMain(obj.MAIN_NO.split("/")[0], obj.MAIN_NO.split("/")[1]);
            me.onView_OutDetail(obj.MAIN_NO.split("/")[0], obj.MAIN_NO.split("/")[1]);
            showToast(replaceLocale("알림"), replaceLocale("저장하였습니다"));
          },
          failure: function () { },
        });
      },
    });

    /*
    form.submit({
      url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_01_IUD",
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTPUT_REQ_NO: "",
        OUT_DATE: Ext.util.Format.date(getServerDateSync(), "Ymd"),
        ORDER_DEPT_CODE: gDeptCode,
        CONFIRM_FLAG: "0",
        ETC: "",
        OUTPUT_LINE: "",
        OPMAN_CODE: gUserId,
        CUSTOMER_CODE: "",
        IRU: "IU",
      },
      waitMsg: "자재출고의뢰 처리중...",
      success: function (fp, res) {
        var obj = JSON.parse(res.response.responseText);
        me.rSelectKey = obj.MAIN_NO;

        me.onReg_outDetail(me.rSelectKey, form); // 디테일 저장
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          "시스템",
          "자재출고의뢰를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
        );
        return;
      },
    });
  */
  },
  onItemsMain: function (form) {
    var me = this;
    const record = form.getValues();

    record.FACTORY_CODE = gFactoryCode;
    record.OUTPUT_REQ_NO = me.getView().down("#tf_MainNo").getValue();
    record.REG_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
    record.OUT_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
    record.ORDER_CHARGE_CODE = me.getView().down("#tf_ChargeCode").getValue();
    record.ORDER_DEPT_CODE = gDeptCode;
    record.CONFIRM_FLAG = "0";
    record.ETC = "";
    record.OUTPUT_LINE = "";
    record.OPMAN_CODE = gUserId;
    record.CUSTOMER_CODE = "";
    record.PLANT_CODE = gPlantCode;
    record.IRU = "IU";

    return record;
  },

  onItemsDetail: function () {
    var me = this;

    let items = [];
    var grid = me.getView().down("#grid_Req");
    const store = grid.getStore();
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      console.log(record.get("OUT_DATE"));
      console.log(Ext.util.Format.date(record.get("OUT_DATE"), "Ymd"));
      if (record.dirty) {
        var sendData = Ext.apply({}, record.data);

        sendData.FACTORY_CODE = gFactoryCode;
        sendData.MAT_CODE = record.get("MATERIAL_CODE");
        sendData.OUT_GBN = "003";
        sendData.OUTPUT_FLAG = "0";
        sendData.CONFIRM_FLAG = "0";
        sendData.DRAWING_NO = "";
        sendData.OPMAN_CODE = gUserId;
        sendData.OUT_DATE = Ext.util.Format.date(record.get("OUT_DATE"), "Ymd");
        sendData.IRU = !record.get("IRU") ? "IU" : "D";
        /*
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("MAT_CODE", record.get("MATERIAL_CODE"));
                record.set("OUT_GBN", "003");
                record.set("OUTPUT_FLAG", "0");
                record.set("CONFIRM_FLAG", "0");
                record.set("DRAWING_NO", "");
                record.set("OPMAN_CODE", gUserId);
                record.set("OUT_DATE", Ext.util.Format.date(record.get("OUT_DATE"), "Ymd"));
                record.set("IRU", !record.get("IRU") ? "IU" : "D");
        */
        Ext.Ajax.request({
          url: Ext.manifest.api_url + "/com/CS/WCS500/jvWCS503_04_GET_NOW_QTY",
          params: {
            SEARCH_ITEM_NAME: record.get("MATERIAL_CODE"),
            OUT_WAREHOUSE_CODE: record.get("WAREHOUSE_CODE"),
          },
          async: false,
          success: function (response) {
            var obj = JSON.parse(response.responseText);

            if (obj.length > 0) {
              me.rNowQty = Number(obj[0].STOCK_QTY);
            } else {
              me.rNowQty = 0;
            }
            record.set("SAVE_TIME_STOCK_QTY", me.rNowQty);
          },
          failure: function () {
            Ext.Msg.alert(
              "알림",
              "선택한 창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
          },
        });
        // 5. 최종 전송 리스트에 push
        items.push(sendData);
        // items.push(record.data);
      }
    }
    console.log(items);
    return items;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg_outDetail()
   * 내용설명 : 상세등록
   *-------------------------------------------------------------------------*/
  onReg_outDetail: function (mainKey, form) {
    var me = this;

    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      rec.set("FACTORY_CODE", mainKey.split("/")[0]);
      rec.set("OUTPUT_REQ_NO", mainKey.split("/")[1]);
      rec.set("MAT_CODE", rec.get("MATERIAL_CODE"));
      rec.set("OUT_GBN", "003");
      rec.set("OUTPUT_FLAG", "0");
      rec.set("T_ORDER_NO", "");
      rec.set("T_ORDER_HISTNO", 1);
      rec.set("T_ORDER_SEQNO", 0);
      rec.set("T_ITEM_CODE", rec.get("MATERIAL_CODE"));
      rec.set("CONFIRM_FLAG", "0");
      rec.set("DRAWING_NO", "");
      rec.set("OPMAN_CODE", gUserId);
      rec.set("IRU", !rec.get("IRU") ? "IU" : "D");
    }

    store.sync({
      success: function () {
        showToast("알림", "저장 하였습니다.");

        me.onView_OutMain(mainKey.split("/")[0], mainKey.split("/")[1]);
        me.onView_OutDetail(mainKey.split("/")[0], mainKey.split("/")[1]);

        me.rSelectKey = false;
      },
      callback: function () { },
    });
  },

  onView_OutMain: function (factoryCode, OutputReqNo) {
    var me = this;

    var store = me.getViewModel().getStore("formStore");
    var Cnt = 0;

    store.load({
      params: {
        FACTORY_CODE: factoryCode,
        OUTPUT_REQ_NO: OutputReqNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          } else {
            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);
              if (rec.get("OUTPUT_QTY") > 0) {
                Cnt++;
              }
            }

            if (Cnt > 0) {
              me.getView().down("#dfRegDate").setReadOnly(true);
            } else {
              me.getView().down("#dfRegDate").setReadOnly(false);
            }

            var form = me.getView().down("#form_Main").getForm();
            form.loadRecord(records[0]);

            return;
          }
        }
      },
    });
  },

  onView_OutDetail: function (factoryCode, OutputReqNo) {
    var me = this;

    var store = me.getViewModel().getStore("gridStore_Req");
    store.load({
      params: {
        FACTORY_CODE: factoryCode,
        OUTPUT_REQ_NO: OutputReqNo,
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
  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 : 삭제
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;

    if (me.getView().down("#tf_MainNo").getValue() == "") {
      me.onDelete_02(); //항목삭제만 진행
    } else {
      me.onDelete_01(); //DB삭제 진행
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete_01()
   * 내용설명 : DB삭제 진행
   *-------------------------------------------------------------------------*/
  onDelete_01: function () {
    var me = this;

    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();

    var isThere = false;
    var sCnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("DELETE")) {
        sCnt += 1;
        isThere = true;
      }
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "삭제 대상을 선택하세요.");
      return;
    }

    let items = [];
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("DELETE")) {
        rec.set("FACTORY_CODE", gFactoryCode);
        rec.set("OPMAN_CODE", gUserId);
        rec.set("OUT_GBN", "");
        rec.set("IRU", "D");

        items.push(rec.data);
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale("알림"),
      msg: replaceLocale("선택한 ") + sCnt + replaceLocale("건의 자재출고의뢰건을 삭제할까요?"),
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
            url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_01_IUD",
            params: {
              DELETE_VO: Ext.encode(items),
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
                me.rSelectKey = false;
                return;
              }
              me.getView().down("#tf_MainNo").setValue("");
              me.onNew();
            },
            failure: function () { },
          });
        }
      },
    });

    // Ext.MessageBox.show({
    //   title: "알림",
    //   msg: "선택한 " + sCnt + "건의 자재출고의뢰건을 삭제할까요?",
    //   buttons: Ext.Msg.YESNO,
    //   icon: Ext.MessageBox.WARNING,
    //   buttonText: {
    //     yes: "예(Y)",
    //     no: "아니요(N)",
    //   },
    //   fn: function (btn) {
    //     if (btn == "yes") {
    //       for (var i = 0; i < store.getCount(); i++) {
    //         var rec = store.getAt(i);

    //         if (rec.get("DELETE")) {
    //           rec.set("FACTORY_CODE", gFactoryCode);
    //           rec.set("OPMAN_CODE", gUserId);
    //           rec.set("OUT_GBN", "001");
    //           rec.set("IRU", "D");
    //         }
    //       }
    //       store.sync({
    //         success: function () {
    //           showToast("알림", "삭제 하였습니다.");
    //           store.reload();
    //         },
    //         callback: function () {},
    //       });
    //     }
    //   },
    // });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete_02()
   * 내용설명 : 그리드 항목삭제
   *-------------------------------------------------------------------------*/
  onDelete_02: function () {
    var me = this;
    var grid = me.getView().down("#grid_Req");
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get("DELETE")) {
        showToast("알림", "품목을 제거 하였습니다.");
        store.remove(record);
      }
    });
  },

  onPrint: function () {
    var me = this;

    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();

    if (values.OUTPUT_REQ_NO == "") {
      Ext.Msg.alert("알림", "출고요청서 출력 대상이 없습니다.");
      return;
    }

    var url = reportUrl + "MA/WMA500/WMA501_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA501");
    form.action = url;
    form.target = "viewer";
    form.method = "post";
    form.FACTORY_CODE.value = gFactoryCode;
    form.OUTPUT_REQ_NO.value = values.OUTPUT_REQ_NO;
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (field) {
    var me = this;

    switch (field.name) {
      case "OUTPUT_REQ_NO": {
        var win = Ext.create("Ext.window.Window", {
          title: "자재출고의뢰 내역",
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
              xtype: "WMA501_WIN01",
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
                win.down("WMA501_WIN01").getController().onView();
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
        win.down("commonToolbar4").setHidden(true);
        win.down("#btn_Move_WSA404").up("fieldcontainer").setHidden(true);
        win.down("WMA501_WIN01").getController().onView();

        win.down("#grid_01").on("itemdblclick", function (view, record, item, index, e, eOpts) {
          me.onView_OutMain(record.get("FACTORY_CODE"), record.get("OUTPUT_REQ_NO"));
          me.onView_OutDetail(record.get("FACTORY_CODE"), record.get("OUTPUT_REQ_NO"));

          win.close();
        });
      }
    }

    switch (field.itemId) {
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
          win.getController().pParam4 = "1,2,3,4";
          win.down("#panel_BtnAll").setHidden(true);
          win.down("#grid_02").setHidden(true);
          win.getController().onStoreCombo_02();
        }
        win.show();
        break;
      }
      case "col_LocationName": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddLocation");
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up("grid");
          win.getController().pSingleFlag = true;
          win.getController().pWareHouseCode = me.rSelectRecord.get("WAREHOUSE_CODE");
          win.getController().pMaterialCode = "";
          win.getController().pGubun = "0";
        }
        win.show();
        break;
      }
      case "col_useName": {
        //그리드컬럼
        var win;

        if (!win) {
          win = Ext.create({ xtype: "FrmSY108_Window" });
          win.fireEvent("setView", me, "426", field);
        }
        win.show();
        break;
      }
      case "txtUseName": {
        //텍스트필드
        var win;

        if (!win) {
          win = Ext.create({ xtype: "FrmSY108_Window" });
          win.fireEvent("setView", me, "426", field);
        }
        win.show();
        break;
      }
      case "col_tOderNo": {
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
                win.down("WSA322_VW").getController().onView();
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
          var sm = me.getView().down("#grid_Req").getSelectionModel().getSelection()[0];

          sm.set("T_ORDER_NO", record.get("ORDER_NO"));
          sm.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
          sm.set("T_ORDER_HISTNO", record.get("ORDER_HISTNO"));
          sm.set("T_ITEM_CODE", record.get("ITEM_CODE"));
          sm.set("T_ITEM_NAME", record.get("MATERIAL_NAME"));
          win.close();
        });

        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Warehouse()
   * 내용설명 : 창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;
    var NowDate = Ext.util.Format.date(getServerDateSync(), "Ymd");
    var sm = pRocation.getSelectionModel().getSelection()[0];
    var materialCode = sm ? sm.get("MATERIAL_CODE") : null;
    if (pRocation.xtype != "textfield") {
      if (Param == "Location") {
        var sm = pRocation.getSelectionModel().getSelection()[0];

        sm.set("WL_CODE", record.get("WL_CODE"));
        sm.set("WL_NAME", record.get("WL_NAME"));
      } else if (Param == "WareHouse") {
        var sm = pRocation.getSelectionModel().getSelection()[0];

        sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));

        sm.set("WL_CODE", record.get("WL_CODE"));
        sm.set("WL_NAME", record.get("WL_NAME"));

        //현재고를 조회하여 출력한다.
        Ext.Ajax.request({
          url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
          async: false,
          params: {
            FACTORY_CODE: gFactoryCode,
            NOW_DATE: NowDate,
            MATERIAL_CODE: materialCode,
          },
          success: function (response) {
            var obj = JSON.parse(response.responseText);
            if (Number(obj.length) > 0) {
              sm.set("SAVE_TIME_STOCK_QTY", Number(obj[0].NOW_QTY));
            }
          },
          failure: function () {
            Ext.Msg.alert(
              "알림",
              "재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
            return;
          },
        });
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
   * 이벤트명 : onSetValue()
   * 내용설명 : 공통코드 받는 방식
   *-------------------------------------------------------------------------*/
  onSetValue: function (ct, rec, Code, Location) {
    var me = this;

    // switch (Location.dataIndex) {
    //   case "USE_NAME":
    //     var sm = me.getView().down("#grid_Req").getSelectionModel().getSelection()[0];
    //     sm.set("USE_CODE", rec.get("CODE_ID2"));
    //     sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
    //     break;
    // }
    switch (Location.itemId) {
      case "col_useName":
        var sm = me.getView().down("#grid_Req").getSelectionModel().getSelection()[0];
        sm.set("USE_CODE", rec.get("CODE_ID2"));
        sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
        break;
      case "txtUseName":
        me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME_FULL"));
        me.getView().down("#txtUseCode").setValue(rec.get("CODE_ID2"));

        // var detailStore = me.getView().down("#grid_Req").getStore();
        // for (var i = 0; i < detailStore.getCount(); i++) {
        //   var record = detailStore.getAt(i);
        //   record.set("USE_CODE", rec.get("CODE_ID"));
        //   record.set("USE_NAME", rec.get("CODE_NAME"));
        // }
        break;
    }

    ct.getView().close();
  },
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchCustName").getValue(),
      search2 = me.getView().down("#SearchItem").getValue(),
      search3 = me.getView().down("#serchOrderNo").getValue();

    if (search1 || search2 || search3) {
      btn.up("button").setText("검색어 설정됨");
    } else {
      btn.up("button").setText("검색어");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  //=============사용이 확인된 함수(↑)=============
  //=============사용인 확인되지 않는 함수(↓)=============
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
  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down("#grid_OutExe1");
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_OutExe2");
    var outStore = outGrid.getStore();

    var form = me.getView().down("#form_Main").getForm();

    var selectRecrods = [];
    selectStore.each(function (record) {
      if (record.get("SELECT")) {
        isThere = true;
        var outRecord = outStore.findRecord("RECORD_KEY", record.get("RECORD_KEY"));
        if (!outRecord) {
          selectRecrods.push(record);
        }
      }
    });

    if (!isThere) {
      Ext.Msg.alert("알림", "출하처리대상을 선택하세요.");
      return;
    }

    if (form.findField("SHIPPING_NO").getValue() != "") {
      if (outStore.getCount() > 0) {
        outStore.removeAll();
        outStore.clearData();
      }
    }

    form.loadRecord(selectRecrods[0]);
    outStore.add(selectRecrods);
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "배송일", menu);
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
      toDate.setMonth(toDate.getMonth() - 1);
      fromDate.setMonth(fromDate.getMonth() + 1);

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

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up("button").setText("검색어");

    me.getView().down("#serchCustName").setValue("");
    me.getView().down("#SearchItem").setValue("");
    me.getView().down("#serchOrderNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue(),
      opt2 = me.getView().down("#DELIVERY_WAY").getValue(),
      opt3 = me.getView().down("#PROD_DEPT").getValue(),
      opt4 = me.getView().down("#cboOrderGbn2").getValue();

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

    me.getView().down("#cboPlant").setValue(gPlantCode);
    me.getView().down("#DELIVERY_WAY").setValue(null);
    me.getView().down("#PROD_DEPT").setValue(null);
    me.getView().down("#cboOrderGbn2").setValue(null);
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_OrderGbn");
    if (value) {
      var record = store.findRecord("CODE_ID2", value);
      if (record) {
        return record.get("CODE_NAME_FULL");
      }
    }
  },

  onBeforeCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    if (me.rCustCode) {
      if (me.rCustCode != record.get("M_CUSTOMER_CODE")) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "여러 거래처를 선택할 수 없습니다. <br>선택하신 거래처로 변경할까요?",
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
            }
          },
        });
        return false;
      }
    }
  },

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);
    me.rCustCode = record.get("M_CUSTOMER_CODE");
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
  /*저장위치 세팅 */
  onSetSingleLocation: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set("WL_CODE", pRecord.get("WL_CODE"));
    record.set("WL_NAME", pRecord.get("WL_NAME"));
  },
});
