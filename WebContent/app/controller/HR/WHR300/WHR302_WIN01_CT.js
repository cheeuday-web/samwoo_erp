Ext.define('iPlusERP.controller.HR.WHR300.WHR302_WIN01_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR302_WIN01_CT',

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 뿌려줄 곳
	pParam1: false, // 파라미터1
	pParam2: false, // 파라미터2

	init: function () {
		this.control(
			{
				'WHR302_WIN01': {
					//					afterrender: this.onAfterrender

				},
				'WHR302_WIN01 grid': {
					//					drop: this.onDrop
					itemdblclick: this.onitemdblclick
				},
				'WHR302_WIN01 textfield': {
					specialkey: this.onKeyPress
				}
			}
		);
	},

	onKeyPress: function (textfield, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView(me.pCode);
		}
	},

	onView: function () {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				FACTORY_CODE: me.pParam1
			},
			callback: function (records, op, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);

					me.filterStore('');
				}
			}
		});
	},

	onitemdblclick: function (grid, record, item, index, e, eOpts) {

		var me = this;

		if (me.pCtrl && me.pLocation && me.pCtrl.onSetValue) {
			me.pCtrl.onSetValue(me, record, me.pLocation);
		}

		//현재 그리드가 들어있는 window 찾아서 닫기
		var win = grid.up('window');
		if (win) {
			win.close();
		}

	}
	,

	onKeyup_01: function (field, event, eOpts) {
		var me = this;

		var value = field.getValue();

		if (value == '') {
			field.getTrigger('clear').hide();
			me.filterStore(value);
			lastFilterValue = value;
		} else if (value && value !== lastFilterValue) {
			field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
			me.filterStore(value);
			lastFilterValue = value;
		}
		buffer: 300
	},

	filterStore: function () {
		var me = this;

		var store = this.getView().lookup('grid').getStore();

		store.clearFilter();
		var searchValue = me.getView().down('#WHR302_WIN01_Window_01').getValue();
		if (!!searchValue) {
			var filters = [
				new Ext.util.Filter({
					filterFn: function (item) {
						return item.get('DS_NAME').toLowerCase().indexOf(searchValue.toLowerCase()) > -1;
					}
				})
			];
			store.filter(filters);
		}
	},

	onRednerer_01: function (value) {
		var me = this;

		var searchString = me.getView().down('#WHR302_WIN01_Window_01').getValue();

		if (searchString.length > 0) {
			return me.strMarkRedPlus(searchString, value);
		}
		return value;
	},

	strMarkRedPlus: function (search, subject) {
		return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
	},

	onClearTriggerClick: function () {
		var me = this;

		var textfield = me.getView().down('#WHR302_WIN01_Window_01');
		var store = this.getView().lookup('grid').getStore();
		textfield.setValue();
		store.clearFilter();
		textfield.getTrigger('clear').hide();
	}
});