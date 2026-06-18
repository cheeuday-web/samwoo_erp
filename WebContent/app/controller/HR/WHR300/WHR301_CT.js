/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>근태항목등록
 * 파  일  명 : WHR301_CT.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.10.18
 * 수정이력 
 *    1. 2018.10.18
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근태항목을 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR301_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR301_CT',

	vSelect: null,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{
				'WHR301_VW': {
					boxready: 'onBoxReady'
				},
				'WHR301_VW combobox': {
					change: 'onComboChange',
				},
				'WHR301_VW #grid': {
					cellclick: 'onCellClick'
				}
			}
		);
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
	 *  
	 *  10) onbeforecheckchange(obj)	
	 *=========================================================================*/

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onAfterrender()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onAfterrender: function () {
		var me = this;

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBoxReady()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBoxReady: function () {
		var me = this;
		me.getView().down('#WHR301_VW_cboFactory').setValue(gFactoryCode);
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'WHR301_VW_cboFactory':
				me.onView();
				break;
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onCellClick()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onCellClick: function (view, td, cellIndex, record) {
		var grid = view.up('grid');
		var col = grid.getColumnManager().getColumns()[cellIndex];
		if (col.dataIndex !== 'YN_PAY_GBN_NM') return;

		var plugin = grid.findPlugin('cellediting');
		if (!plugin) return;

		plugin.startEdit(record, col);

		var dv = plugin.getActiveEditor() && plugin.getActiveEditor().field;
		var clearTrigger = dv && dv.getTrigger && dv.getTrigger('clear');

		if (clearTrigger) {
			clearTrigger[(record.get('YN_PAY_GBN')) ? 'show' : 'hide']();
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 데이타 저장함수
	 *-------------------------------------------------------------------------*/
	onReg: function () {
		var me = this;

		var grid = me.getView().down('grid');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);

			rec.set('TIMETABLE', i);

			if (rec.dirty) {

				rec.set('FACTORY_CODE', me.getView().down('#WHR301_VW_cboFactory').getValue());
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');

			}
		}

		store.sync({
			success: function () {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function () {
				me.onView();
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onNew()
	 * 내용설명 : 신규버튼 실행함수
	 *-------------------------------------------------------------------------*/
	onNew: function (btn) {
		var me = this;

		var me = this;

		var grid = this.getView().lookup('grid');

		var store = grid.getStore();

		var rec = {

			DS_CODE: '',
			DS_NAME: '',
			TD_FLAG: '0',
			JI_FLAG: '0',
			R_ABSENCE: '',
			YN_PAY_GBN: '',
			GBN_1: '0',
			GBN_2: '0',
			GBN_3: '0',
			GBN_4: '0',
			GBN_5: '0',
			ETC: '',
			TIMETABLE: 0,
			OPMAN_CODE: gUserId


		};

		store.add(rec);

		onCellEditFocus(store.getCount() - 1, 2, grid);

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDelete(obj)
	 * 내용설명 : 데이타 삭제 실행함수
	 *-------------------------------------------------------------------------*/
	onDelete: function (btn) {
		var me = this;

		var isThare = false;

		var grid = me.getView().down('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 근태항목을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {

					if (sm) {
						sm.set('DS_CODE', sm.get('DS_CODE'));
						sm.set('OPMAN_CODE', gUserId);
						sm.set('FACTORY_CODE', gFactoryCode);
						sm.set('IUD', 'D');
						store.remove(sm);
					}

					store.sync({
						success: function () {
							showToast('알림', '삭제 하였습니다.');
						},
						callback: function () {
							me.onView();
						}
					});
				}
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		var grid = me.getView().lookup('grid');
		grid.store.sorters.clear();
		var store = this.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR301_VW_cboFactory').getValue()
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow(obj)
	 * 내용설명 : 항목값 표시 호출 함수
	 *-------------------------------------------------------------------------*/
	onOpenWindow: function (c) {
		var me = this;

		if (c.reference == 'columns_tf01') {
			var win;
			if (!win) {
				win = Ext.create({ xtype: 'FrmSY108_Window' });
				win.fireEvent('setView', me, '256');
				win.show();
			}
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetValue(obj)
	 * 내용설명 : 항목값 세팅 호출 함수
	 *-------------------------------------------------------------------------*/
	onSetValue: function (ct, rec, Code) {
		var me = this;

		switch (Code) {

			case '256':

				var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
				sm.set('YN_PAY_GBN', rec.get('CODE_ID2'));
				sm.set('YN_PAY_GBN_NM', rec.get('CODE_NAME_FULL'));
				break;
		}

		ct.getView().close();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer_StoreCombo_01(obj)
	 * 내용설명 : 시간/일자구분 코드 선택시  명으로 변환하는 함수
	 *-------------------------------------------------------------------------*/
	onRenderer_StoreCombo_01: function (value, meta, rec) {

		var store = this.getViewModel().getStore('storeCombo_01');
		if (value) {
			var record = store.findRecord('CODE_ID', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onbeforecheckchange(obj)
	 * 내용설명 : 체크박스 변경시 변경될 로우를 찾는 함수
	 *-------------------------------------------------------------------------*/
	onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var grid = checkcolumn.view;
		var store = grid.getStore();
		var record = store.getAt(rowIndex);

		grid.getSelectionModel().select(rowIndex);
	}

});