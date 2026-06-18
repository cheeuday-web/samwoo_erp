Ext.define('iPlusERP.view.CO.WCO100.WCO102Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO102',

	rSelect: 0,
	rRecord: false,

	init: function () {
		this.control(
			{
				'WCO102 #grid_Main': {
					select: 'onSelect',
					beforeedit: function (editor, context, eOpts) {
						if (context.field == 'ORG_CD') {
							const record = context.record;
							if (record.data.REG_FLAG == '1') {
								return false;
							}
						}
					}
				}
			}
		);
	},


	onBoxReady_ToolBar: function (toolbar) {
		var me = this;

		var store = Ext.create('Ext.data.Store', {
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});

		store.load({
			params: {
				USERID: gUserId,
				MODULE_ID: (me.getViewModel().get('MODULE_ID')) ? me.getViewModel().get('MODULE_ID') : '',
				FORM_ID: (me.getViewModel().get('FORM_ID')) ? me.getViewModel().get('FORM_ID') : ''
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {
						me.getView().down('#onNew').setHidden(false);
					}

					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); // 조회
						me.onView();
					}

					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false); // 저장
					}

					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
					}

					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {
					}

					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {
					}
				}
			}
		});
	},

	onKeyUp: function (field, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onNew: function (btn) {
		var me = this;

		const grid = me.getView().down('#grid_Main');
		var store = me.getViewModel().getStore('store_Grid_Main');

		grid.getSelectionModel().select(store.getCount());

		var record = {
			DELETE: false,
			ORG_CD: '',
			ORG_SEQ: '0',
			COMPANY: '',
			PLANT: '',
			MES_YN: false,
			IMPORT_YN: false,
			REM: '',
			USE_YN: true,
			REG_ID: '',
			REG_DT: '',
			MOD_ID: '',
			MOD_DT: ''

		}
		store.add(record);
		grid.getView().focusRow(store.getCount() - 1);
		grid.getSelectionModel().select(store.getCount() - 1);
	},

	onSelect: function(rowModel, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
		me.rRecord = record;

		me.onViewDetail();
	},

	onView: function () {
		var me = this;

		const grid = this.getView().down('#grid_Main');
		const store = this.getViewModel().getStore('store_Grid_Main');
		store.load({
			params: {
				SYS_ID: gSysId
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					var findRecord = store.findRecord('ROW_KEY', me.rRecord ? me.rRecord.get('ROW_KEY') : '');
					me.rSelect = findRecord ? store.indexOf(findRecord) : 0;
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onViewDetail: function() {
		var me = this;

		const store = this.getViewModel().getStore('store_Grid_Detail');
		store.load({
			params: {
				SYS_ID: gSysId,
				ORG_CD: me.rRecord ? me.rRecord.get('ORG_CD') : '',
				ORG_SEQ: 1,
				PLANT: me.rRecord ? me.rRecord.get('PLANT') : '',
				USR_ID: gUserId
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onReg: function () {
		var me = this;

		me.onRegMain();
	},

	onRegMain: function() {
		var me = this;

		var grid = this.getView().down('#grid_Main');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			me.onRegDetail();
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('ORG_CD')) { //구메 운영조직 필수
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('구매운영 조직 선택은 필수입니다.'));
				return;
			}
			
			if (record.dirty) {
				record.set('SYS_ID', gSysId);
				record.set('OPMAN_CODE', gUserId)
				record.set('IUD', record.data.DELETE ? 'D' : 'IU');
			}
		}

		store.sync({
			success: function () {
			},
			callback: function() {
				me.onRegDetail();
			}
		});
	},

	onRegDetail: function() {
		var me = this;

		var grid = this.getView().down('#grid_Detail');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('DELY_LOCATION_NM')) { //납품장소
				onCellEditFocus2(i, 'DELY_LOCATION_NM', grid); 
			    return;
			}

			if (record.dirty) {
				record.set('SYS_ID', gSysId);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', record.data.DELETE ? 'D' : 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
			},
			callback: function() {
				me.onView();
			}
		});
	},

	onAddItem: function() {
		var me = this;

		var grid = this.getView().down('#grid_Detail');
		var store = grid.getStore();

		store.add(
			{
				ORG_CD: me.rRecord.get('ORG_CD'),
				ORG_SEQ: 1,
				PLANT: me.rRecord.get('PLANT'),
				DELY_LOCATION_CD: '',
				DELY_LOCATION_NM: '',
				NAME: '',
				BUS_NO: '',
				REP_NM: '',
				ADDRESS: '',
				BOS: '',
				TOB: '',
				TEL: '',
				FAX: '',
				REM: ''
			}
		)
	},

	onRender_ORG_CD: function (value, meta, record) {  //콤보박스 이름으로 보이게하기
		var me = this;
		var store = me.getViewModel().getStore('cboStore_P114');
		var record = store.findRecord('CODE_ID', value);

		if (record) {
			return record.get('CODE_NAME')
		}
		return value;
	}
});
