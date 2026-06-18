Ext.define('iPlusERP.controller.HR.WHR300.WHR311_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR311_CT',

	vSelect: null,

	init: function () {
		this.control(
			{
				'WHR311_VW': {
					resize: this.onResize,
					afterrender: this.onAfterrender,
					boxready: 'onBoxReady',
				},
				'WHR311_VW combobox': {
					change: 'onComboChange'
				},
			}
		);
	},

	onBoxReady: function () {
		var me = this;
		me.getView().down('#combo').setValue(gFactoryCode);
	},

	onResize: function (panel, width, height, oldWidth, oldHeight, eOpts) {

	},

	onAfterrender: function () {
		var me = this;

		me.onView();
	},

	//신규
	onNew: function () {
		var me = this;

		var grid = me.getView().down('#grid');

		var store = grid.getStore();

		var rec = {
			FACTORY_CODE: '',
			WG_CODE: '',
			WG_NAME: '',
			DEF_FROM_TIME: '',
			DEF_TO_TIME: '',
			WG_PROPERTY: '',
			WG_BIGO: '',
			OPMAN_CODE: '',
			OPTIME: '',
			IUD: 'IU'

		};

		store.add(rec);

		onCellEditFocus(store.getCount() - 1, 2, grid);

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

			if (rec.get('WG_NAME').trim() == '') {
				onCellEditFocus(i, 3, grid);
				return;
			}

			//			if (!rec.get('WG_BIGO')) {
			//				onCellEditFocus(i, 4, grid);
			//				return;
			//			}

			if (rec.dirty) {
				rec.set('FACTORY_CODE', me.getView().lookup('combo').getValue());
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

		//		store.each(function(record) {
		//			if (record.get('DELETE')) {
		//				isThare = true;
		//			}
		//		});
		//		
		//		if (!isThare) {
		//			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
		//			return;
		//		}

		//근무조별 시간설정 확인
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_WIN01_LIST',
			params: {
				FACTORY_CODE: me.getView().lookup('combo').getValue(),
				WG_CODE: sm.get('WG_CODE')
			},
			async: false,
			success: function (response) {
				var obj = JSON.parse(response.responseText);

				if (Number(obj[0].CNT) > 0) {
					Ext.Msg.alert('알림', '근무조별 근태설정이 존재하여 삭제하실 수 없습니다.');
					return;
				}

				//근무조별 시간설정 확인
				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_WIN02_LIST',
					params: {
						FACTORY_CODE: me.getView().lookup('combo').getValue(),
						WG_CODE: sm.get('WG_CODE')
					},
					async: false,
					success: function (response) {
						var obj = JSON.parse(response.responseText);

						if (Number(obj[0].CNT) > 0) {
							Ext.Msg.alert('알림', '근무조별 일근태가 존재하여 삭제하실 수 없습니다.');
							return;
						}

						Ext.MessageBox.show({
							title: '알림',
							msg: '선택하신 근무조를 삭제하시겠습니까?',
							buttons: Ext.Msg.YESNO,
							icon: Ext.MessageBox.WARNING,
							buttonText: {
								yes: '예(Y)',
								no: '아니요(N)'
							},
							fn: function (btn) {
								if (btn == 'yes') {

									if (sm) {
										sm.set('FACTORY_CODE', me.getView().lookup('combo').getValue());
										sm.set('OPMAN_CODE', gUserId);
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
					failure: function () {
						Ext.Msg.alert('알림', '근무조별 일근태가 존재하여 삭제하실 수 없습니다.');
					}
				});
			},
			failure: function () {
				Ext.Msg.alert('알림', '근무조별 근태설정이 존재하여 삭제하실 수 없습니다.');
			}
		});


	},

	//조회
	onView: function () {
		var me = this;

		var combo = me.getView().lookup('combo');

		var store = this.getViewModel().getStore('store_01');

		store.load({
			params: {
				CODE_ID1: (me.getView().lookup('combo').getValue()) ? me.getView().lookup('combo').getValue() : ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	//조회조건 회사명 변경
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'combo':
				me.onView();
				break;
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onrenderer_HHMM(obj)
	 * 내용설명 : 시간표시 랜더러
	 *-------------------------------------------------------------------------*/
	onrenderer_HHMM: function (value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_HHMM');

		var record = store.findRecord('CODE_SEQ', value);

		if (record) {
			value = record.get('CODE_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},

	onrenderer_GIJUN: function (value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_GIJUN');

		var record = store.findRecord('CODE', value);

		if (record) {
			value = record.get('CODE_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	}

});