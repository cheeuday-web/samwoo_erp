Ext.define("iPlusERP.controller.MA.WMA500.WMA528_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA528_CT",
  rSelect: 0,
  isThere: true,
  rSelectRecord: false,

  init: function () {
    this.control({
      WMA528_VW: {
        //					beforeclose: this.onBeforeClose
      },

      "WMA528_VW textfield": {
        //					keypress : this.onKeyDown,
        change: this.onChange,
      },
      "WMA528_VW button": {
        click: "onBtnClick",
      },
      "WMA528_VW #grid_01": {
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
        select: this.onSelect,
      },
      "WMA528_VW textfield ": {
        keyup: this.onKeyUp,
      },
    });

    this.onInit();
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
      //			case 'BtnApply' : {
      //				me.onBtnApply(btn);
      //				break;
      //			}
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
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId == "btn_SearchDate01") {
      me.onSet_BtnText(btn, "출고요청일", menu);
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

    me.getView().down("#searchReqEmpNM").setValue("");
    me.getView().down("#searchReqDept").setValue("");
    me.getView().down("#SearchOutputReqNo").setValue("");
    me.getView().down("#SearchOrderNo").setValue("");
    me.getView().down("#SearchWarehouse").setValue("");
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
    var NowDate = Ext.util.Format.date(getServerDateSync(), "Ymd");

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
  //		var NowDate = Ext.util.Format.date( getServerDateSync(), 'Ymd');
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

    // console.log(sm);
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var sm = context.record;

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
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit(obj)
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSetCombo_Factory();
    me.getView().down("#tfOutpuEmpName").setValue(gBaseName);
    me.getView().down("#tfOutpuEmpCode").setValue(gUserId);

    //		onSetCommonCombo(this, 'cboStore_ProdDept', '134'); // 생산부서 콤보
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
        //				win = Ext.create('iPlusERP.view.MA.WMA600.WMA662_VW_WIN01');
        //				win.getController().pCtrl = me;
        //				win.getController().pLocation = c.up('grid');
        //				win.getController().pSingleFlag = '1';
        //				win.getController().pParam1 = me.rSelectRecord.get('INPUT_WAREHOUSE_CODE');
        //				win.getController().pParam2 = 'InLocation';
        //				win.down('#panel_BtnAll').setHidden(true);
        //				win.down('#grid_02').setHidden(true);
        //				win.getController().onStoreCombo_02();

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
        //				win = Ext.create('iPlusERP.view.MA.WMA600.WMA662_VW_WIN01');
        //				win.getController().pCtrl = me;
        //				win.getController().pLocation = c.up('grid');
        //				win.getController().pSingleFlag = '1';
        //				win.getController().pParam1 = me.rSelectRecord.get('OUTPUT_WAREHOUSE_CODE');
        //				win.getController().pParam2 = 'OutLocation';
        //				win.down('#panel_BtnAll').setHidden(true);
        //				win.down('#grid_02').setHidden(true);
        //				win.getController().onStoreCombo_02();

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
      var grid = me.getView().down("#grid_01");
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

    //
    //		if(pRocation.xtype !='textfield') {
    //			var sm = pRocation.getSelectionModel().getSelection()[0];
    //			sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    //			sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
    //
    //		}else{
    //
    //			var store = me.getView().down('#gird_01').getStore();
    //			for (var i=0; i<store.getCount(); i++) {
    //				var rec = store.getAt(i);
    //				rec.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE').trim());
    //				rec.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME').trim());
    //			}
    //
    //		}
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
      sm.set("LOT_INFO", record.get("LOT_NO"));
      sm.set("OUTPUT_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
      sm.set("OUTPUT_WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
      sm.set("OUT_WL_CODE", record.get("WL_CODE"));
      sm.set("OUT_WL_NAME", record.get("WL_NAME"));
      //sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    }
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
    }
    //		else if(Param == 'Location'){
    //
    //			var sm = pRocation.getSelectionModel().getSelection()[0];
    //			sm.set('WL_CODE', record.get('WL_CODE'));
    //			sm.set('WL_NAME', record.get('WL_NAME'));
    //
    //		}
    else if (Param == "InLocation") {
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
        var sm = me.getView().down("#grid_01").getSelectionModel().getSelection()[0];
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

    var tabPanel = me.getView().down("tabpanel");
    if (tabPanel.activeTab.itemId == "grid_tab01") {
      me.onView01();
    } else if (tabPanel.activeTab.itemId == "grid_tab02") {
      me.onView02();
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView01()
   * 내용설명 : 조회1
   *-------------------------------------------------------------------------*/
  onView01: function (pOutput_no, pOutput_date, ouput_flag) {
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
   * 이벤트명 : onView02()
   * 내용설명 : 조회2
   *-------------------------------------------------------------------------*/
  onView02: function () {
    var me = this;

    if (me.getView().down("#cbo_ProdDept").getValue() == "") {
      showToast("알림", "생산부서를 선택하여 주시기바랍니다.");
      return;
    }

    var grid = me.getView().down("#grid_02");
    var store = this.getViewModel().getStore("store_02");

    var FACTORY_CODE = me.getView().down("#cboFactory").getValue();
    var PROD_DATE = Ext.util.Format.date(me.getView().down("#dfProdDate").getValue(), "Ymd");
    var PROD_DEPT = me.getView().down("#cbo_ProdDept").getValue();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        PROD_DATE: PROD_DATE,
        PROD_DEPT: PROD_DEPT,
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

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        console.log("OUTPUT_QTY", record.get("OUTPUT_QTY"));
        if (record.get("OUTPUT_QTY") == 0) {
          onCellEditFocus2(i, "OUTPUT_QTY", grid);
          errCnt++;
          isThere = false;
          return;
        }
        console.log("USE_NAME", record.get("USE_NAME"));
        if (record.get("USE_NAME") == "") {
          onCellEditFocus2(i, "USE_NAME", grid);
          errCnt++;
          isThere = false;
          return;
        }
        console.log("INPUT_WAREHOUSE_NAME", record.get("INPUT_WAREHOUSE_NAME"));
        if (record.get("INPUT_WAREHOUSE_NAME") == "") {
          onCellEditFocus2(i, "INPUT_WAREHOUSE_NAME", grid);
          errCnt++;
          isThere = false;
          return;
        }
        console.log("IN_WL_NAME: ", record.get("IN_WL_NAME"));
        if (record.get("IN_WL_NAME") == "") {
          onCellEditFocus2(i, "IN_WL_NAME", grid);
          errCnt++;
          isThere = false;
          return;
        }
        console.log("LOT_INFO: ", record.get("LOT_INFO"));
        if (record.get("LOT_INFO") == "") {
          //   onCellEditFocus2(i, "LOT_INFO", grid);
          showToast(replaceLocale("알림"), replaceLocale("LOT를 선택하세요"));
          errCnt++;
          isThere = false;
          return;
        }
        // console.log("OUTPUT_WAREHOUSE_NAME", record.get("OUTPUT_WAREHOUSE_NAME"));
        // if (record.get("OUTPUT_WAREHOUSE_NAME") == "") {
        //   showToast(replacelocale("알림"), replacelocale("cn"));
        //   errCnt++;
        //   isThere = false;
        //   return;
        // }
        // console.log("OUT_WL_NAME", record.get("OUT_WL_NAME"));
        // if (record.get("OUT_WL_NAME") == "") {
        //   onCellEditFocus2(i, "OUT_WL_NAME", grid);
        //   errCnt++;
        //   isThere = false;
        //   return;
        // }
        chkCnt++;
      }
    }

    if (chkCnt == 0) {
      isThere = false;
      Ext.Msg.alert("알림", "변경된 내역이 없습니다.");
      return;
    }
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var cnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      if (rec.get("SELECT")) {
        cnt++;
      }
    }
    if (cnt == 0) {
      Ext.Msg.alert(replaceLocale("알림"), replaceLocale("저장대상이 선택되지 않았습니다."));
      return;
    }

    // me.onItemWMA528_DETAIL();
    // return;

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
      params: {
        data: Ext.encode(me.onItemWMA528_DETAIL()),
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
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemWMA528_DETAIL: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    console.log(Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.get("SELECT")) {
        if (record.dirty) {
          record.set("FACTORY_CODE", gFactoryCode);
          record.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
          record.set("OUTPUT_DATE1", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
          record.set("OPMAN_CODE", gUserId);
          record.set("IUD", "IU");

          items.push(record.data);
        }
      }
    }
    console.log("items", items);
    return items;
  },

  // onReg: function () {
  //   var me = this;

  //   var grid = me.getView().down("#grid_01");
  //   var store = grid.getStore();

  //   isThere = true;
  //   me.onRegCheck(grid);
  //   if (!isThere) {
  //     console.log("isThere:", isThere);
  //     return;
  //   }

  //   for (var i = 0; i < store.getCount(); i++) {
  //     var record = store.getAt(i);

  //     if (record.dirty) {
  //       if (record.get("SELECT")) {
  //         record.set("FACTORY_CODE", gFactoryCode);
  //         record.set("OUTPUT_DATE", Ext.util.Format.date(me.getView().down("#dtOutputFrdate").getValue(), "Ymd"));
  //         record.set("OPMAN_CODE", gUserId);
  //         record.set("IUD", "IU");
  //       }
  //     }
  //   }
  //   store.sync({
  //     success: function () {
  //       showToast("알림", "저장하였습니다.");
  //       me.onView();
  //       return;
  //     },
  //     callback: function () {
  //       store.reload();
  //       return;
  //     },
  //   });
  // },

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
          //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
          store.each(function (record) {
            if (record.get("DELETE_FLAG")) {
              record.set("FACTORY_CODE", gFactoryCode);
              //							record.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dtOutputFrdate').getValue(), 'Ymd'));
              record.set("OPMAN_CODE", gUserId);
              record.set("OUTPUT_DATE1", "");
              record.set("IUD", "D");

              store.remove(record);
            }
          });

          store.sync({
            success: function () {
              showToast("알림", "삭제가 완료 되었습니다.");
              me.onView();
              return;
            },
            callback: function () {
              return;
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

    //		onCellEditFocus2(rowIndex+1, 6, grid.ownerGrid);

    //		store.each(function(record, index) {
    //
    //			record.set('OPMAN_CODE', gUserId);
    //			record.set('IUD', 'IU');
    //
    //		});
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
