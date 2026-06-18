Ext.define('iPlusERP.controller.HR.WHR300.WHR313_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR313_CT',

	vSelect: null,

	init: function () {
		this.control(
			{
				'WHR313_VW': {
					boxready: 'onBoxReady'
				},
				'WHR313_VW combobox': {
					change: 'onComboChange',
				},
				'WHR313_VW textfield': {
					specialkey: 'onKeyPress',
				},
			}
		);

	},

	onBoxReady: function () {
		var me = this;

		//회사명
		me.getView().down('#cbo_Factory').setValue(gFactoryCode);
	},

	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;
		var clearTrigger = dv.getTrigger && dv.getTrigger('clear');

		switch (dv.itemId) {
			case 'cbo_Factory': {
				me.onView();
				break;
			}
			case 'combo_02':
			case 'combo_03':
			case 'combo_04': {
				if (clearTrigger) {
					clearTrigger[(dv.getValue()) ? 'show' : 'hide']();
				}
				break;
			}
		}
	},

	onClearTrigger: function (dv) {
		var me = this;
		var grid = dv.up('grid');

		switch (dv.itemId) {
			case 'combo_02': {
				dv.setValue('');
				break;
			}
			case 'combo_03': {
				dv.setValue('');
				break;
			}
			case 'combo_04': {
				dv.setValue('');
				break;
			}
		}
	},

	//enter
	onKeyPress: function (textfield, event, options) {
		if (
			event.getKey() == event.ENTER &&
			textfield.config.xtype == 'textfield' && (textfield.itemId == 'columns_tf01' || textfield.itemId == 'columns_tf02')
		) {
			this.onView();
		}
	},

	//저장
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

			if (rec.dirty) {
				rec.set('FACTORY_CODE', me.getView().lookup('combo_01').getValue());

				rec.set('OPMAN_CODE', gUserId);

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

	//조회
	onView: function () {
		var me = this;

		var grid = me.getView().lookup('grid');
		var store = this.getViewModel().getStore('store_01');

		store.load({
			params: {

				FACTORY_CODE: (me.getView().lookup('combo_01').getValue()) ? me.getView().lookup('combo_01').getValue() : '',
				WG_CODE: (me.getView().lookup('combo_04').getValue()) ? me.getView().lookup('combo_04').getValue() : '',
				JI_GROUP_CODE: (me.getView().lookup('combo_02').getValue()) ? me.getView().lookup('combo_02').getValue() : '',
				PAY_TYPE_CODE: (me.getView().lookup('combo_03').getValue()) ? me.getView().lookup('combo_03').getValue() : '',
				DEPT_NAME: (me.getView().lookup('columns_tf01').getValue()) ? me.getView().lookup('columns_tf01').getValue() : '',
				//DEPT_CODE: (me.getView().lookup('columns_tf01').getValue()) ? me.getView().lookup('columns_tf01').getValue() : '',
				BASE_NAME: (me.getView().lookup('columns_tf02').getValue()) ? me.getView().lookup('columns_tf02').getValue() : ''

			},
			callback: function (records, op, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
		});
	},

	onOpenWindow: function (c) {
		var me = this;

		if (c.itemId == 'columns_tf01') {
			var win;

			if (!win) {
				win = Ext.create({ xtype: 'FrmHR108_Window' });
				win.getController().onSetView(me, c.up('grid'), '');

			}
			win.show();
		}
	},

	onSetAddrDept: function (cGrid, cName, deptCode, deptName) {
		var me = this;

		me.getView().lookup('columns_tf01').setValue(deptName);

	},

	onRenderer_storeCombo_04: function (value, meta, rec) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_04');
		var record = store.findRecord('WG_CODE', value);
		if (record) {
			value = record.get('WG_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},

	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'columns_tf01': {
				var grid = me.getView().down('#grid');
				var store = grid.getStore();
				var fValue = field.getValue();

				if (fValue == '') {
					field.getTrigger('clear').hide();
					me.filterStore(field, fValue, store);
					lastFilterValue = fValue;
				} else if (fValue && fValue !== lastFilterValue) {
					field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
					me.filterStore(field, fValue, store);
					lastFilterValue = fValue;
				}
				break;
			}
			case 'columns_tf02': {
				var grid = me.getView().down('#grid');
				var store = grid.getStore();
				var fValue = field.getValue();

				if (fValue == '') {
					field.getTrigger('clear').hide();
					me.filterStore(field, fValue, store);
					lastFilterValue = fValue;
				} else if (fValue && fValue !== lastFilterValue) {
					field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
					me.filterStore(field, fValue, store);
					lastFilter
					Value = fValue;
				}
				break;
			}
		}
	},

	onOpenWindow: function (field) {
		var me = this;

		if (field.itemId == 'columns_tf01') {
			var win;

			if (!win) {
				win = Ext.create('iPlusERP.view.common.window.AddDept');
				win.getController().pCtrl = me;
				win.getController().pLocation = field;
				win.getController().pSingleFlag = true;
				// win.getController().onSetView(me, field, '');
				win.getController().onView();
			}
			win.show();
		}
	},

	onSetSingleDept: function (field, record) {
		var me = this;

		me.getView().down('#columns_tf01').setValue(record.get('DEPARTMENT_NAME'));
		me.getView().down('#WHR313_VW_Dept_Code').setValue(record.get('DEPT_CD'));

	},

});