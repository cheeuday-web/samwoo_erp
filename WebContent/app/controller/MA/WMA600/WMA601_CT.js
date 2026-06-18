Ext.define("iPlusERP.controller.MA.WMA600.WMA601_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA601_CT",

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  rSelectRecord: false,

  init: function () {
    this.control({
      WMA601_VW: {
        show: this.onShow,
      },
      "WMA601_VW grid checkcolumn": {
        beforecheckchange: "onbeforecheckchange",
      },

      "WMA601_VW button": {
        click: "onBtnClick",
      },
      "WMA601_VW grid": {},
      "WMA601_VW #grid_01": {
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
        select: this.onSelect,
        beforecellclick: this.onBeforecellclick,
      },
      "WMA601_VW grid datecolumn": {
        select: this.onSelect,
      },

      "WMA601_VW combo": {
        change: "onComboChange",
      },
    });
    this.onSetstoreCombo_01();
    this.onSet_ClosingDate();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ClosingDate()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_ClosingDate: function () {
    const me = this,
      store = this.getViewModel().getStore("store_ClosingDate");

    console.log("onSet_ClosingDate");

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
   * 이벤트명 : onExcel()
   * 내용설명 :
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
        title: "계정대체등록_" + sDuymd,
        fileName: sDuymd + "_계정대체등록.xlsx",
        includeSummary: true,
      });
    } else {
      showToast("알림", "조회된 내용이 없습니다.");
      return;
    }
  },

  onNew: function (combo, record) {
    me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    store.removeAll();
    store.clearData();
  },
  onComboChange: function (combo, record) {
    var me = this;

    console.log("Combo");
    switch (combo.itemId) {
      case "cbo_IoFlag": {
        // 대분류
        this.onSetstoreCombo_02(combo.getValue());
        break;
      }
    }
  },
  onShow: function () {
    var me = this;

    this.getView().down("#tf_Search").focus();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSelect()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 : 조회버튼 기능
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;

    me.onBtn_RowRemove();
  },
  onBtn_RowRemove: function (grid, rowIndex, colIndex) {
    var me = this;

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
   * 이벤트명 : onDelete()
   * 내용설명 : 조회버튼 기능
   *-------------------------------------------------------------------------*/
  onDelete_Row: function (grid, rowIndex) {
    var me = this;
    var CLOSING_DATE = me.getView().down("#tf_ClosingDate").getValue();

    grid.getSelectionModel().select(rowIndex);

    var record = grid.getSelectionModel().getSelection()[0];
    if (!record) {
      Ext.Msg.alert("알림", "삭제할 세부내역을 선택하세요.");
      return;
    }

    if (record.get("IO_DATE_ORIGIN") <= CLOSING_DATE) {
      Ext.Msg.alert("알림", "입출고 마감일 이전자료는 삭제 할 수 없습니다.");
      return;
    }

    Ext.MessageBox.show({
      title: "알림",
      msg: "삭제 하시겠습니까?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          var store = grid.getStore();
          record.set("FACTORY_CODE", gFactoryCode);
          record.set("IRU", "D");
          store.remove(record);

          if (record.get("IO_NO") != "") {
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
          }
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회버튼 기능
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        FACTORY_CODE: "000001",
        MATERIAL_CODE: "",
        MATERIAL_NAME: me.getView().down("#tf_Search").getValue(),
        MATERIAL_SPEC: "",
        IO_FLAG: me.getView().down("#cbo_IoFlag").getValue(),
        ACC_FLAG: me.getView().down("#cbo_AccFlag").getValue(),
        IO_SDATE: Ext.util.Format.date(me.getView().down("#dfIoFromDate").getValue(), "Ymd"),
        IO_EDATE: Ext.util.Format.date(me.getView().down("#dfIoToDate").getValue(), "Ymd"),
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
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 : 체크박스 클릭시 특정값에 따라 기능조절
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != "DELETE") {
      return true;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetstoreCombo_01()
   * 내용설명 : 체크박스 클릭시 특정값에 따라 기능조절
   *-------------------------------------------------------------------------*/
  onSetstoreCombo_01: function () {
    var me = this;

    var store = me.getViewModel().getStore("storeCombo_01");

    store.load({
      params: {},
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetstoreCombo_02()
   * 내용설명 : 체크박스 클릭시 특정값에 따라 기능조절
   *-------------------------------------------------------------------------*/
  onSetstoreCombo_02: function (Param) {
    var me = this;

    console.log("onSetstoreCombo_02");
    var store = me.getViewModel().getStore("storeCombo_02");
    store.load({
      params: {
        CODE_ID1: Param,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetstoreCombo_02()
   * 내용설명 : 체크박스 클릭시 특정값에 따라 기능조절
   *-------------------------------------------------------------------------*/
  onSetstoreCombo_03: function (Param) {
    var me = this;

    var store = me.getViewModel().getStore("storeCombo_03");
    store.load({
      params: {
        CODE_ID1: Param,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 : 에디트
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;
    var store = me.getViewModel().getStore("storeCombo_02");
    var grid_store = me.getViewModel().getStore("store_01");
    var material_code, material_name, material_spec, lot_no;

    // console.log("onEdit");

    // console.log(editor.grid.itemId);
    if (editor.grid.itemId == "grid_01") {
      // console.log(context.field);

      switch (("context.field: ", context.field)) {
        case "IO_DATE": {
          context.record.set("IO_DATE_ORIGIN", Ext.util.Format.date(context.record.get("IO_DATE"), "Ymd"));
          break;
        }
        case "IO_FLAG": {
          me.onSetstoreCombo_02(context.record.get("IO_FLAG"));
          context.record.set("ACC_FLAG", "");
          context.record.set("ACC_FLAG_NAME", "");
          context.record.set("UP_LEVEL_CODE", "");

          console.log("context.value: ", context.value);

          if (context.value == "455") {
            context.record.set("ALTER_MATERIAL_CODE", context.record.get("S_MATERIAL_CODE"), { dirty: false });
            context.record.set("ALTER_MATERIAL_NAME", context.record.get("S_MATERIAL_NAME"), { dirty: false });
            context.record.set("ALTER_MATERIAL_SPEC", context.record.get("S_MATERIAL_SPEC"), { dirty: false });
            context.record.set("ALTER_PART_NO", context.record.get("S_PART_NO"), { dirty: false });

            context.record.set("IN_WAREHOUSE_CODE", "", { dirty: false });
            context.record.set("IN_WAREHOUSE_NAME", "", { dirty: false });
            context.record.set("IN_LOCATION_CODE", "", { dirty: false });
            context.record.set("IN_LOCATION_NAME", "", { dirty: false });
            context.record.set("ALTER_SYSTEM_LOT_NO", "", { dirty: false });

            context.record.set("MATERIAL_CODE", "", { dirty: false });
            context.record.set("MATERIAL_NAME", "", { dirty: false });
            context.record.set("MATERIAL_SPEC", "", { dirty: false });
            context.record.set("PART_NO", "", { dirty: false });
            context.record.set("SYSTEM_LOT_NO", "", { dirty: false });
            context.record.set("OUT_WAREHOUSE_CODE", "", { dirty: false });
            context.record.set("OUT_WAREHOUSE_NAME", "", { dirty: false });
            context.record.set("OUT_LOCATION_CODE", "", { dirty: false });
            context.record.set("OUT_LOCATION_NAME", "", { dirty: false });
          } else if (context.value == "456") {
            context.record.set("ALTER_MATERIAL_CODE", "", { dirty: false });
            context.record.set("ALTER_MATERIAL_NAME", "", { dirty: false });
            context.record.set("ALTER_MATERIAL_SPEC", "", { dirty: false });
            context.record.set("ALTER_PART_NO", "", { dirty: false });
            context.record.set("IN_WAREHOUSE_CODE", "", { dirty: false });
            context.record.set("IN_WAREHOUSE_NAME", "", { dirty: false });
            context.record.set("IN_LOCATION_CODE", "", { dirty: false });
            context.record.set("IN_LOCATION_NAME", "", { dirty: false });
            context.record.set("ALTER_SYSTEM_LOT_NO", "", { dirty: false });

            context.record.set("MATERIAL_CODE", context.record.get("S_MATERIAL_CODE"), { dirty: false });
            context.record.set("MATERIAL_NAME", context.record.get("S_MATERIAL_NAME"), { dirty: false });
            context.record.set("MATERIAL_SPEC", context.record.get("S_MATERIAL_SPEC"), { dirty: false });
            context.record.set("PART_NO", context.record.get("S_PART_NO"), { dirty: false });
            context.record.set("SYSTEM_LOT_NO", "", { dirty: false });
            context.record.set("OUT_WAREHOUSE_CODE", "", { dirty: false });
            context.record.set("OUT_WAREHOUSE_NAME", "", { dirty: false });
            context.record.set("OUT_LOCATION_CODE", "", { dirty: false });
            context.record.set("OUT_LOCATION_NAME", "", { dirty: false });
          }

          break;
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
    var validationCnt = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0);

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    var CLOSING_DATE = me.getView().down("#tf_ClosingDate").getValue();
    console.log("asdfasdfasdfasdf");
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      //유효성 검사
      if (record.dirty) {
        if (record.get("IO_FLAG") == "455") {
          //입고
          if (record.get("UP_LEVEL_CODE") == "001") {
            if (record.get("ALTER_MATERIAL_NAME") == "") {
              validationCnt[4]++;
            }
            if (record.get("IN_WAREHOUSE_CODE") == "") {
              validationCnt[5]++;
            }
            if (record.get("IN_LOCATION_CODE") == "") {
              validationCnt[6]++;
            }
          } else if (record.get("UP_LEVEL_CODE") == "") {
            showToast(replaceLocale("알림"), replaceLocale("계정대체구분을 선택하시기 바랍니다"));
            isThere = false;
            return;
          }
        } else if (record.get("IO_FLAG") == "456") {
          //출고
          console.log(record.get("IO_FLAG"));
          console.log(record.get("UP_LEVEL_CODE"));
          if (record.get("UP_LEVEL_CODE") == "001") {
            if (record.get("SYSTEM_LOT_NO") == "") {
              validationCnt[0]++;
            }
            if (record.get("MATERIAL_NAME") == "") {
              validationCnt[1]++;
            }
            if (record.get("OUT_WAREHOUSE_CODE") == "") {
              validationCnt[2]++;
            }
            if (record.get("OUT_LOCATION_CODE") == "") {
              validationCnt[3]++;
            }
          } else if (record.get("UP_LEVEL_CODE") == "") {
            showToast(replaceLocale("알림"), replaceLocale("계정대체구분을 선택하시기 바랍니다"));
            isThere = false;
            return;
          }
        }
        if (record.get("ACC_FLAG") == "") {
          validationCnt[7]++;
        }
        if (record.get("IO_DATE_ORIGIN") <= CLOSING_DATE) {
          validationCnt[8]++;
        }

        if (parseFloat(record.get("IO_QTY")) == 0) {
          validationCnt[9]++;
        }
      }
    }

    if (validationCnt[0] != 0) {
      isThere = false;
      showToast("알림", "출고LOT를 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[1] != 0) {
      isThere = false;
      showToast("알림", "출고품목을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[2] != 0) {
      isThere = false;
      showToast("알림", "출고창고을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[3] != 0) {
      isThere = false;
      showToast("알림", "출고위치을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[4] != 0) {
      isThere = false;
      showToast("알림", "입고품목을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[5] != 0) {
      isThere = false;
      showToast("알림", "입고창고을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[6] != 0) {
      isThere = false;
      showToast("알림", "입고위치을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[7] != 0) {
      isThere = false;
      showToast("알림", "계정대체구분을 선택하시기 바랍니다.");
      return;
    } else if (validationCnt[8] != 0) {
      isThere = false;
      showToast("알림", "입출고일은 마감일 이전으로 선택할 수 없습니다.");
      return;
    } else if (validationCnt[9] != 0) {
      isThere = false;
      showToast("알림", "입출수량을 입력하시기 바랍니다");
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
      if (record.get("CHECK_FLAG") == true) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("OPTIME", "");
        record.set("IRU", "IU");
      }
    }

    store.sync({
      success: function () {
        showToast("알림", "저장이 완료 되었습니다");
        me.onView();
        return;
      },
      callback: function () {
        me.onView();
        return;
      },
    });
  },

  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    if (me.pSingleFlag == "1") {
      me.pCtrl.onSet_WORK_Single(me.pLocation, record, me.pParam2);
      me.getView().close();
      return;
    } else if (me.pSingleFlag == "2") {
      me.pCtrl.onSet_WareHouse(me.pLocation, record);
      me.getView().close();
      return;
    }

    if (view.grid.itemId == "grid_01") {
      var store = this.getViewModel().getStore("store_02");
      store.add(record.copy(null));
      this.getView().down("#tf_Search").focus();
    } else if (view.grid.itemId == "grid_02") {
      var store = this.getViewModel().getStore("store_02");
      store.remove(record);
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_AddMaterial": {
        me.onBtn_AddMaterial(btn);
        break;
      }
      case "btn_DelMaterial": {
        me.onBtn_RowRemove(btn);
        break;
      }
      case "btn_LabelPrint": {
        me.onBtn_LabelPrint(btn);
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_LabelPrint()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_LabelPrint: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    /*		if (sm.get('SYSTEM_LOT_NO') == ''){
			showToast('알림', 'LOT번호가 없습니다.');
			return;
		}*/

    var strLotNo = "";

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("LABEL_FLAG") == true) {
        strLotNo = strLotNo + rec.get("TMA922_SYSTEM_LOT_NO") + ",";
      }
    }

    if (strLotNo == "") {
      showToast("알림", "라벨출력이 선택되지 않았습니다.");
      return;
    }

    var url = reportUrl + "MA/WMA600/WMA662_REPORT.jsp?";
    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA601");
    form.action = url;
    form.target = "viewer";
    form.method = "post";

    form.FACTORY_CODE.value = gFactoryCode;
    /*form.SYSTEM_LOT_NO.value = sm.get('SYSTEM_LOT_NO');*/
    form.SYSTEM_LOT_NO.value = strLotNo;
    form.OPMAN_CODE.value = gUserId;

    form.submit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_AddMaterial: function (btn) {
    var me = this;
    var win;

    if (!win) {
      me.onNew();

      win = Ext.create("iPlusERP.view.common.window.AddMaterial");
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down("#grid_01");
      win.getController().pParam1 = "";
      win.getController().pParam2 = "";
    }
    win.show();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Material()
   * 내용설명 : 품목추가 세부항목 그리드에 표시
   *-------------------------------------------------------------------------	*/
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;

    var store = me.getView().down("#grid_01").getStore();
    var MaterialCode = "";
    var MaterialName = "";
    var MaterialSpec = "";
    var PartNo = "";
    var NowDate = Ext.util.Format.date(getServerDateSync(), "Ymd");
    var storeCombo01 = this.getViewModel().getStore("storeCombo_01");
    var storeCombo02 = this.getViewModel().getStore("storeCombo_02");
    var storeCombo03 = this.getViewModel().getStore("storeCombo_03");

    pStore.each(function (record, index) {
      //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
      var cnt = 0;
      //같은제품이 존재하지 않는 경우에만 레코드 add
      if (cnt == 0) {
        var record = record.copy(null);
        MaterialCode = record.get("MATERIAL_CODE");
        MaterialName = record.get("MATERIAL_NAME");
        MaterialSpec = record.get("MATERIAL_SPEC");
        PartNo = record.get("PART_NO");

        record.set("FACTORY_CODE", gFactoryCode);
        record.set("CHECK_FLAG", "1");
        record.set("IO_DATE", getServerDateSync());
        record.set("IO_NO", "");
        record.set("IO_FLAG", "456");
        record.set("ACC_FLAG", "");
        record.set("UP_LEVEL_CODE", "");
        record.set("IO_DEPT", gDeptCode);
        record.set("IO_DEPT_NAME", gDeptName);
        record.set("IO_CHARGE", gUserId);
        record.set("IO_CHARGE_NAME", gBaseName);
        record.set("SYSTEM_LOT_NO", "");
        record.set("ALTER_SYSTEM_LOT_NO", "");
        record.set("MATERIAL_CODE", MaterialCode);
        record.set("MATERIAL_NAME", MaterialName);
        record.set("MATERIAL_SPEC", MaterialSpec);
        record.set("ALTER_MATERIAL_CODE", "");
        record.set("ALTER_MATERIAL_NAME", "");
        record.set("ALTER_MATERIAL_SPEC", "");
        record.set("IO_QTY", 0);
        record.set("OUT_WAREHOUSE_CODE", "");
        record.set("OUT_LOCATION_CODE", "");
        record.set("IN_WAREHOUSE_CODE", "");
        record.set("IN_LOCATION_CODE", "");
        record.set("OPMAN_CODE", "");
        record.set("IRU", "IU");
        record.set("REMARK", "");
        record.set("MANUFACTURE_DATE", getServerDateSync());
        record.set("EXPIRE_DATE", getServerDateSync());
        record.set("UP_LEVEL_CODE", "");

        //기준이 되는 품목정보 세팅
        record.set("S_MATERIAL_CODE", MaterialCode);
        record.set("S_MATERIAL_NAME", MaterialName);
        record.set("S_MATERIAL_SPEC", MaterialSpec);
        record.set("S_PART_NO", PartNo);
        record.set("IO_DATE_ORIGIN", Ext.util.Format.date(getServerDateSync(), "Ymd"));

        store.add(record);
      }
    });

    /*
		//복수 선택된 제품에 대한 알람
		if(MaterialNames !=''){
			showToast('알림','선택제품 중 [' + MaterialNames + ']제품은 이미 추가되어있습니다.');
		}
*/
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_IoFlag()
   * 내용설명 :
   *-------------------------------------------------------------------------	*/
  onRenderer_IoFlag: function (value, meta, rec) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");

    var record = store.findRecord("CODE_ID", value);
    if (record) {
      if (rec.get("IO_FLAG") == "456") {
        meta.tdStyle = "color:red; border: 1px solid red;";
      } else {
        meta.tdStyle = "color:blue; border: 1px solid blue;";
      }
      value = record.get("CODE_NAME");
    }

    if (value == null || value == "null") {
      value = "";
    }
    return value;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_AccFlag()
   * 내용설명 :
   *-------------------------------------------------------------------------	*/
  onRenderer_AccFlag: function (value, meta, rec) {
    var me = this;

    var store;

    if (rec.get("IO_FLAG") == "455") {
      store = me.getViewModel().getStore("storeCombo_02");
    } else if (rec.get("IO_FLAG") == "456") {
      store = me.getViewModel().getStore("storeCombo_03");
    }

    if (value) {
      var record = store.findRecord("CODE_ID2", value);
      if (record) {
        return record.get("CODE_NAME_FULL");
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------	*/
  onOpenWindow: function (c) {
    var me = this;
    var grid = me.getView().down("#grid_01");

    if (c.dataIndex == "MATERIAL_NAME") {
      var me = this;

      var win;

      if (!win) {
        //				win = Ext.create('iPlusERP.view.common.window.common_Material_PopUp');
        win = Ext.create("iPlusERP.view.common.window.FrmCO304_Window");

        win.getController().pCtrl = me;
        win.getController().pLocation = me.getView().down("#grid_01");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam5 = "";
        win.getController().pParam6 = "";

        win.down("#grid_Material").columnManager.getHeaderByDataIndex("SELECT").setHidden(true);
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_SelectMaterial").setHidden(true);
        win.getController().onView();

        me.pParam1 = c.dataIndex;
      }
      win.show();
    } else if (c.dataIndex == "ALTER_MATERIAL_NAME") {
      var me = this;

      var win;

      if (!win) {
        //				win = Ext.create('iPlusERP.view.common.window.common_Material_PopUp');
        win = Ext.create("iPlusERP.view.common.window.FrmCO304_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = me.getView().down("#grid_01");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam5 = "";
        win.getController().pParam6 = "";
        win.down("#grid_Material").columnManager.getHeaderByDataIndex("SELECT").setHidden(true);
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_SelectMaterial").setHidden(true);
        win.getController().onView();

        me.pParam1 = c.dataIndex;
      }
      win.show();
    } else if (c.dataIndex == "OUT_WAREHOUSE_NAME") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = c.dataIndex;
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.dataIndex == "IN_WAREHOUSE_NAME") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = c.dataIndex;
        win.getController().pParam3 = "ALL";
        win.getController().pParam4 = "1,2,3";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.dataIndex == "OUT_LOCATION_NAME") {
      var win;

      if (me.rSelectRecord.get("OUT_WAREHOUSE_CODE") == "") {
        showToast("알림", "출고창고를 선택하여 주시기 바랍니다.");
        onCellEditFocus2(me.rSelect, "OUT_WAREHOUSE_NAME", grid);
        return;
      }

      if (!win) {
        // win = Ext.create('iPlusERP.view.MA.WMA600.WMA662_VW_WIN01');
        // win.getController().pCtrl = me;
        // win.getController().pLocation = c.up('grid');
        // win.getController().pSingleFlag = '4';
        // win.getController().pParam1 = me.rSelectRecord.get('OUT_WAREHOUSE_CODE');
        // win.getController().pParam2 = me.rSelectRecord.get('MATERIAL_CODE');
        // win.getController().pParam3 = '0';
        // win.getController().pParam4 = c.dataIndex;
        // win.down('#panel_BtnAll').setHidden(true);
        // win.down('#grid_02').setHidden(true);
        // win.getController().onStoreCombo_02();
        win = Ext.create("iPlusERP.view.common.window.AddLocation");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pLocationSub = c.dataIndex;

        win.getController().pSingleFlag = true;
        win.getController().pWareHouseCode = me.rSelectRecord.get("OUT_WAREHOUSE_CODE");
        win.getController().pMaterialCode = "";
        win.getController().pGubun = "0";
      }
      win.show();
    } else if (c.dataIndex == "IN_LOCATION_NAME") {
      var win;

      if (me.rSelectRecord.get("IN_WAREHOUSE_CODE") == "") {
        showToast("알림", "입고창고를 선택하여 주시기 바랍니다.");
        onCellEditFocus2(me.rSelect, "IN_WAREHOUSE_NAME", grid);
        return;
      }

      if (!win) {
        // win = Ext.create("iPlusERP.view.MA.WMA600.WMA662_VW_WIN01");
        // win.getController().pCtrl = me;
        // win.getController().pLocation = c.up("grid");
        // win.getController().pSingleFlag = "4";
        // win.getController().pParam1 = me.rSelectRecord.get("IN_WAREHOUSE_CODE");
        // win.getController().pParam2 = me.rSelectRecord.get("ALTER_MATERIAL_CODE");
        // win.getController().pParam3 = "0";
        // win.getController().pParam4 = c.dataIndex;
        // win.down("#panel_BtnAll").setHidden(true);
        // win.down("#grid_02").setHidden(true);
        // win.getController().onStoreCombo_02();
        win = Ext.create("iPlusERP.view.common.window.AddLocation");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pLocationSub = c.dataIndex;
        win.getController().pSingleFlag = true;
        win.getController().pWareHouseCode = me.rSelectRecord.get("IN_WAREHOUSE_CODE");
        win.getController().pMaterialCode = "";
        win.getController().pGubun = "0";
      }
      win.show();
    } else if (c.dataIndex == "SYSTEM_LOT_NO") {
      var sm = grid.getSelectionModel().getSelection()[0];

      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmSY114_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam3 = "";
        win.getController().pParam4 = "0";
        win.down("#tf_Search").setValue(sm.get("MATERIAL_CODE"));
        win.getController().onView();
      }
      win.show();
    } else if (c.dataIndex == "ACC_FLAG_NAME") {
      var sm = grid.getSelectionModel().getSelection()[0];

      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO101_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pParam1 = sm.get("IO_FLAG");
        win.getController().pParam2 = "";
      }
      win.show();
    } else if (c.dataIndex == "ALTER_SYSTEM_LOT_NO") {
      var sm = grid.getSelectionModel().getSelection()[0];

      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmSY114_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().pParam3 = "";
        win.getController().pParam4 = "0";
        win.down("#tf_Search").setValue(sm.get("ALTER_MATERIAL_CODE"));
        win.getController().onView();
      }
      win.show();
    }
  },

  /*저장위치 세팅 */
  onSetSingleLocation: function (pGrid, pRecord, col_name) {
    var me = this;

    const record = pGrid.getSelection()[0];
    console.log(col_name);

    if (col_name == "IN_LOCATION_NAME") {
      record.set("IN_LOCATION_CODE", pRecord.get("WL_CODE"));
      record.set("IN_LOCATION_NAME", pRecord.get("WL_NAME"));
    } else if (col_name == "OUT_LOCATION_NAME") {
      record.set("OUT_LOCATION_CODE", pRecord.get("WL_CODE"));
      record.set("OUT_LOCATION_NAME", pRecord.get("WL_NAME"));
    }
  },

  onSetUpLevelCode: function (grid, record) {
    var me = this;

    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set("ACC_FLAG", record.get("CODE_ID2"));
    sm.set("ACC_FLAG_NAME", record.get("CODE_NAME_FULL"));
    sm.set("UP_LEVEL_CODE", record.get("UP_LEVEL_CODE"));

    var value = sm.get("UP_LEVEL_CODE");

    if (sm.get("IO_FLAG") == "455") {
      // 1.입고
      if (value == "001") {
        //입고 or 출고
        material_code = sm.get("S_MATERIAL_CODE");
        material_name = sm.get("S_MATERIAL_NAME");
        material_spec = sm.get("S_MATERIAL_SPEC");
        part_no = sm.get("S_PART_NO");

        sm.set("ALTER_MATERIAL_CODE", material_code);
        sm.set("ALTER_MATERIAL_NAME", material_name);
        sm.set("ALTER_MATERIAL_SPEC", material_spec);
        sm.set("ALTER_PART_NO", part_no);
        sm.set("ALTER_SYSTEM_LOT_NO", "");

        sm.set("MATERIAL_CODE", "");
        sm.set("MATERIAL_NAME", "");
        sm.set("MATERIAL_SPEC", "");
        sm.set("PART_NO", "");
        sm.set("SYSTEM_LOT_NO", "");
      }
    } else if (sm.get("IO_FLAG") == "456") {
      // 2.출고
      if (value == "001") {
        //입고 or 출고
        material_code = sm.get("S_MATERIAL_CODE");
        material_name = sm.get("S_MATERIAL_NAME");
        material_spec = sm.get("S_MATERIAL_SPEC");
        part_no = sm.get("S_PART_NO");

        sm.set("ALTER_MATERIAL_CODE", "");
        sm.set("ALTER_MATERIAL_NAME", "");
        sm.set("ALTER_MATERIAL_SPEC", "");
        sm.set("ALTER_PART_NO", "");
        sm.set("ALTER_SYSTEM_LOT_NO", "");

        sm.set("MATERIAL_CODE", material_code);
        sm.set("MATERIAL_NAME", material_name);
        sm.set("MATERIAL_SPEC", material_spec);
        sm.set("PART_NO", part_no);
        sm.set("SYSTEM_LOT_NO", "");
      }
    }

    /*    
    if (value == "001") {
      //입출고
      if (sm.get("IO_FLAG") == "455") {
        //입고시

        material_code = sm.get("ALTER_MATERIAL_CODE");
        material_name = sm.get("ALTER_MATERIAL_NAME");
        material_spec = sm.get("ALTER_MATERIAL_SPEC");
        lot_no = sm.get("ALTER_SYSTEM_LOT_NO");

      } else if (sm.get("IO_FLAG") == "456") {
        material_code = sm.get("MATERIAL_CODE");
        material_name = sm.get("MATERIAL_NAME");
        material_spec = sm.get("MATERIAL_SPEC");
        lot_no = sm.get("SYSTEM_LOT_NO");
      }

      sm.set("ALTER_MATERIAL_CODE", material_code);
      sm.set("ALTER_MATERIAL_NAME", material_name);
      sm.set("ALTER_MATERIAL_SPEC", material_spec);
      sm.set("ALTER_SYSTEM_LOT_NO", lot_no);

      sm.set("MATERIAL_CODE", material_code);
      sm.set("MATERIAL_NAME", material_name);
      sm.set("MATERIAL_SPEC", material_spec);
      sm.set("SYSTEM_LOT_NO", lot_no);
    } else if (value == "002" || value == "003") {
      //입고 또는 출고
      console.log(sm.get("IO_FLAG"));
      if (sm.get("IO_FLAG") == "455") {
        material_code = sm.get("S_MATERIAL_CODE");
        material_name = sm.get("S_MATERIAL_NAME");
        material_spec = sm.get("S_MATERIAL_SPEC");
        part_no = sm.get("S_PART_NO");

        sm.set("ALTER_MATERIAL_CODE", material_code);
        sm.set("ALTER_MATERIAL_NAME", material_name);
        sm.set("ALTER_MATERIAL_SPEC", material_spec);
        sm.set("ALTER_PART_NO", part_no);
        sm.set("ALTER_SYSTEM_LOT_NO", "");

        sm.set("MATERIAL_CODE", "");
        sm.set("MATERIAL_NAME", "");
        sm.set("MATERIAL_SPEC", "");
        sm.set("PART_NO", "");
        sm.set("SYSTEM_LOT_NO", "");
      } else if (sm.get("IO_FLAG") == "456") {
        material_code = sm.get("S_MATERIAL_CODE");
        material_name = sm.get("S_MATERIAL_NAME");
        material_spec = sm.get("S_MATERIAL_SPEC");
        part_no = sm.get("S_PART_NO");

        sm.set("ALTER_MATERIAL_CODE", "");
        sm.set("ALTER_MATERIAL_NAME", "");
        sm.set("ALTER_MATERIAL_SPEC", "");
        sm.set("ALTER_PART_NO", "");
        sm.set("ALTER_SYSTEM_LOT_NO", "");

        sm.set("MATERIAL_CODE", material_code);
        sm.set("MATERIAL_NAME", material_name);
        sm.set("MATERIAL_SPEC", material_spec);
        sm.set("PART_NO", part_no);
        sm.set("SYSTEM_LOT_NO", "");
      }
    }
      */
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Lot_Single()
   * 내용설명 : LOT 선택후 해당 컬럼에 세팅한다.
   *-------------------------------------------------------------------------*/
  onSet_Lot_Single: function (pRocation, record) {
    var me = this;
    console.log("record:", record);
    var grid = pRocation.up("grid");
    if (pRocation.dataIndex == "SYSTEM_LOT_NO") {
      var sm = grid.getSelectionModel().getSelection()[0];
      console.log("LOT_NO: ", record.get("LOT_NO"));
      sm.set("SYSTEM_LOT_NO", record.get("LOT_NO"));

      sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("OUT_LOCATION_CODE", record.get("WL_CODE"));
      sm.set("OUT_LOCATION_NAME", record.get("WL_NAME"));
      sm.set("IO_QTY", record.get("STOCK_QTY"));
    } else if (pRocation.dataIndex == "ALTER_SYSTEM_LOT_NO") {
      var sm = grid.getSelectionModel().getSelection()[0];

      sm.set("ALTER_SYSTEM_LOT_NO", record.get("LOT_NO"));

      sm.set("IN_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("IN_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("IN_LOCATION_CODE", record.get("WL_CODE"));
      sm.set("IN_LOCATION_NAME", record.get("WL_NAME"));
      sm.set("IO_QTY", record.get("STOCK_QTY"));
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WORK_Single()
   * 내용설명 : 입고창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    //		if(Param == 'WareHouse'){
    //			var sm = pRocation.getSelectionModel().getSelection()[0];
    //
    //			sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    //			sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
    //
    //		}else if(Param == 'Location'){
    //			var sm = pRocation.getSelectionModel().getSelection()[0];
    //			sm.set('WL_CODE', record.get('WL_CODE'));
    //			sm.set('WL_NAME', record.get('WL_NAME'));
    //		}

    console.log(Param);
    switch (Param) {
      case "OUT_WAREHOUSE_NAME":
        var sm = pRocation.getSelectionModel().getSelection()[0];

        sm.set("OUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("OUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        sm.set("OUT_LOCATION_CODE", "000000");
        sm.set("OUT_LOCATION_NAME", "미적용");
        break;
      case "OUT_LOCATION_NAME":
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("OUT_LOCATION_CODE", record.get("WL_CODE"));
        sm.set("OUT_LOCATION_NAME", record.get("WL_NAME"));

        break;
      case "IN_WAREHOUSE_NAME":
        var sm = pRocation.getSelectionModel().getSelection()[0];

        sm.set("IN_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("IN_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        sm.set("IN_LOCATION_CODE", "000000");
        sm.set("IN_LOCATION_NAME", "미적용");
        break;
      case "IN_LOCATION_NAME":
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("IN_LOCATION_CODE", record.get("WL_CODE"));
        sm.set("IN_LOCATION_NAME", record.get("WL_NAME"));
        break;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Material_Single()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_Material_Single: function (grid, record) {
    var me = this;
    var sm = grid.getSelectionModel().getSelection()[0];

    if (me.pParam1 == "MATERIAL_NAME") {
      sm.set("MATERIAL_CODE", record.get("MATERIAL_CODE").trim());
      sm.set("MATERIAL_NAME", record.get("MATERIAL_NAME").trim());
      sm.set("MATERIAL_SPEC", record.get("MATERIAL_SPEC").trim());

      sm.set("PART_NO", record.get("PART_NO").trim());
      sm.set("SYSTEM_LOT_NO", "");
      sm.set("UNIT", record.get("UNIT").trim());
    } else if (me.pParam1 == "ALTER_MATERIAL_NAME") {
      sm.set("ALTER_MATERIAL_CODE", record.get("MATERIAL_CODE").trim());
      sm.set("ALTER_MATERIAL_NAME", record.get("MATERIAL_NAME").trim());
      sm.set("ALTER_MATERIAL_SPEC", record.get("MATERIAL_SPEC").trim());
      sm.set("ALTER_PART_NO", record.get("PART_NO").trim());
      sm.set("ALTER_SYSTEM_LOT_NO", "");
      sm.set("ALTER_UNIT", record.get("UNIT").trim());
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

    // console.log("context.colIdx: ", context.colIdx);
    // console.log("context.column: ", context.column);
    var dataIndex = context.column.dataIndex;
    // console.log("dataIndex: ", dataIndex);

    if (sm.get("IO_NO")) {
      Ext.Msg.alert("알림", "이미 등록된 건은 수정할 수 없습니다.");
      return false;
    }

    // if (sm.get("IO_FLAG") == "455") {
    //   //입고
    //   if (sm.get("UP_LEVEL_CODE") == "001") {
    //     //입고 또는 출고
    //     if (dataIndex == "SYSTEMP_LOT_NO") {
    //       return false;
    //     }
    //   } else {
    //     return false;
    //   }
    // } else if (sm.get("IO_FLAG") == "456") {
    //   if (sm.get("UP_LEVEL_CODE") == "001") {
    //     //입고 또는 출고
    //   }
    // }
  },

  onBeforecellclick: function (table, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    var grid = me.getView().down("#grid_01");
    console.log("grid:", grid);
    console.log("rowIndex:", rowIndex);

    console.log("cellIndex:", cellIndex);
    var columns = grid.getColumns(); // 컬럼 배열 가져오기
    var dataIdx = columns[cellIndex].dataIndex;

    if (dataIdx == "IO_FLAG") {
      return true;
    }
    if (dataIdx == "ACC_FLAG_NAME") {
      return true;
    }

    //1. io_flag="455" and uplevelcode="001" 일경우 출고정보 입력불가
    //2. io_flag="456" and uplevelcode="001" 일경우 입고정보 입력불가
    if (record.get("IO_FLAG") == "455") {
      //입고
      if (record.get("UP_LEVEL_CODE") == "001") {
        //입고 또는 출고
        if (dataIdx == "SYSTEM_LOT_NO") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        } else if (dataIdx == "ALTER_SYSTEM_LOT_NO") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        } else if (dataIdx == "MATERIAL_NAME") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        }
      } else {
        showToast(replaceLocale("알림"), replaceLocale("계정 대체 구분을 선택하세요"));
        return false;
      }
    } else if (record.get("IO_FLAG") == "456") {
      if (record.get("UP_LEVEL_CODE") == "001") {
        //입고 또는 출고
        if (dataIdx == "ALTER_SYSTEM_LOT_NO") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        } else if (dataIdx == "ALTER_MATERIAL_NAME") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        } else if (dataIdx == "IN_WAREHOUSE_NAME") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        } else if (dataIdx == "IN_LOCATION_NAME") {
          // showToast(replaceLocale("알림"), replaceLocale("선택할수 없습니다"));
          return false;
        }
      } else {
        showToast(replaceLocale("알림"), replaceLocale("계정 대체 구분을 선택하세요"));
        return false;
      }
    }
    return true;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_GridColumn01()
   * 내용설명 : 입고일경우 출고컬럼 색상을 회색으로 변경한다
   *-------------------------------------------------------------------------	*/
  onRenderer_GridColumn01: function (value, meta, rec) {
    var me = this;

    var MaterialCode = rec.get("MATERIAL_CODE");
    var MaterialName = rec.get("MATERIAL_NAME");
    var MaterialSpec = rec.get("MATERIAL_SPEC");

    if (rec.get("IO_FLAG") == "456") {
      meta.tdCls = "dbCell";
    } else {
      meta.tdCls = "dbCell-gray";
    }

    // if (rec.get("IO_FLAG") == "455") {
    //   if (rec.get("UP_LEVEL_CODE") == "001") {
    //     meta.tdCls = "dbCell";
    //   } else if (rec.get("UP_LEVEL_CODE") == "002") {
    //     meta.tdCls = "dbCell-gray";
    //   }
    // }
    return value;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRenderer_GridColumn01()
   * 내용설명 : 입출구분이 출고일경우 입고컬럼 색상을 회색으로 변경한다
   *-------------------------------------------------------------------------	*/
  onRenderer_GridColumn02: function (value, meta, rec) {
    var me = this;

    var MaterialCode = rec.get("ALTER_MATERIAL_CODE");
    var MaterialName = rec.get("ALTER_MATERIAL_NAME");
    var MaterialSpec = rec.get("ALTER_MATERIAL_SPEC");

    if (rec.get("IO_FLAG") == "455") {
      meta.tdCls = "dbCell";
    } else {
      meta.tdCls = "dbCell-gray";
    }
    // if (rec.get("IO_FLAG") == "456") {
    //   if (rec.get("UP_LEVEL_CODE") == "001") {
    //     meta.tdCls = "dbCell";
    //   } else if (rec.get("UP_LEVEL_CODE") == "002") {
    //     meta.tdCls = "dbCell-gray";
    //   }
    // }
    return value;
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
            return item.get("WAREHOUSE_NAME").toLowerCase().indexOf(value.toLowerCase()) > -1;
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

    field.setValue("");
  },

  onrendererPictuerColumn: function (value, meta, rec) {
    var me = this;

    var date = getServerDateSync();
    var dateMsec = date.getTime();

    var workImage = imageUrl + "workImage/";
    value =
      '<img src="' +
      workImage +
      value +
      "?" +
      dateMsec +
      '"  width="60" height="60" onError=this.src="resources/images/default_workImage.jpg" />';

    return value;
  },

  onFocus_Combo: function (combo) {
    var me = this;

    var grid = combo.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    var store_455 = me.getViewModel().getStore("storeCombo_02");
    var store_456 = me.getViewModel().getStore("storeCombo_03");

    if (sm.get("IO_FLAG") == "455") {
      combo.setStore(store_455);
    } else if (sm.get("IO_FLAG") == "456") {
      combo.setStore(store_456);
    }
  },
});
