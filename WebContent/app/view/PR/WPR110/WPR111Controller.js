/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정설정
 * 파  일  명 : WPR111Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 제품별 공정설정 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR111Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR111',

  pParam1: '', // 파라미터1 제품인지 자재인지(ex) A, B)
  pParam2: '', // 파라미터2 품목계정(ex) '1120202,1120802,1120808,1120902,1121802,1120404')
  pParam3: '', // 파라미터3 통합검색 텍스트
  pParam4: '', // 파라미터4 품군여부
  pParam5: '', // 파라미터5 BOM등록여부(ex) 1, 0)

  rSelect: 0,
  rRecord: null,
  init: function () {
    this.control({
      WPR111: {
        boxready: 'onBoxReady',
		beforeclose: 'onViewBeforeClose'
      },
      'WPR111 #grid_01': {
        select: 'onSelect',
      },
      'WPR111 #grid_02 ': {
        edit: 'onGridEdit02',
      },
      'WPR111 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR111 button': {
        click: this.onBtn_Click,
      },
    });

    this.onSetCombo_WorkCenter();
  },
  onViewBeforeClose: function(panel) {
	
	var me = this;
	
	if (panel.confirmClose) {
	        return true;
    }
	
	if(me.onGridDirtyCheck() == false){
		return false;
	}
	else{
		return true;
	}
		
  },
  onSetIUD : function(record){
	
	record.set('IUD','IU') ;
	
  },
  onGridChange2: function(field, newValue, oldValue) {

	  var me = this ;
	  
	  var grid = this.getView().down('#grid_02'); // 또는 lookupReference 사용
	  var record = grid.getSelectionModel().getSelection()[0];
		  
	  switch (field.name) {
        case 'REQ_QTY': {
      if (!newValue || newValue <= 0) {
      Ext.Msg.alert('알림', '단위소요량은 0보다 큰 값을 입력해야 합니다.');
      record.set('REQ_QTY', oldValue);
      return;
      }

          record.set('MAN_HOUR', newValue * record.get('MAN_HOUR_UNIT'));
          record.set('LABOR_COST', newValue * record.get('MAN_HOUR_UNIT') * record.get('MAN_RATE') );
		      record.set('IUD','IU') ;
          me.onSet_LaborCost();
          break;
        }		
        case 'MAN_HOUR_UNIT': {
          record.set('MAN_HOUR',record.get('REQ_QTY') * newValue);
          record.set('LABOR_COST', record.get('REQ_QTY') * newValue *  record.get('MAN_RATE'));
		  record.set('IUD','IU') ;
          me.onSet_LaborCost();
          break;
        }
        case 'MAN_RATE': {
          record.set('LABOR_COST', record.get('MAN_HOUR') * newValue);
		  record.set('IUD','IU') ;
          me.onSet_LaborCost();
          break;
        }
      }
		  
  },
  onGridChange3: function(field, newValue, oldValue) {

  	  var me = this ;
  	  
  	  var grid = this.getView().down('#grid_03'); // 또는 lookupReference 사용
  	  var record = grid.getSelectionModel().getSelection()[0];
  		  
      switch (field.name) {
        case 'MAN_HOUR': {
          record.set('AMT',newValue * record.get('MAN_RATE'));
		  record.set('IUD','IU') ;
          me.onSet_LaborCost();
          break;
        }
        case 'MAN_RATE': {
          record.set('AMT', record.get('MAN_HOUR') * newValue);
		  record.set('IUD','IU') ;
          me.onSet_LaborCost();
          break;
        }
      }
  		  
    },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onGridEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onGridEdit02: function (editor, context) {
    var me = this;
	// /console.log('validateedit 발생!'); // 콘솔이 찍히는지 확인
    switch (context.field) {
      case 'WORKCENTER_CODE': {
        var comboStore = me.getViewModel().getStore('cboStore_WorkCenter');
        if (comboStore) {
          var rec = comboStore.findRecord(
            'WORKCENTER_CODE',
            context.record.get('WORKCENTER_CODE')
          );
          //context.record.set('MAN_HOUR', rec.get('WORKER_CNT')); // 선택된 자업장의 이원수
          context.record.set(
            'OUT_SOURCING_FLAG',
            rec.get('OUTORDER_FLAG') == '1' ? true : false
          );
          if (context.record.get('OUT_SOURCING_FLAG') == true) {
            context.record.set('MAN_RATE', rec.get('OUT_MAN_RATE')); // 선택된 작업장의 임율
          } else {
            context.record.set('MAN_RATE', context.record.get('IN_MAN_RATE')); // 선택된 작업장의 임율
          }
          context.record.set(
            'LABOR_COST',
            context.record.get('MAN_HOUR') * context.record.get('MAN_RATE')
          );

          me.onSet_LaborCost();
        }
        break;
      }
    }
  },
/*  onGridEdit03: function (editor, context, eOpts) {
    var me = this;

    switch (context.field) {
      case 'MAN_HOUR': {
        context.record.set(
          'AMT',
          context.record.get('MAN_HOUR') * context.record.get('MAN_RATE')
        );
        me.onSet_LaborCost();
        break;
      }
      case 'MAN_RATE': {
        context.record.set(
          'AMT',
          context.record.get('MAN_HOUR') * context.record.get('MAN_RATE')
        );
        me.onSet_LaborCost();
        break;
      }
    }
  },*/
  onKeyUp_Search: function (field, event) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onBoxReady: function () {
    var me = this;

    //me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cbo_MaterialFlag').setValue(me.pParam2);
    me.getView().down('#tf_Search').setValue(me.pParam3);
  },
  onSet_Factory: function () {
    var me = this;

    //me.getView().down('#cboPlant').setValue(gPlantCode);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onSet_cboStore_Factory: function () {
    //사업장
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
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

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;

    me.onView_02(record);
	//me.onView_03(record);
	
   //me.onSet_LaborCost();
	
  },

  onSet_LaborCost: function () {
    var me = this;

    var grid_01 = me.getView().down('#grid_02');
    var grid_02 = me.getView().down('#grid_03');
    var store_01 = grid_01.getStore();
    var store_02 = grid_02.getStore();

    // 'LABOR_COST' 컬럼의 값을 모두 가져와 합산합니다.
    var SumLABOR_COST = 0;
    store_01.each(function (record) {
      SumLABOR_COST += record.get('LABOR_COST');
    });

    // 'AMT' 컬럼의 값을 모두 가져와 합산합니다.
    var SumAMT = 0;
    store_02.each(function (record) {
      SumAMT += record.get('AMT');
    });

    // 값을 콘솔에 출력해보기

    // 특정 텍스트 필드에 값을 설정합니다.
	// console.log(SumLABOR_COST);
    me.getView().down('#txtAssemblyFee').setValue(Ext.util.Format.number(SumLABOR_COST, '0,000.00'));
    me.getView().down('#txtLaborCost').setValue(Ext.util.Format.number(SumAMT, '0,000.00'));
    me.getView().down('#txtAllLaborCost').setValue(Ext.util.Format.number(SumLABOR_COST + SumAMT, '0,000.00'));
  },

  /*onView2: function (record) {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01');

   	  me.getView().down('#tf_Search').setValue(record.get('MATERIAL_CODE'));

    store.load({
      params: {
        ITEM_GBN: me.pParam1,
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        TYPE_FLAG: '3',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
        BOM_FLAG: me.pParam5,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },*/

  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01');

    if(me.onGridDirtyCheck() == false){
		return ;
	}
	else{
	    store.load({
	      params: {
	        ITEM_GBN: me.pParam1,
	        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
	          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
	          : '',
	        PLANT_CODE: me.getView().down('#cboPlant').getValue()
	          ? me.getView().down('#cboPlant').getValue()
	          : '',
	        TYPE_FLAG: '3',
	        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
	        BOM_FLAG: me.pParam5,
	        OPMAN_CODE: gUserId,
	      },
	      callback: function (records, op, success) {
	        if (success) {
			  
	          grid.getSelectionModel().select(me.rSelect);
			
	        }
	      },
	    });
	}
  },

  onView_02: function (rec) {
    var me = this;
    var grid = me.getView().down('#grid_02');
    var store = grid.getStore('gridStore_02');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: rec.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          me.onView_03(rec);
        }
      },
    });
  },

  onView_03: function (rec) {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = me.getViewModel().getStore('gridStore_03');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: rec.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          me.onSet_LaborCost();
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case 'onBtnNew': {
        me.onBtnNew(btn);
        break;
      }
      case 'onBtnDelete': {
        me.onBtnDelete(btn);
        break;
      }
      case 'onBtnFlowCopy': {
        me.onBtnFlowCopy(btn);
        break;
      }
    }
  },
  onBtnFlowCopy: function (btn) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = btn.itemId;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },
  onBtnNew: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    var gridMain = me.getView().down('#grid_01');
    var sm = gridMain.getSelectionModel().getSelection()[0];
    var ITEM_CODE = sm.get('MATERIAL_CODE');

    var record = {
      ITEM_CODE: ITEM_CODE,
      WORK_SEQ: '',
      REG_SEQ: 0,
      WORK_NAME: '',
      WORKCENTER_NAME: '',
      WORKCENTER_CODE: '',
      PROD_CODE: '',
      PROD_DEPT_NAME: '',
      IUD: 'IU',
    };

    store.add(record);
    //        onCellEditFocus2(store.getCount() - 1, 2, grid);
  },

  onBtnDelete: function (btn) {
	
	
	
    var me = this;
	
	me.onDelete();
	
/*    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    sm.set('FACTORY_CODE', gFactoryCode);
    sm.set('OPMAN_CODE', gUserId);
    sm.set('IUD', 'D');
    store.remove(sm);*/
	
  },
  onReg: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인

    var grid2 = me.getView().down('#grid_03');
    var store2 = grid2.getStore();

    var modifiedRecords2 = store2.getModifiedRecords(); //수정여부 확인
    var removedRecords2 = store2.getRemovedRecords(); //삭제여부 확인

    if (
      modifiedRecords.length == 0 &&
      removedRecords.length == 0 &&
      modifiedRecords2.length == 0 &&
      removedRecords2.length == 0
    ) {
      //record 수정되고 삭제되었을때
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.'); //Msg 화면 출력
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      //0부터 스토어 갯수만큼 1씩 증가하면서 실행
      var rec = store.getAt(i); //store 인덱스가 i번

      if (rec.get('WORK_CODE') == '') {
        //저장 버튼 눌렀을시 포커스가 새로운 textfield로
		onCellEditFocus2(i, 'WORK_NAME', grid); 
        Ext.Msg.alert('알림', '공정을 선택하세요!');
        return;
      }

      if (rec.get('WORKCENTER_CODE') == '') {
        //저장 버튼 눌렀을시 포커스가 새로운 textfield로
		onCellEditFocus2(i, 'WORKCENTER_CODE', grid); 
        Ext.Msg.alert('알림', '작업장을 선택하세요!');
        return;
      }

      if (rec.get('PROD_CODE') == '') {
        //저장 버튼 눌렀을시 포커스가 새로운 textfield로
		
        Ext.Msg.alert('알림', '공정품을 선택하세요!');
		onCellEditFocus2(i, 'PROD_CODE', grid); 
        return;
      }
	  
/*	  if (rec.get('MAN_RATE') == 0) {
	      //저장 버튼 눌렀을시 포커스가 새로운 textfield로
		  
	      Ext.Msg.alert('알림', '임율(원/sec)이 입력되지 않았습니다!');
		  onCellEditFocus2(i, 'MAN_RATE', grid); 
	      return;
	    }
			*/


      if (rec.dirty) {
        rec.set('FACTORY_CODE', gFactoryCode);
        rec.set('OPMAN_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    /*        var updatedUrl = store.getProxy().getUrl();
		console.log(updatedUrl);
*/
    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
		me.onView_02(me.rRecord);
	  },
    });

    me.onRegGrid03();
  },
    onDelete: function (btn) {
      var me = this;

      var grid = me.getView().down('#grid_02');
      var store = grid.getStore();


      for (var i = store.getCount()-1; i>=0; i--) {
        //0부터 스토어 갯수만큼 1씩 증가하면서 실행
        var rec = store.getAt(i); //store 인덱스가 i번
        if (rec.get('SELECT_FLAG')==true || rec.get('SELECT_FLAG')==1) {
          rec.set('FACTORY_CODE', gFactoryCode);
          rec.set('OPMAN_CODE', gUserId);
          rec.set('IUD', 'D');
          store.remove(rec);
        }
      }


    },
  onRegGrid03: function () {
    var me = this;

    var grid = me.getView().down('#grid_03');
    var store = grid.getStore();
    /*
        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {   	//record 수정되고 삭제되었을때
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');						//Msg 화면 출력
            return;
        }*/
	
	var gridMain = me.getView().down('#grid_01');
	    var sm = gridMain.getSelectionModel().getSelection()[0];
	    var itemCode = sm.get('MATERIAL_CODE');
		
    for (var i = 0; i < store.getCount(); i++) {
      //0부터 스토어 갯수만큼 1씩 증가하면서 실행
      	var rec = store.getAt(i); //store 인덱스가 i번

	    if (rec.dirty || (rec.get('MAN_HOUR') != 0 && rec.get('ITEM_CODE') != itemCode))  {
	        rec.set('FACTORY_CODE', gFactoryCode);
	        rec.set('OPMAN_CODE', gUserId);
			rec.set('IUD', 'IU');
			rec.set('ITEM_CODE', itemCode);
	     }
   }

    store.sync({
      success: function () {
		
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
		me.onView_03(me.rRecord);
	  },
    });
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        fromDate = null;
        toDate = null;
      }
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
    //me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cbo_MaterialFlag').setValue(me.pParam2);
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this,
      btn = menu.up('button');

    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
  // 품목명(column) keyup
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },
  onSearchMaterial: function (field) {
    // 품목명 윈도우 팝업창 오픈
    var me = this;

	var gridMain = me.getView().down('#grid_01');
    var sm = gridMain.getSelectionModel().getSelection()[0];
	var itemCode = sm.get('MATERIAL_CODE');
    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.getController().pParam3 = field.getValue();
	win.getController().pParentCode = itemCode;

    win.show();
  },
  onSeWorkFlowCopy: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore('gridStore_02');

    var gridMain = me.getView().down('#grid_01');
    var sm = gridMain.getSelectionModel().getSelection()[0];
    var itemCode = sm.get('MATERIAL_CODE');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: record.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          for (var i = 0; i < store.getCount(); i++) {
            //0부터 스토어 갯수만큼 1씩 증가하면서 실행
            var rec = store.getAt(i); //store 인덱스가 i번

            rec.set('FACTORY_CODE', gFactoryCode);
            rec.set('OPMAN_CODE', gUserId);
            rec.set('ITEM_CODE', itemCode);
            if (rec.get('IUD') == '') {
              rec.set('IUD', 'IU');
            }
          }
        }
      },
    });

    var grid2 = me.getView().down('#grid_03');
    var store2 = grid2.getStore('gridStore_03');

    store2.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: record.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          for (var i = 0; i < store2.getCount(); i++) {
            //0부터 스토어 갯수만큼 1씩 증가하면서 실행
            var rec = store2.getAt(i); //store 인덱스가 i번
            if (rec) {
              rec.set('FACTORY_CODE', gFactoryCode);
              rec.set('OPMAN_CODE', gUserId);
              rec.set('ITEM_CODE', itemCode);
              rec.set('IUD', 'IU');
            }
          }
        }
      },
    });
  },
  onSetSingleMaterial: function (field, record) {
    var me = this;

    if (field == 'onBtnFlowCopy') {
      me.onSeWorkFlowCopy(record);
      return;
    }

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    const findRecord = store.findRecord(
      'MATERIAL_CODE',
      record.get('MATERIAL_CODE').trim(),
      0,
      false,
      false,
      true
    );

    if (!findRecord) {
	      sm.set('PROD_CODE', record.get('MATERIAL_CODE'));
	      sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
	      sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
	      sm.set('UNIT_NAME', record.get('UNIT_NAME'));
		  sm.set('PLANT_CODE', record.get('PLANT_CODE'));
	      sm.set('PLANT_NAME', record.get('PLANT_NAME'));
/*	      if (record.get('ITEM_LABOR_COST') != 0) {
	        sm.set('LABOR_COST', record.get('ITEM_LABOR_COST'));
	      }*/
	      sm.set('IN_MAN_RATE', record.get('IN_MAN_RATE'));
	      sm.set('OUT_MAN_RATE', record.get('OUT_MAN_RATE'));
		  
		  
		  if(sm.get('REQ_QTY') == '' || sm.get('REQ_QTY') == 0 || sm.get('REQ_QTY') == null){
		
	      	  sm.set('REQ_QTY', record.get('NEED_QUANTITY'));			 
		  }
		  
		  sm.set('MAN_HOUR', sm.get('REQ_QTY') * sm.get('MAN_HOUR_UNIT'));
  		  sm.set('LABOR_COST', sm.get('REQ_QTY') * sm.get('MAN_HOUR_UNIT') * sm.get('MAN_RATE'));

		  me.onSet_LaborCost();
    } else {
	      Ext.Msg.alert('알림', '품목코드가 존재합니다');
	      sm.set('PROD_CODE', '');
	      sm.set('MATERIAL_NAME', '');
	      sm.set('MATERIAL_SPEC', '');
	      sm.set('UNIT_NAME', '');
	      sm.set('PLANT_NAME', '');
		  sm.set('REQ_QTY', 1);
      return;
    }
	
/*	Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
        async: false,
        params: {
            ITEM_CODE: record.get('MATERIAL_CODE'),
            CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
            D_CUSTOMER_CODE: me.getView().down('#regDelCustCode').getValue(),
            DATE: OrderDate,
        },
        success: function (response) {
            var obj = JSON.parse(response.responseText);

            sm = grid.getSelectionModel().getSelection()[0];

            sm.set('SEARCH_ITEM_NAME', record.get('SEARCH_ITEM_NAME'));
            sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
            sm.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
            if (Number(obj.length) > 0) {
                sm.set('ORDER_UNIT', obj[0].UPRICE_UNIT);
                sm.set('ORDER_UPRICE_UNIT', obj[0].UPRICE_UNIT);
                sm.set('ORDER_PRICE', obj[0].INPUT_UPRICE);
                sm.set('VAT_FLAG', obj[0].VAT_FLAG);
                sm.set('VAT_INC_FLAG', obj[0].VAT_IN_FLAG);
                sm.set('MAX_ORDER_QTY', obj[0].MAX_ORDER_QTY);
                sm.set('MIN_ORDER_QTY', obj[0].MIN_ORDER_QTY);
            }
        },
        failure: function () {
            Ext.Msg.alert(
                '알림',
                '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
            );
            return;
        },
    });*/
  },
  onSearchWorkCode: function (field) {
    // 품목명 윈도우 팝업창 오픈
    var me = this;

    const win = Ext.create('iPlusERP.view.PR.WPR100.WPR108_WIN01');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.getController().pParam3 = field.getValue();

    win.show();
  },
  onWorkCodeSet: function (field, record) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('MODULE_CODE', record.get('WORK_CODE'));
    sm.set('WORK_NAME', record.get('WORK_NAME'));
    sm.set('WORK_PLACE_CODE', record.get('WORKCENTER_CODE'));
    sm.set('WORKCENTER_CODE', record.get('WORKCENTER_CODE'));
  },
  onRenderer_WorkCenter: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WorkCenter');
    if (value) {
      var rec = store.findRecord('WORKCENTER_CODE', value);
      if (rec) {
        return rec.get('WORKCENTER_NAME');
      }
    }
  },

  onSetCombo_WorkCenter: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WorkCenter');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },  
  onGridDirtyCheck : function(){
	
	var me = this ;
	var grid2 = me.getView().down('#grid_02');
	var store2 = grid2.getStore();
	
	var grid3 = me.getView().down('#grid_03');
	var store3 = grid3.getStore();
	
	var rtnValue = false ;
	
	if (store2.getModifiedRecords().length > 0 || store3.getModifiedRecords().length > 0) {
        Ext.Msg.confirm(
            '확인',
            '변경된 데이터가 있습니다. 저장하시겠습니까?',
            function(btn) {
                if (btn === 'yes') {
					rtnValue =  false;
                } else {
                    store2.rejectChanges();
					store3.rejectChanges();			
					me.onSet_LaborCost();		
					
					me.onView();
					rtnValue =  true;
                }				
				
            }
        );
    }
	else{
		return true;
	}
	
	return rtnValue;
  }
});
