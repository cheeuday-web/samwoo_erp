/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리
 * 파  일  명 : WHR902_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.07.04
 * 수정이력 
 *    1. 2019.07.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 	  2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.HR.WHR900.WHR902Controller', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR902',

	rSelect: 0,
	rSelectRecord: false,

	init: function () {
		this.control(
			{
				'WHR902_VW': {
					boxready: 'onBoxReady',
					beforeclose: this.onBeforeClose
				},
				'WHR902_VW #treepanel': { // treepanel
					cellclick: 'onCellClickID'
				},
				'WHR902_VW #grid_01': { // treepanel
					cellclick: 'onCellClickEM_NO'
				},
				'WHR902_VW textfield': {
					keypress: this.onKeyPress,
					change: this.onChange
				},
				'WHR902_VW button': {
					click: this.onBtnClick
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;
		me.getView().down('#cboPlant').setValue(gFactoryCode);

		me.onView();
	},

	// 조회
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

		me.onView_grid03(); //하단 그리드 조회

	},

	// treepanel 클릭시 
	onCellClickID: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		// 삼우전자정밀(주) 코드값도 셋팅하기 위해 주석처리함 
		// if (record.get('depth') == 0) {
		// 	return;
		// }

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

		if (dataIndex == 'id') {
			me.rSelectRecord = record;
			me.onViewDetail('tree'); //디테일 조회
		}
	},

	onViewDetail: function (type) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();


		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboPlant').getValue(),
				DEPARTMENT_CODE: type == 'tree' ? me.rSelectRecord.get('id') : '',
				EMP_NAME: type == 'tree' ? '' : me.getView().down('#tf_EmpSearch01').getValue() ? me.getView().down('#tf_EmpSearch01').getValue() : '',
				OPTION: type == 'tree' ? 'tree' : 'search',
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		})
	},

	onView_grid01: function (cboPlant, dept, name, opt) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			cbo_plant = (opt == 'search') ? me.getView().down('#cboPlant').getValue() : cboPlant,
			name = (opt == 'search') ? me.getView().down('#tf_EmpSearch01').getValue() : '';

		if (opt == 'search') {
			me.getView().down('#treepanel').getSelectionModel().deselectAll();
		}

		me.getView().down('#grid_02').getStore().removeAll();
		store.load({
			params: {
				FACTORY_CODE: cbo_plant,
				DEPARTMENT: dept,
				EMP_NAME: name,
				OPTION: opt,
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_Tree: function () {
		var me = this;

		var cboPlant = me.getView().down('#cboPlant').getValue();

		if (!cboPlant || cboPlant == '') {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;
		}

		var treepanel = me.getView().lookup('treepanel');
		var store = Ext.getStore('common.store_GetCommonItem2');

		store.load({
			params: {
				CODE_ID1: '131'
			},
			callback: function (records, op, success) {
				if (success) {
					var store_Dept = Ext.getStore('common.store_GetDepartment');

					if (store_Dept.getCount() == 0) {
						store_Dept.load({
							params: {
								FACTORY_CODE: store.getAt(0).get('CODE_ID2'),
								node: 'root'
							},
							callback: function () {
								treepanel.setStore(store_Dept);
								treepanel.setRootNode(store_Dept.getAt(0));
								treepanel.getRootNode().expand(true);
								treepanel.el.unmask();
							}
						});
					} else {
						treepanel.setStore(store_Dept);
					}

					me.getView().down('#grid_02').getStore().removeAll();

					me.getView().down('#treepanel').getSelectionModel().deselect(me.rSelect);
					me.getView().down('#treepanel').getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onView_grid01: function (cboPlant, dept, name, opt) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			cbo_plant = (opt == 'search') ? me.getView().down('#cboPlant').getValue() : cboPlant,
			name = (opt == 'search') ? me.getView().down('#tf_EmpSearch01').getValue() : '';

		if (opt == 'search') {
			me.getView().down('#treepanel').getSelectionModel().deselectAll();
		}

		me.getView().down('#grid_02').getStore().removeAll();
		store.load({
			params: {
				FACTORY_CODE: cbo_plant,
				DEPARTMENT: dept,
				EMP_NAME: name,
				OPTION: opt,
				OPMAN_CODE: gUserId
			}
		});
	},

	// 하단 그리드 조회
	onView_grid03: function () {
		var me = this;
		var store = me.getViewModel().getStore('gridStore_03');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboPlant').getValue(),
				FROM_DATE: Ext.util.Format.date(me.getView().down('#df_FROM').getValue(), 'Ymd'),
				TO_DATE: Ext.util.Format.date(me.getView().down('#df_TO').getValue(), 'Ymd'),
				EMPLOYEE_NAME: me.getView().down('#tf_EmpSearch02').getValue(),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	// 저장
	onReg: function () {
		var me = this;

		//그리드 유효성 체크! 
		if (!me.onCheckTIN535()) {
			return;
		}

		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_02_IUD',
			params: {
				data: Ext.encode(me.onItemsTIN535()),
			},
			success: function (response) {
				me.getView().getEl().unmask();
				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK,
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_REG);
				me.getView().down('#tf_EmpSearch01').setValue(''); // 사원명 
				me.onViewDetail('tree');
				me.onView_grid03();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});

		// store.sync({
		// 	success: function () {
		// 		showToast('알림', '저장 하였습니다.');

		// 		grid.getStore().removeAll();
		// 		grid.getStore().clearData();
		// 		//				var dept = me.getView().down('#treepanel').getSelectionModel().getSelection()[0].get('id');

		// 		me.getView().down('#tf_EmpSearch01').setValue(''); // 사원명 

		// 		//				me.onView();
		// 		me.onView_grid01(cboPlant, '', '', 'tree');
		// 		me.onView_grid03();
		// 	}
		// });
	},

	// 그리드 유효성 검사
	onCheckTIN535: function () {
		var me = this;
		var isThere = true;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		if (modifiedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.get('OLD_DONT_DELETE_FLAG') == null || rec.get('OLD_DONT_DELETE_FLAG') != true) {
				if (rec.get('RCD_NAME') == '') {
					onCellEditFocusAlert(i, 'RCD_NAME', grid);
					return;
				}

				if (rec.get('POS_ITEM_NAME') == '') {
					onCellEditFocusAlert(i, 'POS_ITEM_NAME', grid);
					return;
				}
			}
		}

		return isThere;
	},

	onItemsTIN535: function () {
		var me = this;

		let items = [];

		const store = me.getViewModel().getStore('gridStore_02');

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);

			if (record.dirty) {
				record.set('FACTORY_CODE', gFactoryCode);
				record.set('OPMAN_CODE', gUserId);
				record.set('RCD_DATE2', Ext.util.Format.date(record.get('RCD_DATE'), 'Ymd'))
				record.set('IUD', 'IU');

				items.push(record.data);
			}
		}
		return items;
	},

	//	onDelete_grid03: function() {
	//		var me = this;
	//		
	//		var grid = me.getView().down('#grid_03');
	//		var store = grid.getStore();
	//		
	//		if (store.getCount() < 1) {
	//			Ext.Msg.alert('알림', '삭제할 데이터가 없습니다.');
	//			return;
	//		}
	//		
	//		var deleteFlag = 0;
	//		for (var i=0; i<store.getCount(); i++) {
	//			var rec = store.getAt(i);
	//			
	//			if (rec.get('DELETE_FLAG')) {
	//				deleteFlag += 1;
	//				
	//				rec.set('IUD', 'D');
	//				rec.set('OPMAN_CODE', gUserId);
	//				store.remove(rec);
	//			}
	//		}
	//		
	//		if (deleteFlag < 1) {
	//			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
	//			return;
	//		}
	//		
	//		Ext.MessageBox.show({
	//			title: '알림',
	//			msg: '선택하신 정보를 삭제하시겠습니까?',
	//			butons: Ext.Msg.YESNO,
	//			icon: Ext.MessageBox.INFO,
	//			buttonText: {
	//				yes: '예(Y)',
	//				no: '아니요(N)'
	//			},
	//			fn: function(btn) {
	//				if (btn == 'yes') {
	//					store.sync({
	//						success: function() {
	//							showToast('알림', '삭제 하였습니다.');
	//							me.onView_grid03();
	//						}
	//					});
	//				} else {
	//					store.commitChanges();
	//				}
	//			}
	//		});
	//	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_grid02_search': { // 그리드 조회
				me.onViewDetail('search');
				break;
			}
			case 'btn_Right': {
				me.onBtn_Right(btn);
				break;
			}
			case 'btn_DoubleRight': {
				me.onBtn_DoubleRight(btn);
				break;
			}
			case 'btn_Left': {
				me.onBtn_Left(btn);
				break;
			}
			case 'btn_DoubleLeft': {
				me.onBtn_DoubleLeft(btn);
				break;
			}
			case 'btn_Search02': {
				me.onView_grid03();
				break;
			}
			//			case 'btn_Delete': {
			//				me.onDelete_grid03();
			//				break;
			//			}
		}
	},

	onKeyPress: function (field, event, options) {
		var me = this;

		switch (field.itemId) {
			case 'tf_EmpSearch01': {
				if (event.getKey() == event.ENTER) {
					me.onViewDetail('search');
				}
				break;
			}
			case 'tf_EmpSearch02': {
				if (event.getKey() == event.ENTER) {
					me.onView_grid03();
				}
				break;
			}
		}
	},

	onClearTrigger2: function (field) {
		var me = this;

		me.onRemove_FieldValue(field);
	},

	onRemove_FieldValue: function (field) {
		var me = this;

		switch (field.itemId) {
			case 'tf_EmpSearch01':
			case 'tf_EmpSearch02': {
				field.setValue('');
				break;
			}
		}
	},

	onChange: function (field, value) {
		var me = this;

		switch (field.itemId) {
			case 'tf_EmpSearch01':
			case 'tf_EmpSearch02': {
				if (value.length > 0) {
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('clear').hide();
					me.onRemove_FieldValue(field);
				}
				break;
			}
		}
	},

	onItemClick: function (grid, record, index, eOpts) {
		var me = this,
			cboPlant = me.getView().down('#cboPlant').getValue();

		me.rSelect = index;
		me.getViewModel().getStore('gridStore_02').removeAll();

		me.onView_grid01(cboPlant, record.get('id'), '', 'tree');
	},

	//사원번호 선택시
	onCellClickEM_NO: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		var send_store = me.getView().down('#grid_01').getStore();
		var receive_store = me.getView().down('#grid_02').getStore();
		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

		if (dataIndex == 'EM_NO') {
			//send_store.remove(record);
			receive_store.add(record.copy(null));
		}
	},

	//	onItemDblClick_grid02: function(view, record, item, idx, e, eOpts) {
	//		var me = this,
	//			send_store = me.getView().down('#grid_02').getStore(),
	//			receive_store = me.getView().down('#grid_01').getStore();
	//		
	//		send_store.remove(record);
	//		receive_store.add(record);
	//	},

	onBtn_Right: function (btn) {
		var me = this;

		let isThare = false;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		var records = [];
		store.each(function (record) {
			if (record.get('SELECT')) {
				record.set('SELECT', false);
				isThare = true;
				records.push(record.copy(null));
			}
		});

		if (!isThare) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
			return;
		}

		var subStore = this.getViewModel().getStore('gridStore_02');
		subStore.add(records);
	},

	onBtn_DoubleRight: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var records = store.getRange();
		var subStore = this.getViewModel().getStore('gridStore_02');

		var records = [];
		store.each(function (record) {
			records.push(record.copy(null));
		});

		subStore.add(records);
	},

	onBtn_Left: function (btn) {
		var me = this;

		let isThare = false;
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();

		var records = [];
		store.each(function (record) {
			if (record.get('DELETE')) {
				record.set('DELETE', false);
				isThare = true;
				records.push(record.copy(null));
			}
		});

		if (!isThare) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
			return;
		}
		store.remove(records);
	},

	onBtn_DoubleLeft: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		var records = store.getRange();

		var records = [];
		store.each(function (record) {
			records.push(record);
		});

		store.remove(records);
	},

	// 팝업창
	onOpenWindow: function (field) {
		var me = this;

		var sm = field.up('grid').getSelectionModel().getSelection()[0];
		var cboPlant = sm.data['FACTORY_CODE'];

		switch (field.dataIndex) {
			case 'RCD_NAME': {
				var employee = sm.data['EM_NO'];

				var win = Ext.create('iPlusERP.view.HR.WHR900.WHR902_WIN01');
				win.getController().pCtrl = me;
				win.getController().pLocation = field;
				win.getController().pType = 'A'; // 명령항목
				win.getController().pParam1 = cboPlant;
				win.getController().pParam2 = employee;
				win.getController().onView();

				win.show();
				break;
			}
			case 'POS_ITEM_NAME': {
				var relType = sm.data['REL_TYPE'];
				var relCode = sm.data['REL_CODE'];
				var preItemType = sm.data['CH_ITEM'];
				var posItem = sm.data['POS_ITEM_NAME'];

				if (!relType) {
					Ext.Msg.alert('알림', '명령항목을 선택하세요.');
					return;
				}

				if (preItemType == 'DEPARTMENT_CODE') {
					relCode = cboPlant;
				}

				if (relType == '001') { // 문자열 : 
					var win = Ext.create('iPlusERP.view.HR.WHR900.WHR902_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pType = 'B'; // 명령후
					win.getController().pParam1 = preItemType;
					win.getController().pParam2 = relCode;
					win.getController().onView();
				} else { // 숫자 또는 날짜 필드
					var win = Ext.create('iPlusERP.view.HR.WHR900.WHR902_WIN02');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = relType;
					win.getController().pParam2 = posItem;
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},

	// 명령항목
	onSet_RCD: function (location, record) {
		var me = this;

		var sm = location.up('grid').getSelectionModel().getSelection()[0];

		switch (location.dataIndex) {
			case 'RCD_NAME': {
				// 명령항목 셋팅
				sm.set('RCD_CODE', record.get('RCD_CODE'));
				sm.set('RCD_NAME', record.get('RCD_NAME'));

				// 변경항목 셋팅
				sm.set('CH_ITEM', record.get('CH_ITEM'));
				sm.set('CH_ITEM_NAME', record.get('CH_ITEM_NAME'));

				// 명령전 셋팅
				var key = (record.get('CH_ITEM')).toUpperCase();
				sm.set('PRE_ITEM_CODE', sm.get(key));
				sm.set('PRE_ITEM_NAME', sm.get(record.get('CH_ITEM')));

				// 명령후 팝업 인자값 셋팅
				sm.set('REL_TYPE', record.get('REL_TYPE'));
				sm.set('REL_CODE', record.get('REL_CODE'));

				// 명령후 셋팅 초기화
				sm.set('POS_ITEM_NAME', '');
				sm.set('POS_ITEM_CODE', '');
				break;
			}
			case 'POS_ITEM_NAME': {
				// 명령후 셋팅
				sm.set('POS_ITEM_NAME', record.get('RCD_NAME'));
				sm.set('POS_ITEM_CODE', record.get('RCD_CODE'));
				break;
			}
		}
	},

	onSet_RCD02: function (location, record) {
		var me = this;

		var sm = location.up('grid').getSelectionModel().getSelection()[0];

		switch (location.dataIndex) {
			case 'POS_ITEM_NAME': {
				sm.set('POS_ITEM_NAME', record['RCD_NAME']);
				sm.set('POS_ITEM_CODE', record['RCD_CODE']);
				break;
			}
		}
	},

	// Clear 트리거 시작
	onClearTrigger: function (field) {
		var me = this;

		var sm = field.up('grid').getSelectionModel().getSelection()[0];

		switch (field.dataIndex) {
			case 'RCD_NAME': {
				sm.set('RCD_NAME', '');
				sm.set('RCD_NAME', '');
				sm.set('CH_ITEM', '');
				sm.set('CH_ITEM_NAME', '');
				sm.set('PRE_ITEM_NAME', '');
				sm.set('PRE_ITEM_CODE', '');
				sm.set('REL_TYPE', '');
				sm.set('REL_CODE', '');
				sm.set('POS_ITEM_NAME', '');
				sm.set('POS_ITEM_CODE', '');
				break;
			}
		}
	},
	// Clear 트리거 종료

	onCommitChanges: function () {
		var me = this;

		var grid2 = me.getView().down('#grid_02');
		var store2 = grid2.getStore();

		var grid3 = me.getView().down('#grid_03');
		var store3 = grid3.getStore();

		store2.commitChanges();
		store3.commitChanges();
	},

	onBeforeClose: function () {
		var me = this;

		var isModified = true;

		var grid2 = me.getView().down('#grid_02');
		var store2 = grid2.getStore();

		var grid3 = me.getView().down('#grid_03');
		var store3 = grid3.getStore();

		var modifiedRecords2 = store2.getModifiedRecords();
		var removedRecords2 = store2.getRemovedRecords();

		var modifiedRecords3 = store3.getModifiedRecords();
		var removedRecords3 = store3.getRemovedRecords();

		if ((modifiedRecords2.length == 0 && removedRecords2.length == 0)
			&& (modifiedRecords3.length == 0 && removedRecords3.length == 0)) {
			isModified = false;
		}

		if (isModified) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '변경된 내역이 있습니다.<br/>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						if (modifiedRecords2.length > 0 || removedRecords2.length > 0) {
							me.onReg();
						}

						if (modifiedRecords3.length > 0 || removedRecords3.length > 0) {
							me.onDelete_grid03();
						}
					} else if (btn == 'no') {
						me.onCommitChanges();
						me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);	// 상위 탭패널을 찾아서 닫아줌
					}
				}
			});
			return false;
		}
	}
});