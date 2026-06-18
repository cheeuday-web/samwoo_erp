/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>근태항목적용
 * 파  일  명 : WIN302_CT.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.10.18
 * 수정이력 
 *    1. 2018.10.18
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근태항목적용 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR302_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WHR302_CT',

    vSelect: null,
    
    /*-------------------------------------------------------------------------
     * 이벤트명 : init()
     * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
     *-------------------------------------------------------------------------*/	
	init: function() {
		this.control(
			{
				'WHR302_VW': {

				},
				'WHR302_VW grid': {

					afterrender: this.onAfterrender,
					select : this.onSelect
				},
				'WHR302_VW combo':{
					change : this.onchange
				},
				'WHR302_VW button' : {
					click : this.onBtnClick
				}
			}
		);
		
		this.onInit();
	},

	/*=========================================================================
	 * 주요 이벤트 
	 *-------------------------------------------------------------------------
	 *	1) onInit()
	 *		
	 *	2) onAfterrender()
	 *		
	 *	3) onReg(obj)
	 *		
	 *	4) onNew(obj)
	 *		
	 *	5) onDelete(obj)
	 *		
	 *	6) onView(obj)
	 *		
	 *	7) onOpenWindow(obj)
	 *
	 *	8) onSetValue(obj)		
	 *
	 *  9) onRenderer_StoreCombo_01(obj)	
	 *  10) onbeforecheckchange(obj)	
	 *=========================================================================*/
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/	
	onInit: function() {
		var me = this;
		
//		onSetCommonCombo(this, 'cboStore_Factory', '301'); // 회사명
		me.onSetCombo_Factory();
//		me.onSetCombo_HM_Gijun();
//		me.onView();

	},

	onResize: function(panel, width, height, oldWidth, oldHeight, eOpts) {

	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onAfterrender()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onAfterrender: function() {
		var me = this;
//		me.onView();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick(obj)
	 * 내용설명 : 행삭제, 행추가 버튼기능 호출함수
	 *-------------------------------------------------------------------------*/
	onBtnClick : function(btn) {
		var me = this;

		switch (btn.itemId) {
			case 'BtnAdd01': {
				me.onBtnAdd01(btn);
				break;
			}
			case 'BtnDelete01': {
				me.onBtnDelete(btn);
				break;
			}

		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnAdd01(obj)
	 * 내용설명 : onBtnAdd01 호출
	 *-------------------------------------------------------------------------*/
	onBtnAdd01 : function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid02');
		var store = grid.getStore();
		
		var grid_01 = me.getView().down('#grid01');
		var sm = grid_01.getSelectionModel().getSelection()[0];
		
		var rec = {
				
				FACTORY_CODE	: me.getView().down('#cboFactory').getValue(),
				PAY_TYPE_CODE	: me.getView().down('#cboPayType').getValue(),
				SOO_CODE		: sm.get('SOO_CODE'),
				SOO_NAME		: sm.get('SOO_NAME'),
				DS_CODE		   	: sm.get('DS_CODE'),
				DS_NAME		   	: sm.get('DS_NAME'),
				GROUP_CASE	   	: '',
				GROUP_CODE	   	: '',
				GROUP_NAME	   	: '',
				CAL_SEQ		   	: 0,
				AD_GBN		   	: '',
				HM_GIJUN		: '',
				WAY_CAL		   	: '',
				DS_AMOUNT	   	: 0,
				RATE1		   	: 0,
				RATE2		   	: 0,
				TIMETABLE	   	: '',
				OPMAN_CODE	   	: gUserId,
				IUD		 	   	: 'IU',
				TIMETABLE 		: 0,
				OPMAN_CODE : gUserId
		};
		
		store.add(rec);
		
		onCellEditFocus(store.getCount()-1, 0, grid);

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnDelete(obj)
	 * 내용설명 : onBtnDelete 호출
	 *-------------------------------------------------------------------------*/
	onBtnDelete : function(btn) {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('#grid02');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (!sm){
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return ;
		}
		
		Ext.MessageBox.show({
			title:'알림',
			msg: '선택하신 항목을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes'){
					
					if (sm) {
						sm.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
						sm.set('OPMAN_CODE', gUserId);
						sm.set('IUD', 'D');
						store.remove(sm);
					}
				    
				    store.sync({
				    	success: function() {
				    		showToast('알림', '삭제 하였습니다.');
				    	},
				    	callback: function() {
				    		me.onView();
				    	}
				    });
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onChange()
	 * 내용설명 : 콤보체인지 기능함수
	 *-------------------------------------------------------------------------*/
	onchange: function(combo, newValue, oldValue, eOpts) {
		var me = this;
		
		if(combo.itemId == 'cboFactory'){
			me.getView().down('#cboPayType').setValue(null);
			me.onSetCombo_PayType();
//			me.onView();
		}
		else if(combo.itemId == 'cboPayType'){
			me.onView();
		}

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 데이타 저장함수
	 *-------------------------------------------------------------------------*/
	onReg: function() {
		var me = this;

		var grid = me.getView().down('#grid01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인  

		if(modifiedRecords.length == 0 && removedRecords.length == 0){   

			me.onReg2('1');
		   return ;
		}
	
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.dirty) {
				
				rec.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
				rec.set('PAY_TYPE_CODE', me.getView().down('#cboPayType').getValue());
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
				
			}
		}
		
		store.sync({
			success: function() {
				
			},
			callback: function() {
				me.onReg2('2');
			}
		});
		
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg2()
	 * 내용설명 : 데이타 저장함수
	 *-------------------------------------------------------------------------*/
	onReg2: function(gubun) {
		
		var me = this;
		
		var grid01 = me.getView().down('#grid01')
		var sm = grid01.getSelectionModel().getSelection()[0];

		var grid02 = me.getView().down('#grid02');
		var store = grid02.getStore();
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인  
		
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
				if(gubun == '2'){
					showToast('알림', '저장 하였습니다.');
				}
				return ;
			}
		
		//하단저장
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (rec.dirty) {
				
				rec.set('GROUP_CODE', '03')
				rec.set('GROUP_NAME', '전체')
				rec.set('GROUP_CASE', sm.get('GROUP_CASE'))
				rec.set('DS_CODE', sm.get('DS_CODE'))
				rec.set('DS_NAME', sm.get('DS_NAME'))
				
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
				
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function() {
				
			}
		});
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onNew()
	 * 내용설명 : 신규버튼 실행함수
	 *-------------------------------------------------------------------------*/
	onNew: function(btn) {
		var me = this;
//		
//		var grid = me.getView().down('#grid02');
//		
//		var store = grid.getStore();
//		
//		var rec = {
//				
//				FACTORY_CODE	: gFactoryCode,
//				PAY_TYPE_CODE	: me.getView().down('#cboPayType').getValue(),
//				SOO_CODE		: '',
//				SOO_NAME		: '',
//				DS_CODE		   	: '',
//				DS_NAME		   	: '',
//				GROUP_CASE	   	: '',
//				GROUP_CODE	   	: '',
//				GROUP_NAME	   	: '',
//				CAL_SEQ		   	: 0,
//				AD_GBN		   	: '',
//				HM_GIJUN		: '',
//				WAY_CAL		   	: '',
//				DS_AMOUNT	   	: 0,
//				RATE1		   	: 0,
//				RATE2		   	: 0,
//				TIMETABLE	   	: '',
//				OPMAN_CODE	   	: gUserId,
//				IUD		 	   	: 'IU',
//				TIMETABLE 		: 0,
//				OPMAN_CODE : gUserId
//		};
//		
//		store.add(rec);
//		
//		onCellEditFocus(store.getCount()-1, 2, grid);

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDelete(obj)m
	 * 내용설명 : 데이타 삭제 실행함수
	 *-------------------------------------------------------------------------*/
	onDelete: function(btn) {
		var me = this;
		
//		var isThare = false;
//		
//		var grid = me.getView().down('#grid02');
//		var store = grid.getStore();
//		var sm = grid.getSelectionModel().getSelection()[0];
//		
//		if (!sm){
//			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
//			return ;
//		}
//		
//		Ext.MessageBox.show({
//			title:'알림',
//			msg: '선택하신 항목을 삭제하시겠습니까?',
//			buttons: Ext.Msg.YESNO,
//			icon: Ext.MessageBox.WARNING, 
//			buttonText:{ 
//				yes: '예(Y)', 
//				no: '아니요(N)' 
//			},
//			fn: function(btn){
//				if (btn == 'yes'){
//					
//					if (sm) {
//
//						sm.set('OPMAN_CODE', gUserId);
//						sm.set('IUD', 'D');
//						store.remove(sm);
//					}
//				    
//				    store.sync({
//				    	success: function() {
//				    		showToast('알림', '삭제 하였습니다.');
//				    	},
//				    	callback: function() {
//				    		me.onView();
//				    	}
//				    });
//				}
//			}
//		});
	},	
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/	
	onView : function(){
		var me = this;
	
		var grid = me.getView().down('#grid01');
	    grid.store.sorters.clear();
		
		var store = this.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY_CODE 	: me.getView().down('#cboFactory').getValue(),
				PAY_TYPE 		: me.getView().down('#cboPayType').getValue()
			},
			callback: function(records, op, success) {
				if (success) {
					
					var sm = grid.getSelectionModel().select(0);

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView2(obj)
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/	
	onView2 : function(param1, param2){
		var me = this;
		var Group_Code = '03';

		var store = this.getViewModel().getStore('store_03');


		store.load({
			params: {
				FACTORY_CODE	: me.getView().down('#cboFactory').getValue(),
				PAY_TYPE		: me.getView().down('#cboPayType').getValue(),
				SOO_CODE 		: param1,
				GROUP_CASE 		: param2,
				
				GROUP_CODE		: '03' // 03:전체
			},
			callback: function(records, op, success) {
				if (success) {
					
//					var grid = me.getView().down('#grid03');
//					var sm = grid.getSelectionModel().select(0);

//					me.onView3(param1, param2, Group_Code);
				}
			}
		});
		
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView3(obj)
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/	
	onView3 : function(Param1, Param2, Param3){
		var me = this;
		
		var store = this.getViewModel().getStore('store_03');
		store.sorters.clear();
		store.load({
			params: {
				
				FACTORY_CODE : me.getView().down('#cboFactory').getValue(),
				PAY_TYPE : me.getView().down('#cboPayType').getValue(),
				SOO_CODE : Param1,
				GROUP_CASE : Param2,
				GROUP_CODE : '03'
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
		
	},	
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSelect(obj)
	 * 내용설명 : 메인 클릭시 디테일 조회 이벤트
	 *-------------------------------------------------------------------------*/
	onSelect : function(rowModel, record, index, eOpts){
		var me = this;
		var Group_Case = '';
		var Group_Code = '';
		var Soo_Code = '';

		var grid = rowModel.view.grid;

		if (grid.itemId == 'grid01'){
			Group_Case = record.get('GROUP_CASE');
			Soo_Code = record.get('SOO_CODE');
			
			me.onView2(Soo_Code, Group_Case);	 

		}
		
		else if (grid.itemId == 'grid03'){
			Group_Case = record.get('GROUP_CASE');
			Soo_Code = record.get('SOO_CODE');
			Group_Code = record.get('03');
			me.onView3(Soo_Code, Group_Case, Group_Code);
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow(obj)
	 * 내용설명 : 항목값 표시 호출 함수
	 *-------------------------------------------------------------------------*/
	onOpenWindow: function(c) {
		var me = this;
		
		if (c.dataIndex == 'DS_NAME') {
			var win;
			
			if (!win) {
				win = Ext.create({xtype: 'WHR302_WIN01'});
				win.getController().pCtrl = me;
				win.getController().pLocation = c.up('grid');
				win.getController().pParam1 = me.getView().down('#cboFactory').getValue();
				win.getController().pParam2 = '';
				win.getController().onView();

				win.show();
			}
		}
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetValue(obj)
	 * 내용설명 : 항목값 세팅 호출 함수
	 *-------------------------------------------------------------------------*/	
	onSetValue : function(ct, rec, location){
		var me = this;

		var sm = location.getSelectionModel().getSelection()[0];
		
		sm.set('DS_CODE', rec.get('DS_CODE'));
		sm.set('DS_NAME', rec.get('DS_NAME'));
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_Factory(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onSetCombo_Factory: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_Factory');
		store.load({
			params: {
				CODE_ID1: '301' // 회사명 코드
			},
			callback: function(records, operation, success) {
				if (success) {
					
					me.getView().down('#cboFactory').setValue(gFactoryCode);
					me.onSetCombo_PayType();
				}
			}
		});
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_PayType(obj)
	 * 내용설명 : 급여형태 코보세팅
	 *-------------------------------------------------------------------------*/	
	onSetCombo_PayType: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_PayType');
		
		store.load({
			params: {
				FACTORY_CODE  : me.getView().down('#cboFactory').getValue()
			},
			callback: function(records, operation, success) {
				if (success) {
					me.onSetCombo_HM_Gijun();
					if(records.length != 0){
						me.getView().down('#cboPayType').setValue(records[0].get('PAY_TYPE_CODE'));
					}
					me.onView();
				}
			}
		});
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_HM_Gujun(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onSetCombo_HM_Gijun: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_HM_GIJUN');
		
		store.load({
			params: {
				FACTORY_CODE  : me.getView().down('#cboFactory').getValue()
			},
			callback: function(records, operation, success) {
				if (success) {
//					me.onView();
				}
			}
		});
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer_AD_GBN_NAME(obj)
	 * 내용설명 : 가/감 랜더러
	 *-------------------------------------------------------------------------*/	
	onRenderer_AD_GBN_NAME : function(value){
		
		var me = this;
    	var store = this.getViewModel().getStore('storeCombo_AD_GBN');		
		if (value) {
			var record = store.findRecord('CODE', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer_HM_GIHUN(obj)
	 * 내용설명 : 기준대상 랜더러
	 *-------------------------------------------------------------------------*/	
	onRenderer_HM_GIJUN : function(value){
		
		var me = this;
    	var store = this.getViewModel().getStore('storeCombo_HM_GIJUN');		
		if (value) {
			var record = store.findRecord('CODE', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer_HM_GIHUN(obj)
	 * 내용설명 : 기준대상 랜더러
	 *-------------------------------------------------------------------------*/	
	onRenderer_GroupName : function(value){
		
		var me = this;
    	var store = this.getViewModel().getStore('storeCombo_GroupName');		
		if (value) {
			var record = store.findRecord('CODE', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer_WAY_CAL(obj)
	 * 내용설명 : 계산방법 랜더러
	 *-------------------------------------------------------------------------*/	
	onRenderer_WAY_CAL : function(value){
		
		var me = this;
    	var store = this.getViewModel().getStore('storeCombo_WAY_CAL');		
		if (value) {
			var record = store.findRecord('CODE', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	}

});