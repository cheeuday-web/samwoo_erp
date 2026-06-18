/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업
 * 파  일  명 : WHR902_WIN01Contoller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.19
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업 contoller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR900.WHR902_WIN01Contoller', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR902_WIN01',

	pCtrl: false, 		// 호출한 부모 컨트롤
	pLocation: false, 	// 호출한 부모에서 뿌려줄 곳
	pType: false, 		// 호출타입
	pParam1: false, 	// 파라미터1 : 호출타입이 A면 - 사업장 | 호출타입이 B면 - 변경전타입
	pParam2: false, 	// 파라미터2 : 호출타입이 A면 - 사원    | 호출타입이 B면 - CODE_ID1

	init: function () {
		this.control(
			{
				'WHR902_WIN01': {
					boxready: this.onboxReady
				},
				'WHR902_WIN01 grid': {
					cellclick: 'oncellClickRCD_CODE',
					cellkeydown: 'oncellkeydown'
				},
				'#onNew': {
					render: function (btn) {
						btn.setDisabled(true);
					}
				},
				'#onView': {
					render: function (btn) {
						btn.setDisabled(false);
					}
				},
				'#onReg': {
					render: function (btn) {
						btn.setDisabled(true);
					}
				},
				'#onDelete': {
					render: function (btn) {
						btn.setDisabled(true);
					}
				},
				'#onPrint': {
					render: function (btn) {
						btn.setDisabled(true);
					}
				},
				'#onManual': {
					render: function (btn) {
						btn.setDisabled(false);
						btn.setHidden(true);
					}
				}
			}
		);
	},

	onboxReady: function () {
		var me = this;

		me.getView().down('#field_01').focus();
	},

	onKeyPress: function (field, event, options) {
		var me = this;

		var grid = field.up('grid');

		if (event.getKey() == event.ENTER) {
			me.pParam1 = '';
			me.onView();
		} else if (event.getKey() == 40) {
			grid.focus();
			grid.getSelectionModel().select(0);
		}
	},

	onView: function () {
		var me = this;

		if (me.pType == 'A') {
			me.onView_TypeA();

		} else if (me.pType == 'B') {
			me.onView_TypeB();
		}
	},

	onView_TypeA: function () {
		var me = this;

		var grid = this.getView().lookup('grid');
		var store = this.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.pParam1,
				EMPLOYEE_NO: me.pParam2,
				OPMAN_CODE: gUserId
			},
			callback: function (records, operation, success) {
				if (success) {

				}
			}
		});
	},

	// 명령후?
	onView_TypeB: function () {
		var me = this;

		var grid = me.getView().down('#grid');
		var store = me.getViewModel().getStore('store_02');

		store.load({
			params: {
				ITEM_TYPE: me.pParam1,
				CODE_ID1: me.pParam2,
				OPMAN_CODE: gUserId
			},
			callback: function (records, operation, success) {
				if (success) {
					grid.setStore(store);
				}
			}
		});
	},

	oncellClickRCD_CODE: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

		if (dataIndex == 'RCD_CODE') {
			me.pCtrl.onSet_RCD(me.pLocation, record);
			me.getView().close();
		}
	},

	oncellkeydown: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		if (e.getKey() == e.ENTER) {
			me.pCtrl.onSet_PJT(me.pLocation, record);

			me.getView().close();
		}
	},

	onChange: function (field, value) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();

		if (value == '') {
			field.getTrigger('clear').hide();
			me.filterStore(field, value, store);
			lastFilterValue = value;
		} else if (value && value !== lastFilterValue) {
			field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
			me.filterStore(field, value, store);
			lastFilterValue = value;
		}
		buffer: 300
	},

	filterStore: function (field, value, store) {
		var me = this;

		store.clearFilter();
		if (!!value) {
			var filters = [
				new Ext.util.Filter({
					filterFn: function (item) {
						return item.get('RCD_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
					}
				})
			];
			store.filter(filters);
		}
	},

	onRednerer_01: function (value) {
		var me = this;

		var searchString = me.getView().lookup('field_01').getValue();

		if (searchString.length > 0) {
			return me.strMarkRedPlus(searchString, value);
		}
		return value;
	},

	strMarkRedPlus: function (search, subject) {
		return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
	},

	onClearTriggerClick: function (field) {
		var me = this;

		var store = field.up('grid').getStore();
		field.setValue();
		store.clearFilter();
		field.getTrigger('clear').hide();
	}
});