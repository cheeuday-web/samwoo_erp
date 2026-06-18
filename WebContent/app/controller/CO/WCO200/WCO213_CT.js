/***************************************************************************
 * 프로그램명 : 기준정보>거래처관리>거래처분류등록 
 * 파  일  명 : WCO201_CT.js
 * 작  성  자 : 김영식
 * 작  성  일 : 2018.10.15
 * 수정이력 
 *    1. 2018.10.15
 *       - 수정자   : 김영식
 *       - 수정내역 : 

 * 설      명 : 거래처별 분류를 등록하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onViewMain(obj)
 *		대분류조회
 *	3) onViewDetail(obj)
 *		소분류조회
 *	4) onViewAll(obj)
 *		대분류/소분류조회
 *	5) fnValidCheck(obj)
 *		저장시 유효성체크
 *	6) onReg(obj)
 *		대분류저장
 *	7) onRegDetail(obj)
 *		소분류저장
 *  8) onselect(obj)
 *		그리드 클릭시 이벤트
 *=========================================================================*/

Ext.define('iPlusERP.controller.CO.WCO200.WCO213_CT', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO213',

	rRecord: false,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{
				'WCO213': {
					//					afterrender: this.onAfterrender,
					boxready: 'onBoxReady'
				},
				'WCO213 grid': {
					select: this.onSelect
				},
				'WCO213 button': {
					click: this.onBtnClick
				},
			}
		);
	},
	onBoxReady: function () {
		var me = this;


	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : fnValidCheck()
	 * 내용설명 : 저장시 저장내역의 유효성 체크
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;
		me.onViewMain();
		me.onViewAll();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onViewDetail()
	 * 내용설명 : 대분류를 조회하는 함수
	 *-------------------------------------------------------------------------*/
	onViewMain: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		store.load({
			params: {
			},
			callback: function (records, operation, success) {
				if (success) {

					const findRecord = store.findRecord('FOLDER_TYPE_CODE', me.rRecord ? me.rRecord.get('FOLDER_TYPE_CODE') : '');
					grid.setSelection(findRecord ? findRecord : store.getAt(0));
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onViewDetail()
	 * 내용설명 : 소분류를 조회하는 함수
	 *-------------------------------------------------------------------------*/
	onViewDetail: function (folder_type) {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		store.load({
			params: {
				FOLDER_YPE_CODE: me.rRecord ? me.rRecord.get('FOLDER_TYPE_CODE') : ''
			},
			callback: function (records, operation, success) {
				if (success) {

				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onViewAll()
	 * 내용설명 : 하위의 대분류/소분류를 통합해서 조회하는 함수
	 *-------------------------------------------------------------------------*/
	onViewAll: function () {
		var me = this;

		var grid = me.getView().down('#grid_03');
		var store03 = grid.getStore('store_03');
		store03.load({
			params: {
			},
			callback: function (records, operation, success) {
				if (success) {
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : fnValidCheck()
	 * 내용설명 : 저장시 저장내역의 유효성 체크
	 *-------------------------------------------------------------------------*/
	fnValidCheck: function () {

		var me = this;
		var rtnValue = true;

		var grid01 = me.getView().down('#grid_01');
		var store01 = grid01.getStore();

		store01.each(function (record) {
			if (record.get('FOLDER_TYPE_NAME') == '') {
				showToast('알림', '분류명을 입력하세요!');
				rtnValue = false;
			}
		})

		var grid02 = me.getView().down('#grid_02');
		var store02 = grid02.getStore();

		store02.each(function (record) {
			if (record.get('FOLDER_NAME') == '') {
				showToast('알림', '분류명을 입력하세요!');
				rtnValue = false;
			}
		})

		return rtnValue;
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 대분류를 저장
	 *-------------------------------------------------------------------------*/
	onReg: function () {

		var me = this;

		var isThare = false;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		if (me.fnValidCheck() == false) { //저장시 유효성 체크
			showToast('알림', '필수입력사항을 확인하세요!');
			return;
		}

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			me.onRegDetail('1');
			return;
		}

		//등록자와 신규/수정/삭제여부를 변경이 발생한 레코드에 입력
		store.each(function (record) {
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		});

		store.sync({
			success: function () {
				me.onRegDetail('2');
			},
			callback: function () {
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 소분류를 저장
	 *-------------------------------------------------------------------------*/
	onRegDetail: function (tGbn) {

		var me = this;

		var isThare = false;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			if (tGbn == 'A') {
				Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('변경된 사항이 없습니다.'));
			} else {
				me.onView();
			}
			return;
		}

		//등록자와 신규/수정/삭제여부를 변경이 발생한 레코드에 입력
		store.each(function (record) {
			if (record.dirty) {
				record.set('FOLDER_TYPE_CODE', me.rRecord.get('FOLDER_TYPE_CODE'));
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		});

		store.sync({
			success: function () {
				me.onView();
			},
			callback: function () {

			}
		});


	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onselect()
	 * 내용설명 : 대분류 클릭시 소분류 조회를 위한 클릭이벤트
	 *-------------------------------------------------------------------------*/
	onSelect: function (grid, record, index, eOpts) {
		var me = this;


		if (grid.view.ownerGrid.itemId == 'grid_01') {
			me.rRecord = record;

			var FOLDER_TYPE_CODE = record.get('FOLDER_TYPE_CODE');
			me.onViewDetail(FOLDER_TYPE_CODE);
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick()
	 * 내용설명 : 행추가 삭제 버튼의 이벤트 처리
	 *-------------------------------------------------------------------------*/
	onBtnClick: function (btn) {

		if (btn.name == 'btnAdd01') {
			this.onBtnAdd01_Click(btn);
		}
		else if (btn.name == 'btnDelete01') {
			this.onBtnDelete01_Click(btn);
		}
		else if (btn.name == 'btnAdd02') {
			this.onBtnAdd02_Click(btn);
		}
		else if (btn.name == 'btnDelete02') {
			this.onBtnDelete02_Click(btn);
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnAdd01_Click()
	 * 내용설명 : 대분류추가이벤트
	 *-------------------------------------------------------------------------*/
	onBtnAdd01_Click: function (btn) {
		var me = this;

		var grid_01 = btn.up('grid');
		var store_01 = grid_01.getStore();

		var record = {
			FOLDER_TYPE_CODE: '',
			FOLDER_TYPE_NAME: '',
			DELETE_FLAG: '0',
			OPMAN_CODE: gUserId,
			IUD: 'IU',
		}

		store_01.add(record);
		//		onCellEditFocus2(store_01.getCount()-1, 1, grid_01);
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnDelete01_Click()
	 * 내용설명 : 대분류삭제이벤트
	 *-------------------------------------------------------------------------*/
	onBtnDelete01_Click: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();

		if (sm) {
			sm.set('OPMAN_CODE', gUserId);
			sm.set('IUD', 'D');
			store.remove(sm);
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnAdd02_Click()
	 * 내용설명 : 소분류추가이벤트
	 *-------------------------------------------------------------------------*/
	onBtnAdd02_Click: function (btn) {
		var me = this;

		var grid_02 = btn.up('grid');
		var store_02 = grid_02.getStore();

		//		var grid_01 = me.getView().lookup('grid_01');
		var grid_01 = me.getView().down('#grid_01');
		var rec = grid_01.getSelectionModel().getSelection()[0];

		var folder_type_code = rec.get('FOLDER_TYPE_CODE');

		var record = {
			FOLDER_TYPE_CODE: folder_type_code,
			FOLDER_CODE: '',
			FOLDER_NAME: '',
			DELETE_FLAG: '0',
			OPMAN_CODE: gUserId,
			IUD: 'IU',
		}

		store_02.add(record);
		//		onCellEditFocus2(store_02.getCount()-1, 1, grid_02);
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnDelete02_Click()
	 * 내용설명 : 소분류삭제이벤트
	 *-------------------------------------------------------------------------*/
	onBtnDelete02_Click: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var rec = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();

		if (rec) {
			rec.set('OPMAN_CODE', gUserId);
			rec.set('IUD', 'D');
			store.remove(rec);
		}
	}

});