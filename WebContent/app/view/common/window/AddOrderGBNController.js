Ext.define('iPlusERP.view.common.window.AddOrderGBNController', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.AddOrderGBN',

	rTreeRecord: false,
	rGridRecord: false,

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: true, // 호출한 부모에서 세틸할곳 메인
	pLocationSub: false, 	// 호출한 부모에서 세팅할곳 서브
	pSingleFlag: true, 	// 싱글선택유무

	init: function () {
		this.control(
			{
				'AddOrderGBN': {
					boxready: 'onBoxReady'
				},
				'AddOrderGBN button': {
					click: 'onBtnClick'
				},
				'AddOrderGBN #grid_01': {
					cellclick: 'onCellClick'
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_Apply': {
				me.onBtn_Apply(btn);
				break;
			}
		}
	},

	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onViewUserSearch();
		}
	},

	onView: function () {
		var me = this,
        grid = me.getView().down('#grid_01'),
        store = me.getViewModel().getStore('gridStore_01');
    
	    store.load({
	        params: {
	        },
	        callback: function (records, op, success) {
	            if (success) {
	            }
	        }
	    });
	},

	onViewUser: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStoreMain');
		store.load({
			params: {
				DEPARTMENT_CODE: me.rTreeRecord.get('id'),
				SEARCH_NAME: ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		})
	},

	onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'GBN_NAME') {
			if (me.pSingleFlag == '1' || me.pSingleFlag) {
				me.pCtrl.onSetSingleOrderGBN(me.pLocation, record);
				me.getView().close();
				return;
			}
		}
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	},
});