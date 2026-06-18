Ext.define("iPlusERP.view.MA.WMA500.WMA528Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA528",
  rSelect: 0,
  isThere: true,
  rSelectRecord: false,

  init: function () {
    this.control({
      WMA528: {
      },
      "WMA528 textfield": {
        change: this.onChange,
      },
      "WMA528 button": {
        click: "onBtnClick",
      },
      "WMA528 #grid_01": {
        edit: this.onEdit,
        // beforeedit: this.onBeforeEdit,
        // select: this.onSelect,
      },
      "WMA528 #grid_01 checkcolumn": {
        beforecheckchange: this.onBeforeCheckChange_grid01,
        checkchange: this.onCalculateSum_grid01,
        beforeheadercheckchange: this.onBeforeHeaderCheckChange_grid01,
        headercheckchange: this.onCalculateSum_grid01,
      },
      "WMA528 textfield ": {
        keyup: this.onKeyUp,
      },
      "WMA528 #grid_03": {
        itemdblclick: this.onitemdblclick,
        beforeedit: this.onBeforeEdit,
        cellclick: this.onCellClick,
      },
      "WMA528 #grid_03 checkcolumn": {
        // beforecheckchange: "onbeforecheckchange",
        headercheckchange: "onHeaderCheckChange_Delete",
        checkchange: this.onCheckChange_grid03,
      },
    });

    this.onInit();
  },

  onCheckChange_grid03: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var store = me.getView().down('#grid_03').getStore();
    var record = store.getAt(rowIndex);
    console.log(checkcolumn);

    if (checkcolumn.dataIndex !== 'WAIT_OUT_FLAG') {
      return;
    }

    if (checked) {
      record.set('INPUT_WAREHOUSE_CODE', record.get('WAREHOUSE_WAIT'));
      record.set('INPUT_WAREHOUSE_NAME', record.get('WAREHOUSE_WAIT_NAME'));
    } else {
      record.set('INPUT_WAREHOUSE_CODE', record.get('WAREHOUSE_ORIGIN'));
      record.set('INPUT_WAREHOUSE_NAME', record.get('WAREHOUSE_ORIGIN_NAME'));
    }

  },
  onInit: function () {
    var me = this;

    me.onSetCombo_Factory();
    // me.getView().down("#tfOutpuEmpName").setValue(gBaseName);
    // me.getView().down("#tfOutpuEmpCode").setValue(gUserId);
  },

  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    var selectGrid = me.getView().down("#grid_01");
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_03");
    var outStore = outGrid.getStore();

    var form = me.getView().down("#form_Main").getForm();
    var selectRecrods = [];

    var cRecord = record.copy(null);

    if (view.grid.ownerGrid.itemId == "grid_03") {
      if (me.getView().down("#tf_MainNo").getValue() == "") {
        Ext.MessageBox.show({
          title: "알림",
          msg: " 자재출고 처리대상에서 삭제하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function (btn) {
            if (btn == "yes") {
              outStore.remove(record);
            } else if (btn == "no") {
              return false;
            }
          },
        });
      }

      if (outStore.getCount() == 0) {
        form.reset();
        me.getView().down("#dtOutputFrdate").setValue(new Date());
        outStore.removeAll();
        outStore.clearData();
      }
    }
  },
  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        title: "자재출고처리 리스트",
        fileName: "자재출고처리 리스트.xlsx",
        includeSummary: true,
      });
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
        case "tf_Search":
          me.onView();

          break;
      }
    }
  },
  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue("");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSelect()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
    console.log("row Select!!");
  },

  onCellClick: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    me.rSelect = rowIndex;
    me.rSelectRecord = record;
    console.log("row cell click!!");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_LabelPrint": {
        me.onBtn_LabelPrint(btn); //
        break;
      }
      case "btn_AddMaterial": {
        me.onBtn_AddMaterial(btn); // 품목임의추가
        break;
      }
      case "BtnDelete01": {
        me.onBtnDelete(btn);
        break;
      }
      case "WMA528_VW_Previous": {
        me.onBtnPrevious(btn);
        break;
      }
      case "WMA528_VW_Next": {
        me.onBtnNext(btn);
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
      case "btn_MoveOutPlan": {
        me.onBtn_MoveOutPlan(btn); // 검색어 초기화
        break;
      }
      case "btn_OptionApply": {
        me.onView_OptionField(btn);
        break;
      }
      case "btn_OptionReset": {
        me.onReset_OptionField(btn);
        break;
      }
      case "btn_PrtBarcode": {
        me.onBtn_PrtBarcode(btn);
        break;
      }
    }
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

    me.getView().down("#cboPlant").setValue("");
  },

  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down("#grid_01");
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_03");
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
          cRecord.set("FACTORY_CODE", gFactoryCode);
          cRecord.set("INPUT_NO", "");
          cRecord.set("INPUT_SEQNO", 0);
          cRecord.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
          cRecord.set("OUTPUT_DATE1", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
          cRecord.set("OPMAN_CODE", gUserId);
          cRecord.set("IUD", "IU");
          cRecord.set("OUTPUT_QTY", record.get("AVAILABLE_OUTPUT_QTY"));
          cRecord.set("OLD_OUTPUT_QTY", 0);
          selectRecrods.push(cRecord);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "자재출고 처리대상을 선택하세요.");
      return;
    }

    if (me.getView().down("#tf_MainNo").getValue() != "") {
      if (outStore.getCount() > 0) {
        outStore.removeAll();
        outStore.clearData();
      }
    }

    outStore.add(selectRecrods);

    /* 대기출고 체크박스를 활성화한다. */
    var waitOutCol = outGrid.down("checkcolumn[dataIndex=WAIT_OUT_FLAG]");
    if (waitOutCol) {
      waitOutCol.setDisabled(false);
      waitOutCol.tdCls = '';
      outGrid.getView().refresh();
    }

    //리셋은 맨 마지막에 처리
    form.reset();

    me.rSelectKey = false;

    me.getView().down("#dtOutputFrdate").setValue(new Date());
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "불출요청일", menu);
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
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#SearchMaterialCode").getValue(),
      search2 = me.getView().down("#serchMaterialName").getValue(),
      search3 = me.getView().down("#serchMaterialSpec").getValue(),
      search4 = me.getView().down("#searchReqDept").getValue(),
      search5 = me.getView().down("#searchReqEmpNM").getValue(),
      search6 = me.getView().down("#SearchOrderNo").getValue(),
      search7 = me.getView().down("#SearchOutputReqNo").getValue();
    if (search1 || search2 || search3 || search4 || search5 || search6 || search7) {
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

    me.getView().down("#searchReqEmpNM").setValue("");
    me.getView().down("#searchReqDept").setValue("");
    me.getView().down("#SearchOrderNo").setValue("");
    me.getView().down("#SearchOutputReqNo").setValue("");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnPrevious(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnPrevious: function () {
    var me = this;
    var strDate;

    var WORKDT_DATE = me.getView().down("#dfProdDate").getValue();
    WORKDT_DATE.setDate(WORKDT_DATE.getDate() - 1);
    me.getView().down("#dfProdDate").setValue(WORKDT_DATE);

    this.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnNext(obj)
   * 내용설명 : 전월
   *-------------------------------------------------------------------------*/
  onBtnNext: function () {
    var me = this;
    var strDate;

    var WORKDT_DATE = me.getView().down("#dfProdDate").getValue();
    WORKDT_DATE.setDate(WORKDT_DATE.getDate() + 1);
    me.getView().down("#dfProdDate").setValue(WORKDT_DATE);

    this.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnDelete()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnDelete: function (btn) {
    var me = this;

    var grid = btn.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (sm.get("OUTPUT_NO") == "") {
      showToast("알림", "아직 저장되지 출고건 입니다.<br>삭제 할 수 없습니다.");
      return;
    }

    if (sm) {
      Ext.MessageBox.show({
        title: "알림",
        msg: "정말로 삭제하시겠습니까?",
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: "예(Y)",
          no: "아니요(N)",
        },
        fn: function (btn) {
          if (btn == "yes") {
            sm.set("OPMAN_CODE", gUserId);
            sm.set("IUD", "D");
            store.remove(sm);

            store.sync({
              success: function () {
                showToast("알림", "삭제 하였습니다.");
              },
              callback: function () {
                store.reload();
              },
            });
          }
        },
      });
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_AddMaterial: function (btn) {
    var me = this;

    var cnt = 0;
    // console.log('cnt : ' + cnt);
    var store = me.getView().down("#grid_01").getStore();
    //var Main_No = me.getView().down('#regOrderNo').getValue();

    //		if(Main_No != ''){
    //			/*=========================================================================
    //			 * 가입고처리된 발주건은 품목추가 불가내용 추가
    //			 * 현재 : 발주가 저장된 건은 품목추가 불가
    //			 * 변경 :	1. 발주건중 가입고 처리된 건이 있을경우.
    //			 * 			2. 발주일자 < 오늘일자 인경우
    //			=========================================================================*/
    //			for(var i = 0 ; i< store.getCount() ;i++){
    //				var rec = store.getAt(i);
    //				console.log(Number(rec.get('INPUT_QTY')));
    //
    //				cnt = cnt + Number(rec.get('INPUT_QTY'));
    //			}
    //			if(me.getView().down('#regOrderNo').getValue() != ''){
    //				showToast('알림', '저장된 발주건은 품목을 추가할 수 없습니다.');
    //				return;
    //			}
    //			if (cnt == 0){
    //				showToast('알림', '발주수량을 입력하여 주시기 바랍니다.');
    //				return;
    //			}
    //		}

    var win;

    if (!win) {
      win = Ext.create("iPlusERP.view.common.window.common_Material_PopUp");
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down("#grid_01");
      win.getController().pParam1 = "B";
      win.getController().pParam2 = "";
      //			win.getController().pParam5 = me.getView().down('#regCustCode').getValue();
      //			win.getController().pParam6 = me.getView().down('#regCustName').getValue();
      win.getController().pParam5 = "";
      win.getController().pParam6 = "";
      win.getController().pParam7 = "0";
      win.getController().onView();
    }
    win.show();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Material()
   * 내용설명 : 품목추가 세부항목 그리드에 표시
   *-------------------------------------------------------------------------	*/
  onSet_Material: function (grid, pStore) {
    var me = this;
    var store = me.getView().down("#grid_01").getStore();
    var MaterialNames = "";
    //		var NowDate = Ext.util.Format.date( me.getView().down('#regOrderDate').getValue(), 'Ymd');
    var NowDate = Ext.util.Format.date(new Date(), "Ymd");

    pStore.each(function (record, index) {
      //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
      var cnt = 0;

      for (var i = 0; i < store.getCount(); i++) {
        var Drecord = store.getAt(i);
        if (Drecord.get("MATERIAL_CODE") == record.get("MATERIAL_CODE")) {
          if (MaterialNames == "") {
            MaterialNames = record.get("MATERIAL_NAME");
          } else {
            MaterialNames = MaterialNames + "," + record.get("MATERIAL_NAME");
          }

          cnt = cnt + 1;
        }
      }

      //같은제품이 존재하지 않는 경우에만 레코드 add
      if (cnt == 0) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OUTPUT_NO", "");
        record.set("MATERIAL_CODE", record.get("MATERIAL_CODE"));
        record.set("MATERIAL_NAME", record.get("MATERIAL_NAME"));
        record.set("SEARCH_ITEM_NAME", record.get("SEARCH_ITEM_NAME"));
        record.set("UNIT_NAME", record.get("UNIT_NAME"));
        record.set("SAVE_TIME_STOCK_QTY", 0);
        record.set("PURCHASE_QTY", 0);
        record.set("INPUT_WAREHOUSE_CODE", "");
        record.set("INPUT_WAREHOUSE_NAME", "");
        record.set("OUTPUT_WAREHOUSE_NAME", me.getView().down("#tfOutputWareHouseName").getValue());
        record.set("OUTPUT_WAREHOUSE_CODE", me.getView().down("#tfOutputWareHouseCode").getValue());
        record.set("OUTPUT_EMPNM", me.getView().down("#tfOutpuEmpName").getValue());
        record.set("OUTPUT_EMPCD", me.getView().down("#tfOutpuEmpCode").getValue());
        record.set("OUTPUT_DEPTNM", me.getView().down("#outputDeptName").getValue());
        record.set("OUTPUT_DEPTCD", me.getView().down("#outputDeptCode").getValue());
        record.set("REMARK", "");
        record.set("LAST_SAVE_CHARGE", gUserId);
        record.set("LAST_SAVE_TIME", "");
        record.set("IUD", "IU");
        record.set("OUTPUT_SEQNO", 0);
        record.set("T_ORDER_NO", "");
        record.set("T_ORDER_SEQNO", 0);
        record.set("OUT_WL_CODE", "");
        record.set("IN_WL_CODE", "");
        record.set("LOT_INFO", "");
        record.set("LOT_SEQ", "");
        record.set("OUTPUT_QTY", 0);
        record.set("USE_CODE", "");
        record.set("USE_NAME", "");
        record.set("IN_WL_CODE", "");
        record.set("IN_WL_NAME", "");
        record.set("OUT_WL_CODE", "");
        record.set("OUT_WL_NAME", "");
        record.set("OUTPUT_DEPTCD", "");
        record.set("OUTPUT_DEPTNM", "");

        Ext.Ajax.request({
          url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
          async: false,
          params: {
            FACTORY_CODE: gFactoryCode,
            NOW_DATE: NowDate,
            MATERIAL_CODE: record.get("MATERIAL_CODE"),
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

        record.commit();
        store.add(record);
      }
    });

    //복수 선택된 제품에 대한 알람
    if (MaterialNames != "") {
      //			showToast('알림','선택제품 중 기존에 추가한 ' +cnt+'개의 제품이 있습니다.기존제품은 추가되지 않습니다');
      showToast("알림", "선택제품 중 [" + MaterialNames + "]제품은 이미 추가되어있습니다.");
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnApply(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  //	onBtnApply: function (){
  //		var me = this;
  //		var NowDate = Ext.util.Format.date( new Date(), 'Ymd');
  //
  //		//자재출고처리 스토어를 얻는다
  //		var grid_01 = me.getView().down('#grid_01')
  //		var store_01 = grid_01.getStore();
  //
  //		//출고참조의 내용을 store_01에 추가한다.
  //		var grid_02 = me.getView().down('#grid_02')
  //		var store_02 = grid_02.getStore();
  //
  //		console.log(store_02.getCount());
  //
  //		store_02.each(function(record, index){
  //
  //			if(record.get('SELECT_FLAG') == true){
  //
  //				record.set('FACTORY_CODE', gFactoryCode);
  //				record.set('OUTPUT_NO', '');
  //				record.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
  //				record.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
  //				record.set('SEARCH_ITEM_NAME', record.get('SEARCH_ITEM_NAME'));
  //				record.set('UNIT_NAME', record.get('UNIT_NAME'));
  //				record.set('SAVE_TIME_STOCK_QTY', 0);
  //				record.set('PURCHASE_QTY', 0);
  //				record.set('INPUT_WAREHOUSE_NAME', '');
  //				record.set('OUTPUT_WAREHOUSE_NAME', '');
  //				record.set('OUTPUT_WAREHOUSE_CODE', '');
  //				record.set('OUTPUT_EMPNM', gBaseName);
  //				record.set('OUTPUT_EMPCD', gUserId);
  //				record.set('OUTPUT_DEPTNM', '');
  //				record.set('OUTPUT_DEPTCD', '');
  //				record.set('REMARK', '');
  //				record.set('LAST_SAVE_CHARGE', gUserId);
  //				record.set('LAST_SAVE_TIME', '');
  //				record.set('IUD', 'IU');
  //				record.set('OUTPUT_SEQNO', 0);
  //				record.set('T_ORDER_NO', record.get('WORKDT_NO'));
  //				record.set('T_ORDER_SEQNO', record.get('ITEM_SEQ'));
  //				record.set('OUT_WL_CODE', '');
  //				record.set('IN_WL_CODE', '');
  //				record.set('LOT_INFO', '');
  //				record.set('OUTPUT_QTY', record.get('OUTPUT_QTY') );
  //				record.set('IUD', 'IU');
  //
  //				Ext.Ajax.request({
  //					url: Ext.manifest.api_url + '/com/common/jvStoreFunction_NowQty_Material',
  //				    async: false,
  //				    params: {
  //				    	FACTORY_CODE : gFactoryCode,
  //						NOW_DATE : NowDate,
  //						MATERIAL_CODE : record.get('MATERIAL_CODE')
  //				    },
  //				    success : function(response) {
  //				    	var obj = JSON.parse(response.responseText);
  //				        if (Number(obj.length) > 0) {
  //				        	record.set('SAVE_TIME_STOCK_QTY', Number(obj[0].NOW_QTY));
  //				        }
  //
  //				    },
  //				    failure : function(){
  //				    	Ext.Msg.alert('알림', '재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
  //				        return;
  //				    }
  //				});
  //
  //				store_02.remove(record);
  //
  //				record.commit();
  //				store_01.add(record);
  //			}
  //
  //		});
  //
  //
  //		//자재출고처리 탭으로 이동
  //		var tabpanel = me.getView().down('tabpanel');
  //		tabpanel.setActiveTab(0);
  //	},
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_LabelPrint()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_PrtBarcode: function () {
    var me = this;
    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();
    // let arrayItems = [];

    // for (var i = 0; i < store.getCount(); i++) {
    //   rec = store.getAt(i);
    //   if (rec.get("PRINT_FLAG")) {
    //     arrayItems.push(rec.data);
    //   }
    // }
    if (!me.onItemsBarcode().length) {
      showToast("알림", "출력할 내용이 없습니다.");
      return;
    }

    /*1. 테이블에 데이타를 쌓는다*/
    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_BARCODE_IUD",
      params: {
        data: Ext.util.JSON.encode(me.onItemsBarcode()),
      },
      success: function (response) {
        /*2.바코드를 출력한다.*/
        var w = window.open("", "viewer");
        var url = Ext.manifest.reportUrl + "MA/WMA500/WMA528_REPORT.jsp?";
        var form = document.getElementById("print_Label_TMA528");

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
  },
  onItemsBarcode: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      console.log(i);
      if (record.get("PRINT_FLAG")) {
        /*레코드에 없는 값을 세팅한다.*/
        record.set("EMPLOYEE_NO", gUserId);
        record.set("SEQ", i + 1);
        record.set("LOT_QTY", record.get("OUTPUT_QTY"), { dirty: false });
        record.set("IN_BOX_QTY", 0, { dirty: false });
        record.set("OUT_BOX_QTY", 0, { dirty: false });
        record.set("CUSTOMER_NAME", "", { dirty: false });
        record.set("MANUFACTORY_NAME", "", { dirty: false });
        record.set("BIGO", record.get("REMARK"), { dirty: false });
        console.log(record.data);
        items.push(record.data);
      }
    }

    return items;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    if (record.get("OUT_FLAG") == "1") {
      Ext.Msg.alert("알림", "출고처리된 품목은 수정이 불가능합니다. <br>삭제후 다시 처리하세요.");
      return false;
    }

    if (record.get("INPUT_FLAG") == "1") {
      Ext.Msg.alert("알림", "입고등록된 품목은 수정이 불가능합니다.");
      return false;
    } else if (record.get("INSPECT_FLAG") == "1") {
      Ext.Msg.alert("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
      return false;
    } else {
      return true;
    }
  },

  onHeaderCheckChange_Delete: function (column, checked, eOpts) {
    var me = this;
    if (column.dataIndex != "DELETE_FLAG") return;

    var store = column.up("grid").getStore();
    if (checked) {
      store.each(function (record) {
        if (record.get("OUT_FLAG") == "0") {
          record.set("DELETE_FLAG", false);
        }
      });
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var sm = context.record;
    var mainNo = me.getView().down("#tf_MainNo").getValue();
    if (context.field !== "OUTPUT_QTY") {
      if (mainNo != "") {
        Ext.Msg.alert("알림", "출고처리된 품목은 수정이 불가능합니다. <br>삭제후 다시 처리하세요.");
        return false;
      }
      if (sm.get("OUT_FLAG") == "1") {
        Ext.Msg.alert("알림", "출고처리된 품목은 수정이 불가능합니다. <br>삭제후 다시 처리하세요.");
        return false;
      }

      if (sm.get("INPUT_FLAG") == "1") {
        Ext.Msg.alert("알림", "입고등록된 품목은 수정이 불가능합니다.");
        return false;
      } else if (sm.get("INSPECT_FLAG") == "1") {
        Ext.Msg.alert("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
        return false;
      } else {
        return true;
      }
    } else {
      return true;
    }

  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew(obj)
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;

    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();

    store.removeAll();
    store.clearData();
    me.getView().down("#dtOutputFrdate").setValue(getServerDateSync());
    me.getView().down("#tf_MainNo").setValue('');

    var waitOutCol = grid.down("checkcolumn[dataIndex=WAIT_OUT_FLAG]");
    if (waitOutCol) {
      waitOutCol.setDisabled(false);
      waitOutCol.tdCls = '';
      grid.getView().refresh();
    }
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
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == "tfSallerName") {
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
    } else if (c.itemId == "col_InLocationName") {
      var win;

      if (!me.rSelectRecord.get("INPUT_WAREHOUSE_CODE")) {
        showToast("알림", "입고창고를 선택하여 주시기 바랍니다");
        return;
      }

      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA600.WMA662_VW_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "3";
        win.getController().pParam1 = me.rSelectRecord.get("INPUT_WAREHOUSE_CODE");
        win.getController().pParam2 = me.rSelectRecord.get("MATERIAL_CODE");
        win.getController().pParam3 = "0";
        win.getController().pParam4 = c.itemId;
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_OutLocationName") {
      var win;

      if (!me.rSelectRecord.get("OUTPUT_WAREHOUSE_CODE")) {
        showToast("알림", "출고창고를 선택하여 주시기 바랍니다");
        return;
      }
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA600.WMA662_VW_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        win.getController().pSingleFlag = "3";
        win.getController().pParam1 = me.rSelectRecord.get("OUTPUT_WAREHOUSE_CODE");
        win.getController().pParam2 = me.rSelectRecord.get("MATERIAL_CODE");
        win.getController().pParam3 = "0";
        win.getController().pParam4 = c.itemId;
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_warehouseName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        //				win.getController().pLocation = 'WareHouse';
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "WareHouse";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_LocationName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA600.WMA662_VW_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid");
        //				win.getController().pLocation = 'Location';
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = me.rSelectRecord.get("WAREHOUSE_CODE");
        win.getController().pParam2 = "Location";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "tfOutputWareHouseName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_InputWareHouse") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "col_OutputWareHouse") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.down("#panel_BtnAll").setHidden(true);
        win.down("#grid_02").setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == "outputDeptName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmHR108_Window" });
        win.getController().onSetView(me, c, "");
      }
      win.show();
    } else if (c.itemId == "col_OutputDept") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmHR108_Window" });
        win.getController().onSetView(me, c, "");
      }
      win.show();
    } else if (c.itemId == "tfProdDeptName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmHR108_Window" });
        win.getController().onSetView(me, c, "");
      }
      win.show();
    } else if (c.itemId == "col_useName") {
      var win;
      if (!win) {
        win = Ext.create({ xtype: "FrmSY108_Window" });
        win.fireEvent("setView", me, "426", c);
      }
      win.show();
    } else if (c.itemId == "tfOutpuEmpName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddUsers");
        win.getController().pCtrl = me;
        win.getController().onView(me, c, "");
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "col_LotInfo") {
      var grid = me.getView().down("#grid_03");
      var sm = grid.getSelectionModel().getSelection()[0];

      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA500.WMA528_WIN01");
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pParam1 = me.rSelectRecord.get("MATERIAL_CODE"); //품목코드
        win.getController().pParam2 = ""; //창고코드
        win.getController().pParam3 = gPlantCode; // 사업장
        win.getController().pParam4 = "1,3"; // 창고구분
        win.getController().pParam5 = me.rSelectRecord.get("OUTPUT_QTY"); //출고의뢰량

        // 하단 바(footer toolbar) 가져오기
        var bbar = win.down("toolbar[dock='top']");

        if (bbar) {
          // "적용" 버튼의 인덱스 찾기
          var applyBtn = bbar.down("#btn_Close");
          if (applyBtn) {
            var index = bbar.items.indexOf(applyBtn);
            bbar.insert(index, {
              xtype: "button",
              text: "조회",
              iconCls: "x-fa fa-check-square",
              ui: "btnCls_other2",
              handler: function () {
                win.getController().onView();
              },
            });
          }
        }
      }

      win.show();
      win.getController().onView();
    } else if (c.itemId == "tf_MainNo") {
      var win = Ext.create("Ext.window.Window", {
        title: "자재출고현황",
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
            xtype: "WMA533",
          },
        ],
        listeners: {
          afterrender: function () {
            // 창이 렌더링된 후 콤보박스 값 설정
            var combo = win.down("#cbo_OUTPUT_STATUS");
            if (combo) {
              combo.setValue("0"); // 여기에 원하는 기본값 설정
              combo.setHidden(true); // 여기에 원하는 기본값 설정
            }
          },
        },
        bbar: [
          "->", // 오른쪽 정렬
          {
            text: replaceLocale("조회"),
            ui: "btnCls_other2",
            handler: function () {
              win.down("WMA533").getController().onView();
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
      win.down("#btn_Move_WMA528").setHidden(true);
      // win.down("WMA533").getController().onView();
      win.down("#grid_01").on("itemdblclick", function (view, record, item, index, e, eOpts) {
        me.getView().down("#tf_MainNo").setValue(record.get("OUTPUT_NO"));
        me.getView().down("#dtOutputFrdate").setValue(record.get("OUTPUT_DATE"));
        me.onView_02(record.get("OUTPUT_NO"));
        win.close();
      });
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WareHouse()
   * 내용설명 : 창고위치 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WareHouse: function (pRocation, record, col) {
    var me = this;

    var sm = pRocation.getSelectionModel().getSelection()[0];

    if (col == "col_InLocationName") {
      sm.set("IN_WL_CODE", record.get("WL_CODE").trim());
      sm.set("IN_WL_NAME", record.get("WL_NAME").trim());
    } else if (col == "col_OutLocationName") {
      sm.set("OUT_WL_CODE", record.get("WL_CODE").trim());
      sm.set("OUT_WL_NAME", record.get("WL_NAME").trim());
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Lot_Single()
   * 내용설명 : 입고창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_Lot_Single: function (pRocation, record) {
    var me = this;

    var grid = pRocation.up("grid");
    if (pRocation.itemId == "col_LotInfo") {
      var sm = grid.getSelectionModel().getSelection()[0];
      // sm.set("LOT_INFO", record.get("LOT_NO"));
      sm.set("LOT_SEQ", record.get("LOT_NO"));
      sm.set("OUTPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("OUTPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("OUT_WL_CODE", record.get("WL_CODE"));
      sm.set("OUT_WL_NAME", record.get("WL_NAME"));
      //sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Lot()
   * 내용설명 : 멀티 LOT정보 세팅
   *-------------------------------------------------------------------------*/
  onSet_Lot: function (grid, tStore, tStdQty) {
    var me = this;
    var grid_01 = me.getView().down("#grid_01");
    var store_01 = grid_01.getStore();
    var grid_03 = me.getView().down("#grid_03");
    var store_03 = grid_03.getStore();
    var arrayRecords = [];
    var calQty = 0;
    //요청량을 변수에 담는다
    calQty = tStdQty;
    console.log("--onSet_Lot");
    console.log(tStore);
    console.log(tStore.getCount());
    for (var i = 0; i < tStore.getCount(); i++) {
      var record = tStore.getAt(i);
      if (record.get("SELECT")) {
        console.log(i + ":", record);
        console.log("calQty: ", calQty);
        if (calQty == 0) break;
        var cRecord = me.rSelectRecord.copy(null);

        // cRecord.set("LOT_INFO", record.get("SYSTEM_LOT_NO"));
        cRecord.set("LOT_SEQ", record.get("SYSTEM_LOT_NO"));
        cRecord.set("OUTPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        cRecord.set("OUTPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        cRecord.set("OUT_WL_NAME", record.get("WL_NAME"));
        cRecord.set("OUT_WL_CODE", record.get("WL_CODE"));
        cRecord.set("STOCK_QTY", record.get("STOCK_QTY"));
        console.log("cRecord: ", cRecord);
        if (calQty >= record.get("STOCK_QTY")) {
          //요청량이 Lot수량 보다 큰경우 lot수량을 세팅한다
          cRecord.set("OUTPUT_QTY", record.get("STOCK_QTY"));
          //Lot 수량을 세팅하고 요청량에서 Lot수량을 마이너스 한다.
          calQty = calQty - record.get("STOCK_QTY");
        } else {
          //요청량이 Lot 수량보다 적은경우 남아있는 요청량을 세팅한다.
          cRecord.set("OUTPUT_QTY", calQty);
        }
        console.log("cRecord: ", cRecord);
        arrayRecords.push(cRecord);
      }
    }
    console.log(arrayRecords);

    store_03.removeAt(me.rSelect);
    store_03.insert(me.rSelect, arrayRecords);

    console.log("--onSet_Lot 끝");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WORK_Single()
   * 내용설명 : 입고창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;
    if (Param == "WareHouse") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("INPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("INPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
    } else if (Param == "InLocation") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("IN_WL_CODE", record.get("WL_CODE"));
      sm.set("IN_WL_NAME", record.get("WL_NAME"));
    } else if (Param == "OutLocation") {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set("OUT_WL_CODE", record.get("WL_CODE"));
      sm.set("OUT_WL_NAME", record.get("WL_NAME"));
    } else {
      if (pRocation.xtype != "textfield") {
        var sm = pRocation.getSelectionModel().getSelection()[0];
        sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
        sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      } else {
        if (pRocation.itemId == "tfOutputWareHouseName") {
          me.getView().down("#tfOutputWareHouseCode").setValue(record.get("WAREHOUSE_CODE"));
          me.getView().down("#tfOutputWareHouseName").setValue(record.get("WAREHOUSE_NAME"));

          var store = me.getView().down("#grid_01").getStore();
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);
            rec.set("OUTPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
            rec.set("OUTPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
          }
        } else if (pRocation.itemId == "col_InputWareHouse") {
          var rec = me.rSelectRecord;
          rec.set("INPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
          rec.set("INPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        } else if (pRocation.itemId == "col_OutputWareHouse") {
          var rec = me.rSelectRecord;
          rec.set("OUTPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
          rec.set("OUTPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        }
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetSingleUser()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetSingleUser: function (field, cName, empCode, empName) {
    var me = this;

    if (field.name == "OUTPUT_EMPNAME") {
      me.getView().down("#tfOutpuEmpCode").setValue(empCode);
      me.getView().down("#tfOutpuEmpName").setValue(empName);

      var store = me.getView().down("#grid_01").getStore();
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("OUTPUT_EMPCD", empCode);
        rec.set("OUTPUT_EMPNM", empName);
      }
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
        var sm = me.getView().down("#grid_03").getSelectionModel().getSelection()[0];
        sm.set("USE_CODE", rec.get("CODE_ID2"));
        sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
        break;
      case "txtUseName":
        me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME_FULL"));
        me.getView().down("#txtUseCode").setValue(rec.get("CODE_ID2"));
        break;
    }
    ct.getView().close();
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
   * 이벤트명 : onSetAddrDept()
   * 내용설명 : 부서 세팅
   *-------------------------------------------------------------------------*/
  onSetAddrDept: function (cfield, cName, deptCode, deptName) {
    var me = this;

    if (cfield.name == "Department_Name") {
      me.getView().down("#outputDeptName").setValue(deptName);
      me.getView().down("#outputDeptCode").setValue(deptCode);

      var store = me.getView().down("#grid_01").getStore();
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set("OUTPUT_DEPTCD", deptCode);
        rec.set("OUTPUT_DEPTNM", deptName);
      }
    } else if (cfield.name == "tfProdDeptName") {
      me.getView().down("#tfProdDeptName").setValue(deptName);
      me.getView().down("#tfProdDeptCode").setValue(deptCode);
    } else if (cfield.name == "OUTPUT_DEPTNM") {
      var grid = me.getView().down("#grid_01");
      var store = grid.getStore();
      var record = store.getAt(me.rSelect);

      me.rSelectRecord.set("OUTPUT_DEPTCD", deptCode);
      me.rSelectRecord.set("OUTPUT_DEPTNM", deptName);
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

    // var tabPanel = me.getView().down("tabpanel");
    // if (tabPanel.activeTab.itemId == "grid_tab01") {

    // } else if (tabPanel.activeTab.itemId == "grid_tab02") {
    //   me.onView02();
    // }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView01()
   * 내용설명 : 조회1
   *-------------------------------------------------------------------------*/
  onView_01: function (pOutput_no, pOutput_date, ouput_flag) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("store_01");

    store.load({
      params: {
        FACTORY_CODE: me.getView().down("#cboFactory").getValue(),
        OUTPUT_DATE_FROM: !pOutput_date
          ? Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd")
          : pOutput_date,
        OUTPUT_DATE_TO: !pOutput_date
          ? Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd")
          : pOutput_date,
        OUTPUT_WAREHOUSE_CODE: "",
        EMPLOYEE_NO: gUserId,
        OUT_FLAG: ouput_flag == "1" ? "1" : me.getView().down("#combo_OutFlag").getValue(),
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
        MATERIAL_CODE: me.getView().down("#SearchMaterialCode").getValue(),
        MATERIAL_NAME: me.getView().down("#serchMaterialName").getValue(),
        MATERIAL_SPEC: me.getView().down("#serchMaterialSpec").getValue(),
        OUTPUT_NO: !pOutput_no ? "" : pOutput_no,
        PLANT_CODE: me.getView().down("#cboPlant").getValue().toString(),
        DEPT_NAME: me.getView().down("#searchReqDept").getValue(),
        REQ_EMP_NM: me.getView().down("#searchReqEmpNM").getValue(),

        ORDER_NO: me.getView().down("#SearchOrderNo").getValue(),
        OUTPUT_REQ_NO: me.getView().down("#SearchOutputReqNo").getValue(),
        REQ_WAREHOUSE_NAME: me.getView().down("#SearchWarehouse").getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onCalculateSum_grid01();
            return;
          }
          me.onCalculateSum_grid01();
        }
      },
    });
  },

  onBeforeCheckChange_grid01: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    if (record.get("STOCK_QTY") == 0 || record.get("LOT_SEQ") == "") {
      return false;
    }
    return true;
  },

  onBeforeHeaderCheckChange_grid01: function (checkColumn, checked, e, eOpts) {
    var me = this;
    var store = me.getView().down("#grid_01").getStore();

    // 1. 현재 선택 가능한(LOT_CNT > 0 이고 출고 전인) 모든 레코드가 이미 선택되어 있는지 확인
    var allSelectableChecked = true;
    var selectableCount = 0;

    store.each(function (record) {
      if (record.get("STOCK_QTY") != 0 && record.get("LOT_SEQ") != "") {
        selectableCount++;
        if (!record.get("SELECT")) {
          allSelectableChecked = false;
        }
      }
    });

    // 2. 선택 가능한 항목이 모두 선택되어 있다면 -> '전체 해제' 수행
    //    그렇지 않다면 (하나라도 선택 안 된게 있다면) -> '조건부 전체 선택' 수행
    var targetState = !allSelectableChecked;
    if (selectableCount === 0) targetState = false;

    store.each(function (record) {
      if (targetState) {
        // 조건부 전체 선택: 선택 가능 항목만 체크
        if (record.get("STOCK_QTY") != 0 && record.get("LOT_SEQ") != "") {
          record.set("SELECT", true);
        } else {
          record.set("SELECT", false);
        }
      } else {
        // 전체 해제: 모든 항목 체크 해제
        record.set("SELECT", false);
      }
    });

    // 3. 합계 계산 호출
    me.onCalculateSum_grid01();

    // 4. 헤더 UI 동기화
    // return false로 프레임워크 로직을 막으므로 UI를 수동으로 갱신해줍니다.
    if (checkColumn.getEl()) {
      var checkboxEl = checkColumn.getEl().down(".x-column-header-checkbox");
      if (checkboxEl) {
        if (targetState) {
          checkboxEl.addCls("x-grid-checkcolumn-checked");
        } else {
          checkboxEl.removeCls("x-grid-checkcolumn-checked");
        }
      }
    }
    return false; // 기본 동작 방지
  },

  onCalculateSum_grid01: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var orderQtySum = 0;
    var kiOutputQtySum = 0;
    var outputQtySum = 0;

    store.each(function (record) {
      if (record.get("SELECT")) {
        orderQtySum += Number(record.get("ORDER_QTY") || 0);
        kiOutputQtySum += Number(record.get("KI_OUTPUT_QTY") || 0);
        outputQtySum += Number(record.get("OUTPUT_QTY") || 0);
      }
    });

    var sumField = me.getView().down("#dpf_Summary");
    if (sumField) {
      var format = "0,000.0";
      var val =
        '<span style="font-weight:bold; font-size:20px; color:#333;">' +
        replaceLocale("요청수량") +
        ": " +
        Ext.util.Format.number(orderQtySum, format) +
        "</span>" +
        '<span style="font-weight:bold; font-size:20px; color:#aaa;"> / </span> ' +
        '<span style="font-weight:bold; font-size:20px; color:#FF66B2;">' +
        replaceLocale("기출고수량") +
        ": " +
        Ext.util.Format.number(kiOutputQtySum, format) +
        "</span>" +
        '<span style="font-weight:bold; font-size:20px; color:#aaa;"> / </span> ' +
        '<span style="font-weight:bold; font-size:20px; color:blue;">' +
        replaceLocale("출고수량") +
        ": " +
        Ext.util.Format.number(outputQtySum, format) +
        "</span>";

      sumField.setValue(val);
    }
  },
  onView_02: function (pOutput_no) {
    var me = this;

    var grid = me.getView().down("#grid_03");
    var store = me.getViewModel().getStore("store_03");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTPUT_NO: pOutput_no,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          me.getView().down("#tf_MainNo").setValue(pOutput_no);
          console.log(records);
          /* 대기출고 체크박스를 비활성화 한다. */
          var waitOutCol = grid.down("checkcolumn[dataIndex=WAIT_OUT_FLAG]");
          if (waitOutCol) {
            waitOutCol.setDisabled(true);
            waitOutCol.tdCls = 'x-item-disabled';
            grid.getView().refresh();             // 변경된 클래스 즉시 반영
          }
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView02()
   * 내용설명 : 조회2
   *-------------------------------------------------------------------------*/
  // onView02: function () {
  //   var me = this;

  //   if (me.getView().down("#cbo_ProdDept").getValue() == "") {
  //     showToast("알림", "생산부서를 선택하여 주시기바랍니다.");
  //     return;
  //   }

  //   var grid = me.getView().down("#grid_02");
  //   var store = this.getViewModel().getStore("store_02");

  //   var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
  //   var PROD_DATE = Ext.util.Format.date(me.getView().down("#dfProdDate").getValue(), "Ymd");
  //   var PROD_DEPT = me.getView().down("#cbo_ProdDept").getValue();

  //   store.load({
  //     params: {
  //       FACTORY_CODE: FACTORY_CODE,
  //       PROD_DATE: PROD_DATE,
  //       PROD_DEPT: PROD_DEPT,
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         if (records.length == 0) {
  //           return;
  //         }
  //       }
  //     },
  //   });
  // },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (context.grid.itemId == "grid_01") {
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
    var errCnt = 0;
    var isTrue = true;
    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        console.log("OUTPUT_QTY", record.get("OUTPUT_QTY"));
        if (record.get("OUTPUT_QTY") <= 0) {
          onCellEditFocus2(i, "OUTPUT_QTY", grid);
          errCnt++;
          isTrue = false;
          Ext.Msg.alert(replaceLocale("알림"), replaceLocale("(-)수량은 처리할수 없습니다."));
          return false;
        }
        console.log("USE_NAME", record.get("USE_NAME"));
        if (record.get("USE_NAME") == "") {
          onCellEditFocus2(i, "USE_NAME", grid);
          errCnt++;
          isTrue = false;
          return false;
        }
        console.log("INPUT_WAREHOUSE_NAME", record.get("INPUT_WAREHOUSE_NAME"));
        if (record.get("INPUT_WAREHOUSE_NAME") == "") {
          onCellEditFocus2(i, "INPUT_WAREHOUSE_NAME", grid);
          errCnt++;
          isTrue = false;
          return false;
        }
        console.log("IN_WL_NAME: ", record.get("IN_WL_NAME"));
        if (record.get("IN_WL_NAME") == "") {
          onCellEditFocus2(i, "IN_WL_NAME", grid);
          errCnt++;
          isTrue = false;
          return false;
        }
        console.log("LOT_SEQ: ", record.get("LOT_SEQ"));
        if (record.get("LOT_SEQ") == "") {
          showToast(replaceLocale("알림"), replaceLocale("LOT를 선택하세요"));
          errCnt++;
          isTrue = false;
          return false;
        }
        chkCnt++;
      }
    }

    if (chkCnt == 0) {
      isTrue = false;
      Ext.Msg.alert("알림", "변경된 내역이 없습니다.");
      return false;
    }

    return true;
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();
    var cnt = 0;
    var form = me.getView().down("#form_Main").getForm(),
      values = form.getFieldValues();

    if (!me.onRegCheck()) {
      return;
    }

    if (store.getCount() == 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("저장대상이 없습니다."));
      return;
    }

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
      params: {
        main: Ext.encode(me.onItemWMA528_MAIN(form)),
        detail: Ext.encode(me.onItemWMA528_DETAIL()),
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
        me.getView().down("#tf_MainNo").setValue(obj.OUTPUT_NO);
        me.getView().getEl().unmask();
        me.onView();
        me.onView_02(obj.OUTPUT_NO);
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemWMA528_MAIN: function (form) {
    var me = this;
    var output_no = me.getView().down("#tf_MainNo").getValue();
    const record = form.getValues();

    record.FACTORY_CODE = gFactoryCode;
    record.OUTPUT_NO = output_no == "" ? "" : output_no;
    record.OUTPUT_DATE = Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd");
    record.OUTPUT_DATE1 = Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd");
    record.OUTPUT_EMPNO = gUserId;
    record.OUTPUT_DEPTCD = gDeptCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = "IU";

    console.log(record);
    return record;
  },

  onItemWMA528_DETAIL: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      record.set("FACTORY_CODE", gFactoryCode);
      record.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
      record.set("OUTPUT_DATE1", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
      record.set("OPMAN_CODE", gUserId);
      // record.set("IUD", "IU");
      record.set("IUD", record.get("DELETE_FLAG") ? "D" : "IU");

      record.set("SAVE_TIME_STOCK_QTY", record.get("NOW_QTY_CNT_01"));
      record.set("SAVE_TIME_STOCK_QTY2", record.get("NOW_QTY_CNT_02"));
      record.set("SAVE_TIME_STOCK_QTY3", record.get("NOW_QTY_CA_01"));
      record.set("SAVE_TIME_STOCK_QTY4", record.get("NOW_QTY_CA_02"));
      record.set("SAVE_TIME_STOCK_QTY5", record.get("NOW_QTY_EVC_01"));
      record.set("SAVE_TIME_STOCK_QTY6", record.get("NOW_QTY_EVC_02"));

      items.push(record.data);
    }

    return items;
  },

  onItemWMA528_DEL: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_03");
    // var store = grid.getStore();
    var store = me.getViewModel().getStore("store_03");

    console.log(store);
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.get("DELETE_FLAG")) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
        record.set("OUTPUT_DATE1", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
        record.set("OPMAN_CODE", gUserId);

        record.set("IUD", record.get("DELETE_FLAG") ? "D" : "IU");
        items.push(record.data);
      }
    }
    return items;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;
    var isThare = false;
    var grid = me.getView().down("#grid_03");
    var store = grid.getStore();

    isThere = false;
    store.each(function (record) {
      console.log(record.get("DELETE_FLAG"));
      if (record.get("DELETE_FLAG")) {
        isThere = true;
        return;
      }
    });

    if (!isThere) {
      showToast("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    Ext.MessageBox.show({
      title: "알림",
      msg: "선택건을 삭제 하시겠습니까?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
          Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
            params: {
              // main: Ext.encode(me.onItemWMA528_MAIN(form)),
              data: Ext.encode(me.onItemWMA528_DEL()),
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
              showToast(TITLE_INFO, MESSAGE_DELETE);
              me.getView().down("#tf_MainNo").setValue("");
              me.getView().getEl().unmask();
              store.removeAll();
              store.clearData();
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
          field.getTrigger("clear").show();
        } else {
          field.getTrigger("search").show();
          field.getTrigger("clear").hide();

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
    }
    field.setValue("");
  },
});
