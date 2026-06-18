/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>거래처별 구매단가 등록 
 * 파  일  명 : WCO318_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.05
 * 수정이력 
 *    1. 2019.04.05
 *       - 수정자   : 박선희
 *       - 수정내역 :
 *    2. 2019.10.17
 *       - 수정자   : 김창영
 *       - 수정내역 :  구매/가공단가 등록 form 삭제, grid 행추가, 삭제 추가, 품목 추가

 * 설      명 : 거래처별 구매단가를 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO310.WCO318_CT', {
  extend: 'Ext.app.ViewController', //controller

  alias: 'controller.WCO318_CT', //alias : WCO315_CT

  newSelect: false, //newSelect 전역변수 false
  rSelect01: 0, //rSelect01 전역변수 0
  rSelectCustomer: '', //rSelectCustomer 전역변수 ''
  rSelect02: 0, //rSelect02 전역변수 0

  init: function () {
    this.control({
      WCO318_VW: {},
      'WCO318_VW textfield': {
        keypress: 'onKeyPress', //textfield key 눌렀을시 실행되는 함수
        change: this.onChange, //변화가 일어났을때 함수
      },
      'WCO318_VW grid': {
        select: this.onSelect, //grid 선택할때 실행되는 함수
      },
      'WCO318_VW checkcolumn': {
        beforecheckchange: this.onbeforecheckchange, // check box 1개 선택
      },
      'WCO318_VW button': {
        click: 'onBtnClick', // 버튼 클릭시 이벤트
      } /*,
				'WCO318_VW combo': {
					change: 'onView'
				}*/,
    });

    //		onSetCommonCombo(this, 'storeCombo_01', '126'); // 등록여부
    //		onSetCommonCombo(this,	'cboStore_DeleteFlag', '122');	//사용여부
    //		onSetCommonCombo(this, 'storeCombo_VatFlag', '537'); // 부가세구분
    //		onSetCommonCombo(this, 'storeCombo_VatInFlag', '531'); // 부가세포함여부

    this.onSet_cboStore_OrderGBN(); // 발주구분
    this.onSet_cboStore_PriceUnit(); // 단가단위
    this.onSet_cboStore_Currency(); // 통화구분
    //		this.onSet_BeginValue();
    this.onSet_btn();
  },

  /*	onSet_BeginValue: function() {
		var me = this;
		
		var form = me.getView().down('#form_Unit_Purchase');
		
		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function(field){
			field.beginValue = field.originalValue;
			field.dirtyCls = 'fieldDirtyCls01';
		});
	},*/

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Purchase'); //grid_Unit_Purchase itemid 로 찾음
    var store = grid.getStore(); //grid store를 get
    var grid_01 = me.getView().down('#grid_UnitPurchase_Records');
    var store_01 = grid_01.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      //for문 i=0부터 i<스토어에 레코드수만큼 1씩증가
      var record = store.getAt(i); //스토어에 지정된 인덱스에서 레코드

      if (!record.get('MATERIAL_NAME')) {
        //record에서 CUSTOMER_NAME get 못했을때
        Ext.Msg.alert('알림', '품목명을 선택하세요.'); //Msg 박스 출력
        onCellEditFocus2(store.getCount() - 1, 'MATERIAL_NAME', grid); //CUSTOMER_NAME로 포커스가 맞춰짐
        return;
      }
      if (!record.get('INPUT_UPRICE')) {
        //record에서 CUSTOMER_NAME get 못했을때
        Ext.Msg.alert('알림', '원화단가를 입력하세요.'); //Msg 박스 출력
        onCellEditFocus2(store.getCount() - 1, 'INPUT_UPRICE', grid); //CUSTOMER_NAME로 포커스가 맞춰짐
        return;
      }

      if (!record.get('FOR_UPRICE')) {
        //record에서 CUSTOMER_NAME get 못했을때
        Ext.Msg.alert('알림', '외화단가를 입력하세요.'); //Msg 박스 출력
        onCellEditFocus2(store.getCount() - 1, 'FOR_UPRICE', grid); //CUSTOMER_NAME로 포커스가 맞춰짐
        return;
      }

      if (!record.get('APPLY_DATE')) {
        //record에서 CUSTOMER_NAME get 못했을때
        Ext.Msg.alert('알림', '적용일을 선택하세요.'); //Msg 박스 출력
        onCellEditFocus2(store.getCount() - 1, 'APPLY_DATE', grid); //CUSTOMER_NAME로 포커스가 맞춰짐
        return;
      }

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId); // record에 있는 OPMAN_CODE 를 gUserId로 세팅
        record.set('IRU', 'IU'); // record에 있는 IUD 를 IU로 세팅
      }
    }
    store.sync({
      success: function () {
        // 서버에 전달 성공했을씨 showToast 출력
        showToast('알림', '저장하였습니다.');
      },
      callback: function () {
        store.reload(); // 함수 성공후 store 새로고침
        store_01.reload();
      },
    });
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      //Key와 ENTER 가 같다
      this.onView(); //onView 함수 호출
    }
  },

  onSet_cboStore_OrderGBN: function () {
    //발주구분
    var me = this;

    var store = this.getViewModel().getStore('cboStore_OrderGBN'); //cboStore_OrderGBN store를 get
    store.load({
      callback: function (records, op, success) {
        //콜백함수 비동기식처리
        if (success) {
          //성공했을때
          if (records.length == 0) {
            //record 갯수가 0일때
            return; //함수 종료
          }
        }
      },
    });
  },

  onSet_cboStore_PriceUnit: function () {
    //단가단위
    var me = this;

    var store = this.getViewModel().getStore('cboStore_PriceUnit');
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

  onSet_cboStore_Currency: function () {
    //외화통화 combo
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Currency');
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

  onRenderer_GBN: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_OrderGBN');
    if (value) {
      var record = store.findRecord('GBN_CODE', value);
      if (record) {
        return record.get('GBN_NAME');
      }
    }
  },

  onView: function () {
    var me = this;

    var gridCustInfor = me.getView().down('#gridCustInfor');
    var storeCustInfor = me.getViewModel().getStore('storeCustInfor');

    var nCustomerCode = me.getView().down('#txtSearchCustomerCode').getValue();
    var nDeleteFlag = me.getView().down('#cboSearchDeleteFlag').getValue();

    gridCustInfor.setStore(storeCustInfor);

    storeCustInfor.load({
      params: {
        CUSTOMER_CODE: nCustomerCode, //파라미터로 nCustomerCode 보낸다
        CUSTOMER_NAME: '',
        BUSINESS_NO: '',
        DELETE_FLAG: nDeleteFlag, //파라미터로 nDeleteFlag 보낸다
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record1 = store.findRecord('CUSTOMER_CODE', me.rSelectCustomer); //store에서 CUSTOMER_CODE 값에 ''을 찾음
          var record2 = store.findRecord(
            'CUSTOMER_NAME',
            me.rSelectCustomer,
            0,
            true,
            true
          );
          var record = record1 ? record1 : record2;

          if (record) {
            me.rSelect01 = store.indexOf(record);
          } else {
            me.rSelect01 = 0;
          }

          gridCustInfor.getView().refresh();
          gridCustInfor.view.bufferedRenderer.scrollTo(me.rSelect01, false);
          gridCustInfor.getView().focusRow(me.rSelect01); // rSelect01행에 초점을 맞춤
          gridCustInfor.getSelectionModel().select(me.rSelect01); // rSelect01행을 선택
        }
      },
    });
  },

  onView_UnitP_Rcrd: function (rec) {
    // 판매단가 이력 탭 뷰
    var me = this;

    var store = me.getViewModel().getStore('gridStore_UnitPurchase_Records');
    store.load({
      params: {
        CUSTOMER_CODE: rec.get('CUSTOMER_CODE'),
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
    //선택 할때 실행되는 함수
    var me = this;

    switch (rowmodel.view.grid.itemId) {
      case 'gridCustInfor': {
        //itemId가 grid_Material
        me.rSelect01 = index; //index 선언
        me.rSelectCustomer = record.get('CUSTOMER_CODE'); //record에서 CUSTOMER_CODE get
        me.onView_Unit_Purchase(record); // 구매단가 탭 리스트
        me.onView_UnitP_Rcrd(record); // 구매단가 이력 탭 리스트
        me.getView().down('#onBtn_New').setDisabled(false); //onBtn_New 버튼 활성화
        me.getView().down('#onBtn_Delete').setDisabled(false); //onBtn_Delete 버튼 활성화
        me.getView().down('#onBtn_AddMaterial').setDisabled(false); //btn_AddCustomer01 버튼 활성화
        break;
      }
      case 'grid_Unit_Purchase': {
        me.newSelect = false; //newSelect는 false
        me.rSelect02 = index; //rSelect02는 index
        //				me.onSet_SetUnitPurchase(record);  							// onSet_SetUnitPurchase함수에 record 파라미터 보냄
        break;
      }
    }
  },

  onSet_btn: function () {
    var me = this;

    me.getView().down('#onBtn_New').setDisabled(true); //onBtn_New 비활성화
    me.getView().down('#onBtn_Delete').setDisabled(true); //onBtn_Delete 비활성화
    me.getView().down('#onBtn_AddMaterial').setDisabled(true); //btn_AddCustomer01 비활성화
  },

  onView_Unit_Purchase: function (rec) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Purchase');
    var store = me.getViewModel().getStore('gridStore_Unit_Purchase');
    store.load({
      params: {
        CUSTOMER_CODE: rec.get('CUSTOMER_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
            /*
						var form = me.getView().down('#form_Unit_Purchase');
						
						var fields = form.getForm().getFields().items;
						Ext.each(fields, function(field){
							
						    field.originalValue = field.beginValue;
						});
						form.reset();
						return;
					*/
          }

          grid
            .getSelectionModel()
            .select(me.newSelect ? store.getCount() - 1 : me.rSelect02);
        }
      },
    });
  },

  /*onSet_SetUnitPurchase: function(rec){
		var me = this;
				
		var form = me.getView().down('#form_Unit_Purchase').getForm();
		
		
		form.reset();				
		form.loadRecord(rec);
		
	},*/

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'onBtn_New': {
        me.onBtn_New(btn); // 거래처 신규
        break;
      }
      case 'onBtn_Delete': {
        me.onBtn_Delete(btn); // 거래처 삭제
        break;
      }
      case 'onBtn_AddMaterial': {
        me.onBtn_AddMaterial(btn); // 품목 추가
        break;
      }
    }
  },

  onBtn_New: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Purchase');
    var store = grid.getStore();
    var grid_01 = me.getView().down('#gridCustInfor');
    var sm = grid_01.getSelectionModel().getSelection()[0];

    var record = {
      CUSTOMER_CODE: sm.get('CUSTOMER_CODE'),
      DEFAULT_CUST: false,
      MATERIAL_CODE: '',
      MATERIAL_NAME: '',
      INPUT_UPRICE: '0.0',
      FOR_UPRICE: '0.0',
      INPUT_UPRICE2: '0.0',
      FOR_UPRICE2: '0.0',
      ORDER_GBN_CODE: '001',
      UPRICE_UNIT: '003',
      VAT_FLAG: '1',
      VAT_IN_FLAG: '1',
      CURRENCY_CODE: '000001',
      APPLY_DATE: getServerDateSync(),
      BASE_NAME: '',
      OPTIME: '',
      OPMAN_CODE: gUserId,
      IRU: 'IU',
    };

    store.add(record);
    onCellEditFocus2(store.getCount() - 1, 'MATERIAL_NAME', grid);
  },

  /*	onBtn_Reg: function(btn) {		
		
		var me = this;
		
		var grid = me.getView().down('#gridCustInfor');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		var form = me.getView().down('#form_Unit_Purchase').getForm(),
		values = form.getFieldValues();
		
		if (form.isValid()) { // form 유효성 검사
			form.submit({
				url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO318_02_IUD',
				params: {
					CUSTOMER_CODE: sm.get('CUSTOMER_CODE'),
					OPMAN_CODE: gUserId,
					IRU: 'IU'
				},
				waitMsg: '구매단가 저장중...',
				success: function(fp, res) {
					
					showToast('알림', '저장 하였습니다.');
					me.onView_Unit_Purchase(sm);
					
				},
				failure: function(response, request) {
					Ext.Msg.alert('시스템', '구매단가를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				}
			});
		}
	},*/

  onBtn_Delete: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Purchase'); // grid 컴포넌트 찾음
    var sm = grid.getSelectionModel().getSelection()[0]; // grid 선택된 Model 에서 DATA 를 선택한다
    var store = grid.getStore(); // grid에 store get

    if (sm) {
      // 그리드에 record 선택되어지면
      Ext.MessageBox.show({
        // MessageBox 보여준다
        title: '알림',
        msg: '선택항목을 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            sm.set('OPMAN_CODE', gUserId); // OPMAN_CODE를 gUserId로 세팅
            sm.set('IRU', 'D'); // IUD를 D 로 세팅
            store.remove(sm); // store에 선택되어진 data 삭제

            store.sync({
              // store 서버 전달
              success: function () {
                // 성공했을때
                showToast('알림', '삭제 하였습니다.');
              },
              callback: function () {
                // 성공한 다음에 실행
                store.reload();
              },
            });
          }
        },
      });
    } else {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.'); //grid에 data가 선택되지 않았을 시 메세지 출력
      return;
    }
  },

  /*	onbeforecheckchange: function(checkcolumn, rowIndex, checked, eOpts) {	// 체크box 비활성화
		var me = this;
		
		var grid = checkcolumn.view;
		var store = grid.getStore();
		
		for(var i = 0; i < grid.getCount(); i++){
			var record = grid.getAt(i);
			if (record =! rowIndex){								//rowIndex가 i가 아닐때
				return false;										//false 반환			
			}
		}		
	},*/

  onOpenWindow_Grid: function (field) {
    // 거래처명 윈도우 팝업창 오픈
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window'); //윈도우창 생성
      win.getController().pCtrl = me; // win 팝업창에 컨트롤단에 pCtral = me get
      win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = ''; // win 팝업창에 컨트롤단에 pParam1 = '' get
      win.getController().pParam2 = ''; // win 팝업창에 컨트롤단에 pParam2 = '' get
      win.getController().pParam3 = ''; // win 팝업창에 컨트롤단에 pParam3 = '' get
      win
        .down('#grid_Material')
        .columnManager.getHeaderByDataIndex('SELECT')
        .setHidden(true);
      win.down('#panel_BtnAll').setHidden(true);
      win.down('#grid_SelectMaterial').setHidden(true);
      win.getController().onView();
      //					win.on("close", function() {
      //						if (win.getController().rCloseFlag == '1') {
      //							me.onView();
      //						} else {
      //							me.onClearTrigger(field);
      //						}
      //					});
    }
    win.show();
  },

  onBtn_AddMaterial: function (btn) {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down('#ReqDetailList');
      win.getController().pParam1 = 'B';
      win.getController().pParam2 = '';
      win.getController().onView();
    }
    win.show();
  },

  onSet_Material_Single: function (location, pRecord) {
    var me = this;

    var record = location.ownerCt.context.record;

    record.set('MATERIAL_CODE', pRecord.get('MATERIAL_CODE')); //win창에 MATERIAL_CODE get하고 view창에 MATERIAL_CODE 셋팅
    record.set('MATERIAL_NAME', pRecord.get('MATERIAL_NAME')); //win창에 MATERIAL_NAME get하고 view창에 MATERIAL_NAME 셋팅

    //		form.findField('MATERIAL_CODE').setValue(record.get('MATERIAL_CODE').trim());
    //		form.findField('MATERIAL_NAME').setValue(record.get('MATERIAL_NAME').trim());
  },

  onSet_Material: function (location, pStore) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Purchase');
    var store = grid.getStore();
    var grid_01 = me.getView().down('#gridCustInfor');
    var sm = grid_01.getSelectionModel().getSelection()[0];

    pStore.each(function (record, index) {
      var record = {
        DEFAULT_CUST: false,
        CUSTOMER_CODE: sm.get('CUSTOMER_CODE'),
        MATERIAL_CODE: record.get('MATERIAL_CODE'),
        MATERIAL_NAME: record.get('MATERIAL_NAME'),
        UPRICE_UNIT: '003',
        VAT_FLAG: '1',
        VAT_IN_FLAG: '1',
        INPUT_UPRICE: '0.0',
        FOR_UPRICE: '0.0',
        INPUT_UPRICE2: '0.0',
        FOR_UPRICE2: '0.0',
        ORDER_GBN_CODE: '001',
        CURRENCY_CODE: '000001',
        APPLY_DATE: getServerDateSync(),
        BASE_NAME: '',
        OPTIME: '',
        OPMAN_CODE: gUserId,
        IRU: 'IU',
      };
      store.add(record);
    });
  },

  onSetUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_PriceUnit');
    if (value) {
      var record = store.findRecord('UPRICE_UNIT', value);
      if (record) {
        return record.get('UPRICE_UNIT_NAME');
      }
    }
  },

  onRenderer_VAT_FLAG_NM: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_VatFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_VAT_IN_FLAG_NM: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_VatInFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_CODE: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Currency');
    if (value) {
      var record = store.findRecord('CODE_', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_Material');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    var tabpanel = this.getView().down('tabpanel');
    for (var i = tabpanel.items.length; i > -1; i--) {
      var tabs = tabpanel.items.items[i];

      tabpanel.setActiveTab(tabs);
    }

    var excelArray = [];

    excelArray.push(me.getView().down('#gridCustInfor')); // 거래처
    excelArray.push(me.getView().down('#grid_Unit_Purchase')); // 구매단가
    excelArray.push(me.getView().down('#grid_UnitPurchase_Records')); // 구매단가 이력
    excelArray.push(me.getView().down('#grid_IN_History')); // 입고내역

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = excelArray;
      win.getController().pParam2 = '';
      win.getController().onSetExcel();
    }
    win.show();
  },

  onClearTrigger: function (field) {
    var me = this;

    field.setValue('');
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (i != rowIndex) {
        //rowIndex가 i가 아닐때
        record.set('DEFAULT_CUST', false); //DEFAULT_CUST false 셋팅
      }
    }
  },

  onChange: function (field, value) {
    var me = this;
    switch (field.itemId) {
      case 'date_01': {
        //datefield itemId
        value.setMonth(value.getMonth() - 1); //value에 getMonth-1 값
        me.getView().down('#date').setValue(value); //datefield에 value 값을 셋팅
      }
    }
  },
});
