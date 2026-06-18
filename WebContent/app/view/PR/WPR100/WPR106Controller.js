/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>공정작업자등록 
 * 파  일  명 : WPR106_CT.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.10.08
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 공정작업자를 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR100.WPR106Controller', { //iPlusERP 프로젝트에 WPR106 Controller
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR106_CT',				// alias WPR106.CT
    rSelect: 0,
	
	init: function() {
		this.control(
			{
				'WPR106_VW': {

				},
				'WPR106_VW button': {
					click: 'onBtnClick'
				},
				'WPR106_VW #grid_01' : {
					select: 'onSelect'
				}
			}
		);

		//onSetCommonCombo(this, 'cboStore_DAYNIGHT_GBN', '317'); // 주야구분
		//this.onView();

	},
	
	onView: function() {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');

		store.load({
			callback: function(records, op, success) {
				if (success) {
					
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
		
	},
	
	onView_Detail: function(record) {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = me.getViewModel().getStore('store_02');
		
		var grid_01 = me.getView().down('#grid_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];
		var WORKCENTERCD = sm.get('WORKCENTER_CODE');				
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				WORKCENTERCD: WORKCENTERCD
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
		
	},
	
	onBtnNew: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		
		var grid_01 = me.getView().down('#grid_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];
		var WORKCENTER_CODE = sm.get('WORKCENTER_CODE');
		
		var record = {
			FACTORY_CODE:gFactoryCode,
			WORKCENTER_CODE: WORKCENTER_CODE,
			WORK_EMPNO:'',
			WORK_SEQ: '',
			WORK_TEAM: false,
			DAYNIGHT_FLAG: '',
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		};
		
		store.add(record);
		//onCellEditFocus(store.getCount()-1, 2, grid);
	},
	
	onBtnDelete: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_02');				// grid 컴포넌트 찾음
		var sm = grid.getSelectionModel().getSelection()[0];	// grid 선택된 Model 에서 DATA 를 선택한다
		var store = grid.getStore();							// grid에 store get
		var store02 = me.getViewModel().getStore('#grid_01');
		
		if (sm) {											// 그리드에 record 선택되어지면
			Ext.MessageBox.show({							// MessageBox 보여준다
				title:'알림',
				msg: '정말로 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING,
				buttonText:{
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function(btn){
					if (btn == 'yes'){
						sm.set('OPMAN_CODE', gUserId);				// OPMAN_CODE를 gUserId로 세팅
						sm.set('IUD', 'D');							// IUD를 D 로 세팅
						store.remove(sm);							// store에 선택되어진 data 삭제
					    
					    store.sync({								// store 서버 전달
					    	success: function() {					// 성공했을때
					    		showToast('알림', '삭제 하였습니다.');
					    	},
					        callback: function() {					// 성공한 다음에 실행
					        	me.onView();
					    	}
					    });
					}
				}
			});
		} else {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');				//grid에 data가 선택되지 않았을 시
			return;
		}
	},
	
	onReg: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		var grid_01 = me.getView().down('#grid_01');		
		var sm = grid_01.getSelectionModel().getSelection()[0];
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
		    return ;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			if (!rec.get('WORKER_NAME')) {
				Ext.Msg.alert('알림', '작업자를 선택하세요.');
//				onCellEditFocus2(i, 'WORKER_NAME', grid);
				return;
			}
			
			if (!rec.get('DAYNIGHT_GBN')) {
				Ext.Msg.alert('알림', '주야구분을 선택하세요.');
				return;
			}
			
			if (rec.dirty) {
				rec.set('WORK_SEQ', i+1);
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장하였습니다.');				
			},
			callback: function() {
				me.onView();
			}
		});
	},
	
	onSelect: function(rowModel, record, index, eOpts) { //검사항목명 선택시 나오는 대분류 중분류
		var me = this;
		
		me.rSelect = index;
		
		me.onView_Detail(record);
	},
		
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'onBtnNew': {
				me.onBtnNew(btn);
				break;
			}
			case 'onBtnDelete': {
				me.onBtnDelete(btn);
				break;
			}
		}
	},
	
	onFocus: function(field) {
		var me = this;
		
		switch (field.name) {
			case 'EQUIP_SYS_NAME': {
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				break;
			}
		}
	},
	
	onClearTrigger: function(field) {
		var me = this,
			sm;
		
		switch (field.name) {
			case 'EQUIP_SYS_NAME': {
				field.setValue('');
				
				sm = field.up('grid').getSelectionModel().getSelection()[0];
				sm.set('EQUIP_SYS_CD', '');
				break;
			}
		}
	},
	
	onOpenWindow_Grid: function(field) { 	//윈도우 팝업창 오픈
		var me = this,
			sm_02 = me.getView().down('#grid_02').getSelectionModel().getSelection()[0],
			win;
		
		switch (field.name) {
			case 'WORKER_NAME': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR100.WPR106_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
				}
				win.show();
				break;
			}
			case 'EQUIP_SYS_NAME': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR300.WPR302_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = (sm_02) ? sm_02.data['FACTORY_CODE'] : '';
					win.getController().pParam2 = (sm_02) ? sm_02.data['WORK_CODE'] : '';
					win.getController().pParam3 = '1';
				}
				win.show();
				break;
			}
		}
	},
	
	// 도움화면에서 받아온 값을 요청한 위치에 알맞게 세팅
	onSet_Result: function(location, record) {
		var me = this,
			grid = location.up('grid'),
			sm = grid.getSelectionModel().getSelection()[0];
		
		if (location.dataIndex == 'EQUIP_SYS_NAME') {
			sm.set('EQUIP_SYS_NAME', record.get('CODE_NAME_FULL'));
			sm.set('EQUIP_SYS_CD', record.get('CODE_ID2'));
		}
	},
	
	onRenderer_cboStore_DAYNIGHT_GBN: function(value, meta, rec) {
		var me = this;
		
		var store = me.getViewModel().getStore('cboStore_DAYNIGHT_GBN');
		var record = store.findRecord('CODE_ID2', value);
		
		if (record) {
			value = record.get('CODE_NAME_FULL');
		} else if  (value == null || value == 'null') {
			value = '';
		}
		return value;
	},
	
	onSet_GubunText: function(field, pRecord) {
		var me = this;
		var record = field.ownerCt.context.record;

		record.set('PROD_DEPT_CODE', pRecord.get('PROD_DEPT_CODE'));
		record.set('PROD_DEPT_NAME', pRecord.get('PROD_DEPT_NAME'));
		record.set('WORKER_NAME', pRecord.get('WORKER_NAME'));
		record.set('WORKER_CODE',pRecord.get('WORK_EMPNO'));
	}
});