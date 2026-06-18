Ext.define('iPlusERP.view.common.window.AddDeptController', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.AddDept',

	rTreeRecord: false,
	rGridRecord: false,

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 세틸할곳 메인
	pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

	init: function () {
		this.control(
			{
				'AddDept': {
					boxready: 'onBoxReady'
				},
				'AddDept #treePanelDept': {
					cellclick: 'onCellClickDept'
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	onView: function () {
		var me = this;

		var store = Ext.create('Ext.data.TreeStore', {
			type: 'tree',
			rootVisible: true,
			root: {
				expanded: true,
				glyph: 'f0e8',
				text: gCompanyName,
				id: '150008' // 삼우전자정밀 code 값 보여주기 위해 추가 
			},
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDepartment',
				reader: {
					type: 'json',
					rootProperty: 'children'
				}
			},
			listeners: {
				load: function (dataStore, rows, bool) {
					me.getView().down('treepanel').setStore(store);
				},
				scope: this
			}
		});
	},

	onCellClickDept: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		// 삼우전자정밀(주) 코드값도 셋팅하기 위해 주석처리함 
		// if (record.get('depth') == 0) {
		// 	return;
		// }

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'id') {
			me.pCtrl.onSetSingleDept(me.pLocation, record);
			me.getView().close();
		}
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	},
});