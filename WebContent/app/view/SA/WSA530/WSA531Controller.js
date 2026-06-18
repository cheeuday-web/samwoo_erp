/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 거래처기초잔액등록
 * 파  일  명 : WSA531Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 거래처기초잔액등록 WSA531Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA531Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA531',


	rRecord: false,

	init: function () {//처음시작하는 함수 
		this.control(
			{
				'WSA531': {
					show: this.onShow
				},
				'WSA531 button': {
					click: 'onBtnClick'
				},
				'WSA531_VW grid': {
					select: 'onSelect'
				}
			}
		);


	},

	onShow: function () {
		var me = this;

		me.onView();
	},

	onKeyUp_Search: function (field, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onView: function () { //조회버튼 함수 
		var me = this;
		var store = me.getViewModel().getStore('store_01');
		store.load({
			params: { //조회조건 
				CUSTOMER_NAME: (me.getView().down('#WSA531_VW_tf_Customer').getValue() ? me.getView().down('#WSA531_VW_tf_Customer').getValue() : ''),
				IYEAR: Ext.util.Format.date(me.getView().down('#WSA531_VW_yymm').getValue(), 'Y'),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},

	onReg: function () { //저장함수 
		var me = this;

		var grid = me.getView().down('#WSA531_VW_grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		var IYEAR = Ext.util.Format.date(me.getView().down('#WSA531_VW_yymm').getValue(), 'Y');

		Ext.Array.each(modifiedRecords, function (rec) {
			rec.set('FACTORY_CODE', gFactoryCode);
			rec.set('IYEAR', IYEAR);
			rec.set('IMONTH', '00');
			rec.set('OPMAN_CODE', gUserId);
			rec.set('IUD', 'IU');
		});

		Ext.MessageBox.show({
			title: '알림',
			msg: '저장하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.QUESTION,
			buttonText: {
				yes: '예',
				no: '아니요'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					store.sync({
						success: function () {
							Ext.Msg.alert('알림', '저장되었습니다.');
							me.onView(); // 저장 후 재조회
						},
						failure: function () {
							Ext.Msg.alert('오류', '저장 중 오류가 발생하였습니다.');
						}
					});
				}
			}
		});
	},

	onBtnClick: function (btn) {
		var me = this;
		console.log(btn.itemId);
		switch (btn.itemId) {
			case 'WSA531_VW_Previous': {
				me.onArrowLeft(btn);
				break;
			}
			case 'WSA531_VW_Next': {
				me.onArrowRight(btn);
				break;
			}

		}
	},

	onArrowLeft: function (btn) {
		var me = this;

		me.onSet_WorkDT_DATE(btn, 'l');
	},

	onArrowRight: function (btn) {
		var me = this;

		me.onSet_WorkDT_DATE(btn, 'r');
	},

	onSet_WorkDT_DATE: function (btn, inr) {
		var me = this;

		switch (btn.itemId) {
			case 'WSA531_VW_Previous':
			case 'WSA531_VW_Next': {
				var WORKDT_DATE = Number(me.getView().down('#WSA531_VW_yymm').getValue());

				if (inr == 'l') {
					WORKDT_DATE = WORKDT_DATE - 1;
				} else if (inr == 'r') {
					WORKDT_DATE = WORKDT_DATE + 1;
				}
				me.getView().down('#WSA531_VW_yymm').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},

	onDelete: function (btn) { //삭제버튼 
		var me = this;

		var grid = me.getView().down('#WSA531_VW_grid_01');
		var store = grid.getStore();
		var isThere = false; //이즈대얼이 펄스일때 

		for (var i = 0; i < store.getCount(); i++) { //하나씩 검사 
			var record = store.getAt(i);

			if (record.get('DELETE_FLAG')) { //딜리트가 트루면 
				isThere = true; //이즈대얼이 트루면 
				record.set('FACTORY_CODE', gFactoryCode); //셋팅해준다 
				record.set('IYEAR', record.get('IYEAR'));
				record.set('IMONTH', '00');
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'D');
			}
		}

		if (!isThere) { //이즈대얼이없으면 삭제할대상을 선택해줘야한다 
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택한 대상을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText: {
				yes: '예',
				no: '아니요'
			},

			fn: function (btn) {
				if (btn == 'yes') {
					store.sync({
						success: function () {
							Ext.Msg.alert('알림', '삭제하였습니다.');
							me.onView();
						}
					});
				}
			}
		});


	},

	onOpenWindow_Grid: function (field) {
		var me = this;

		switch (field.dataIndex) {
			case 'CUSTOMER_NAME': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},

	onOpenWindow: function (field) { //프로젝트명에있는 창을 실행하는 함수 
		var me = this;

		switch (field.dataIndex) {//변수
			case 'PROJECT_NAME': //값
				var win; //실행문 
				if (!win) {
					win = Ext.create('iPlusERP.view.SA.WSA300.WSA309_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field.up('grid');
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
		}
	},

	onSet_CUSTOMER: function (location, record) {
		var me = this;

		var grid = location.up('grid');

		var sm = grid.getSelectionModel().getSelection()[0];

		if (sm) {
			sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE').trim());
			sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME').trim());
		}

	},

	onSet_Project: function (record) {
		var me = this;

		me.rRecord.set('PROJECT_NO', record.get('PROJECT_NO')); //더블클릭했을때 이쪽 함수를타서 이렇게 셋팅된다 
		me.rRecord.set('PROJECT_NAME', record.get('PROJECT_NAME'));
		me.rRecord.set('ORDER_CUSTOMER_NAME', record.get('ORDER_CUSTOMER'));
	},

	onSelect: function (rowModel, record, index) {
		var me = this;

		me.rRecord = record; //레코드를 선택한다 
	},

	onExcel: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_Collect');
		var store = grid.getStore();

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '수금기초등록 리스트',
				fileName: '수금기초등록 리스트.xlsx',
				includeSummary: true
			});
		}
	}


});