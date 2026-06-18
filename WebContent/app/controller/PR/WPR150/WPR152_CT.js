/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록
 * 파  일  명 : WPR152_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.24
 * 수정이력 
 *    1. 2020.02.24
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WPR152_CT',

	// 메인 관련
	pNewCode: false,
	pRecord: false,

	// 첨부파일 관련
	pFileName: false,
	pFileSize: false,
	pFileType: false,
	pFileDocuCode: false,

	searchIndex: 0,
	searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
	searchStr: '',		//검색한 문자열

	rSelect: 0,

	init: function () {
		this.control(
			{
				'WPR152_VW': {
					//					show: this.onShow
				},
				'WPR152_VW tabpanel': {
					tabchange: this.onTabChange
				},
				'WPR152_VW #grid_04': {
					select: this.onSelect_grid04
				},
				'WPR152_VW #grid_06 textfield': {
					change: this.onChange_grid06
				},
				'WPR152_VW textfield': {
					change: this.onChange
				},
				'WPR152_VW combo': {
					change: this.onChange
				},
				'WPR152_VW #filefield_WPR152': {
					afterrender: this.uploadAfterrender,
					change: this.uploadChange
				},
				'WPR152_VW button': {
					click: this.onBtnClick
				},
				'WPR152_VW #grid_10': {
					select: 'onSelect_grid10'
				},

			}
		);
		//		onSetCommonCombo(this, 'storeCombo_Plant', '301');
		//		onSetCommonCombo(this, 'storeCombo_Company', '132');
		//		onSetCommonCombo(this, 'storeCombo_ProdDept', '134');
		//		onSetCommonCombo(this, 'storeCombo_Status', '919');

		this.onInit();
	},


	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onInit: function () {
		var me = this;
		var form = me.getView().down('#form_01').getForm();
		//		me.getView().down('#cboPlant').setValue(store.getAt(0));

		me.getView().down('#cboPlant').setValue(gFactoryCode);
		form.findField('FACTORY_CODE').setValue(gFactoryCode);

		me.onView_Tree();
		me.onSetCombo_TPR101();

	},
	// 공정 & 외주공정 Store Combo
	onSetCombo_TPR101: function () {
		const me = this,
			store = this.getViewModel().getStore('cboStore_Work');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			}
		});
	},
	onView_Tree: function () {

		var me = this;

		var store = Ext.create('Ext.data.TreeStore', {
			type: 'tree',
			rootVisible: false,

			root: {
				expanded: true,
				text: '전체'
			},
			autoLoad: false,
			fields: [
				//				{name: 'USE_YN', type: 'bool'},
				//				{name: 'DELETE', type: 'bool'},
				//				{name: 'SORT_ORD', type: 'number'}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_12_LIST'
				},
				extraParams: {
					//					SYS_ID: gSysId,
					//					LANG_CD: window.localStorage.getItem('lang')
				},
				reader: {
					type: 'json',
					rootProperty: 'children'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		});

		me.getView().down('treepanel').setStore(store);
	},



	onRenderer_Search: function (value) {
		var me = this;

		var searchString = me.getView().down('#searchField').getValue();

		if (searchString.length > 0) {
			return me.strMarkRedPlus(searchString, value);
		}
		return value;
	},

	strMarkRedPlus: function (search, subject) {
		return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
	},

	onKeyUp_Search: function (field, event, options) {
		var me = this;

		const treepanel = field.up('treepanel');
		const store = treepanel.getStore();

		if (event.getKey() != event.ENTER) { //Enter일 경우에만 동작
			return;
		}

		if (field.value.length == 0) {
			me.searchIndex = 0;
			treepanel.getView().refreshView(); //refresh 및 scroll 초기화
			return;
		}

		if (field.value != me.searchStr) {
			me.searchStr = field.value;
			me.searchIndex = 0;
			treepanel.getView().refreshView(); //refresh 및 scroll 초기화
		}

		store.getRootNode().findChildBy(function (child) {
			child.findChildBy(function (child2) {
				child2.collapse();
				child2.findChildBy(function (child3) {

					child3.collapse();
					child3.findChildBy(function (child4) {
						if (new RegExp(field.value, 'gi').test(child4.data.text)) {
							child4.parentNode.expand();
						}
					});
				});

				//				child2.collapse();
				//				child2.findChildBy(function (child3) {
				//					if (new RegExp(field.value, 'gi').test(child3.data.text)) {
				//						child3.parentNode.expand();
				//					}
				//				});
			});
		});

		const findRecord = store.findRecord('text', new RegExp(field.value, 'gi'), me.searchIndex);
		if (!findRecord) {
			if (me.searchIndex == 0) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('검색결과가 없습니다.'));
				return;
			}
			me.searchIndex = 0;
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('더이상 검색결과가 없습니다.'));
			return;
		}
		treepanel.setSelection(findRecord);
		me.searchIndex = store.indexOf(findRecord) + 1;
		treepanel.getView().focusRow(me.searchIndex); //해당 위치로 스크롤 이동
		field.focus();
	},

	onTabChange: function (tabPanel, newCard, oldCard, eOpts) {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue(),
			bool = (!equip_sys_cd || equip_sys_cd.trim() == '') ? true : false;

		me.btnControll(newCard, bool);
	},

	btnControll: function (newCard, bool) {
		var me = this,
			grid, store;

		switch (newCard.itemId) {
			case 'panel_01': { // 실사이력
				me.getView().down('#btn_addRow01').setDisabled(bool);		// 행추가
				me.getView().down('#btn_deleteRow01').setDisabled(bool);	// 행삭제
				me.getView().down('#btn_onReg01').setDisabled(bool);		// 저장
				break;
			}
			case 'panel_02': { // 점검이력
				me.getView().down('#btn_onReg02').setDisabled(bool);		// 저장
				me.getView().down('#btn_onSetInspect').setDisabled(bool);	// 점검항목설정
				me.getView().down('#btn_onDelete03').setDisabled(bool);		// 삭제
				break;
			}
			case 'panel_03': { // 수리이력
				me.getView().down('#btn_addRow04').setDisabled(bool);			// 행추가
				me.getView().down('#btn_deleteRow04').setDisabled(bool);		// 행삭제
				me.getView().down('#btn_onReg04').setDisabled(bool);			// 저장(수리내역등록)
				me.getView().down('#btn_fileUpload01').setDisabled(bool);		// 첨부 저장(수리관련문서첨부)
				me.getView().down('#btn_deleteRow05').setDisabled(bool);		// 삭제(수리관련문서첨부)
				break;
			}
			case 'panel_04': { // 소요자재이력
				me.getView().down('#btn_addRow06').setDisabled(bool);		// 행추가
				me.getView().down('#btn_deleteRow06').setDisabled(bool);	// 행삭제
				me.getView().down('#btn_onReg06').setDisabled(bool);		// 저장
				break;
			}
			case 'panel_05': { // 이동/폐기이력
				me.getView().down('#btn_addRow07').setDisabled(bool);		// 행추가
				me.getView().down('#btn_deleteRow07').setDisabled(bool);	// 행삭제
				me.getView().down('#btn_onReg07').setDisabled(bool);		// 저장
				break;
			}
			case 'panel_06': { // 검교정이력
				me.getView().down('#btn_addRow08').setDisabled(bool);		// 행추가
				me.getView().down('#btn_deleteRow08').setDisabled(bool);	// 행삭제
				me.getView().down('#btn_onReg08').setDisabled(bool);		// 저장
				break;
			}
			case 'panel_07': { // 매뉴얼/취급설명서
				me.getView().down('#btn_fileUpload02').setDisabled(bool);	// 첨부 저장
				me.getView().down('#btn_deleteRow09').setDisabled(bool);	// 첨부 삭제
				break;
			}
			case 'panel_08': { // PLC정보 등록
				me.getView().down('#btn_addRow10').setDisabled(bool);			// 행추가
				me.getView().down('#btn_deleteRow10').setDisabled(bool);		// 행삭제
				me.getView().down('#btn_onReg10').setDisabled(bool);			// 저장(PLC정보 등록)
				me.getView().down('#btn_addRow11').setDisabled(bool);			// 행추가
				me.getView().down('#btn_deleteRow11').setDisabled(bool);		// 행삭제
				me.getView().down('#btn_onReg11').setDisabled(bool);			// 저장(PLC 세부사항 등록)
				break;
			}
		}
	},

	onitemclick: function (grid, record, item, index, e) {
		var me = this;
		var form = me.getView().down('#form_01').getForm();

		if (record.get('EQUIP_SYS_CD')) {
			form.findField('EQUIP_SYS_CD').setValue(record.get('EQUIP_SYS_CD'));
			me.onView();
		}

		record.set('cls', 'x-tree-iconCls-WPR152');

	},

	onView2: function (equip_sys_cd) {
		var me = this;
		console.log('onView2__');
		console.log(equip_sys_cd);
		if (!equip_sys_cd || equip_sys_cd == '') {
			Ext.Msg.alert('알림', '관리코드를 선택하세요.');
			return;
		}
		me.getView().down('#EQUIP_SYS_CD').setValue(equip_sys_cd);
		me.onView_Form();
	},
	onView: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue();

		if (!equip_sys_cd || equip_sys_cd == '') {
			Ext.Msg.alert('알림', '관리코드를 선택하세요.');
			return;
		}

		me.onView_Form();
	},

	onView_Form: function () {
		var me = this,
			record,
			store = me.getViewModel().getStore('gridStore_Form'),
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue();

		form.reset();

		store.load({
			params: {
				EQUIP_SYS_CD: equip_sys_cd,
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length > 0) {
						form.loadRecord(records[0]);
						me.getView().down('#cboPlant').setValue(gFactoryCode);

						me.onView_Image();		// 사진
						me.onView_grid01();		// 실사이력
						me.onView_grid03();		// 점검이력
						me.onView_grid04();		// 수리이력
						me.onView_grid05();		// 수리이력(첨부)
						me.onView_grid06();		// 소요자재이력
						me.onView_grid07();		// 이동/폐기이력
						me.onView_grid08();		// 검교정이력
						me.onView_grid09();		// 매뉴얼/취급설명서
						me.onView_grid10();		// PLC정보
					}
				}
			}
		});
	},

	onView_Image: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			store = me.getViewModel().getStore('gridStore_Image');

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid01: function () {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01'),
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue();

		store.load({
			params: {
				EQUIP_SYS_CD: equip_sys_cd,
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid02: function () {
		var me = this,
			grid = me.getView().down('#grid_02'),
			store = me.getViewModel().getStore('gridStore_02');

		store.load();
	},

	onView_grid03: function () {
		var me = this,
			grid = me.getView().down('#grid_03'),
			store = me.getViewModel().getStore('gridStore_03'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid04: function () {
		var me = this,
			grid = me.getView().down('#grid_04'),
			store = me.getViewModel().getStore('gridStore_04'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length > 0) {
						grid.getSelectionModel().select(0);
					}
				}
			}
		});
	},

	onView_grid05: function () {
		var me = this,
			grid = me.getView().down('#grid_05'),
			store = me.getViewModel().getStore('gridStore_05'),
			sm = me.getView().down('#grid_04').getSelectionModel().getSelection()[0],
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				REPAIR_SEQ: (sm) ? sm.get('REPAIR_SEQ') : '',
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid06: function () {
		var me = this,
			grid = me.getView().down('#grid_06'),
			store = me.getViewModel().getStore('gridStore_06'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid07: function () {
		var me = this,
			grid = me.getView().down('#grid_07'),
			store = me.getViewModel().getStore('gridStore_07'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid08: function () {
		var me = this,
			grid = me.getView().down('#grid_08'),
			store = me.getViewModel().getStore('gridStore_08'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid09: function () {
		var me = this,
			grid = me.getView().down('#grid_09'),
			store = me.getViewModel().getStore('gridStore_09'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			}
		});
	},

	onView_grid10: function () {
		var me = this,
			grid = me.getView().down('#grid_10'),
			store = me.getViewModel().getStore('gridStore_10'),
			form = me.getView().down('#form_01').getForm();

		store.load({
			params: {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					} else {
						grid.getSelectionModel().select(me.rSelect);
					}
				}
			}
		});
		me.onView_grid11();		// PLC세부사항 
	},

	onView_grid11: function () {
		var me = this,
			grid = me.getView().down('#grid_11'),
			store = me.getViewModel().getStore('gridStore_11'),
			grid02 = me.getView().down('#grid_10'),
			store02 = me.getViewModel().getStore('gridStore_10'),
			sm = grid02.getSelectionModel().select();
		form = me.getView().down('#form_01').getForm();
		seqValue = me.rRecord ? me.rRecord.get('SEQ') : 0; // SEQ 값이 없을 경우 0으로 설정

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: gPlantCode,
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				SEQ: seqValue,
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					} else {
						grid.getSelectionModel().select(me.rSelect);
					}
				}
			}
		});
	},

	onSelect_grid10: function (rowmodel, record, index, eOpts) {
		var me = this;

		me.rRecord = record;
		me.rSelect = index;

		me.onView_grid11();
	},

	onOpenWindow_Grid: function (field) { 	//윈도우 팝업창 오픈
		var me = this,
			grid = me.getView().down('#grid_11'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0],
			win;


		switch (field.dataIndex) {
			case 'TITLE_NAME': {
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.WPR152_Window');
					win.getController().pCtrl = me;
					win.getController().pSTORE = me.getView().down('#grid_11').getStore();
					win.getController().pLocation = field;
					win.getController().pParam1 = sm;
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},

	onBtn_AddTitle: function (btn) {
		var me = this;

		var win;

		if (!win) {
			win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN09');
			win.getController().pCtrl = me;
			win.getController().pLocation = me.getView().down('#grid_11');
			win.getController().pParam1 = '';
			win.getController().pParam2 = '';
			win.getController().onView();
		}
		win.show();
	},

	onSet_Title: function (grid, pStore) {
		var me = this;
		var TitleNames = '';
		var grid = me.getView().down('#grid_11');
		var store = me.getViewModel().getStore('gridStore_11');
		var form = me.getView().down('#form_01').getForm();

		pStore.each(function (record, index) {
			//내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
			var cnt = 0;

			for (var i = 0; i < store.getCount(); i++) {
				var Drecord = store.getAt(i);

				if (Drecord.get('TITLE_CODE') == record.get('CODE_ID2')) {
					if (TitleNames == '') {
						TitleNames = record.get('CODE_NAME_FULL')

					} else {
						TitleNames = TitleNames + ',' + record.get('CODE_NAME_FULL')
					}

					cnt = cnt + 1
				}
			}

			//같은제품이 존재하지 않는 경우에만 레코드 add
			if (cnt == 0) {
				record.set('FACTORY_CODE', gFactoryCode);
				record.set('PLANT_CODE', gPlantCode);
				record.set('EQUIP_SYS_CD', me.rRecord.get('EQUIP_SYS_CD'));
				record.set('SEQ', me.rRecord.get('SEQ'));
				record.set('DATA_SEQ', 0);
				record.set('TITLE_CODE', record.get('CODE_ID2'));
				record.set('TITLE_NAME', record.get('CODE_NAME_FULL'));
				record.set('DATA_ADDRESS', '');
				record.set('DATA_COUNT', 0);
				record.set('DATA_ADDRESS_POP', '');
				record.set('DATA_COUNT_POP', 0);
				record.set('DATA_TYPE', '');
				record.set('DATA_REMARK', '');
				record.set('IUD', 'IU');
				record.set('OPMAN_CODE', gUserId);

				record.commit();
				store.add(record);
			}
		});

		//복수 선택된 제품에 대한 알람
		if (TitleNames != '') {
			showToast('알림', '선택제품 중 [' + TitleNames + ']제품은 이미 추가되어있습니다.');
		}
	},

	onSelect_grid04: function (rowmodel, record, index, eOpts) {
		var me = this,
			grid = me.getView().down('#grid_04');

		grid.getSelectionModel().select(index);
		me.onView_grid05();
	},



	onNew: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm();

		me.pNewCode = false;
		me.pFileName = false;
		me.pFileSize = false;
		me.pFileType = false;
		me.pFileDocuCode = false;

		form.reset();
		form.findField('COMPANY_CODE').setValue(gPlantCode);
		form.findField('STATUS_FLAG').setValue(0);
		form.findField('FACTORY_CODE').setValue(gFactoryCode);
		me.getView().down('#cboPlant').setValue(gFactoryCode);

		me.onView_Image();		// 사진
		me.onView_grid01();		// 실사이력
		me.onView_grid02();		// 점검이력
		me.onView_grid03();		// 점검이력
		me.onView_grid04();		// 수리이력
		me.onView_grid06();		// 소요자재이력
		me.onView_grid07();		// 이동/폐기이력
		me.onView_grid08();		// 검교정이력
		me.onView_grid09();		// 매뉴얼/취급설명서
		me.onView_grid10();		// PLC정보
	},

	onReg: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue();

		if (!form.isDirty()) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		if (form.isValid()) {
			if (!equip_sys_cd || equip_sys_cd.trim() == '') {

				me.getNewCode();
			} else {

				me.pNewCode = equip_sys_cd;
				me.onReg_Main();
			}
		}
	},

	getNewCode: function () {
		var me = this,
			obj;

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_getNewCode',
			method: 'GET',
			async: false,
			success: function (response) {
				obj = JSON.parse(response.responseText);
				me.pNewCode = obj[0].EQUIP_SYS_CD;
			},
			failure: function () {
				Ext.Msg.alert('알림', '관리코드를 발급하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				me.pNewCode = '';
				return false;
			}
		});

		me.onReg_Main();
	},

	onReg_Main: function () {

		var me = this,
			form = me.getView().down('#form_01').getForm();
		console.log('onReg_Main__');
		form.findField('EQUIP_SYS_CD').setValue(me.pNewCode);
		form.findField('IUD').setValue('IU');
		form.findField('FACTORY_CODE').setValue(gFactoryCode);
		form.findField('OPMAN_CODE').setValue(gUserId);


		form.submit({
			url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_01_IUD',
			method: 'POST',
			async: false,
			params: {
				data: Ext.util.JSON.encode(form.getValues())
			},
			waitMsg: '자산 등록중...',
			success: function () {
				showToast('알림', '자산 정보를 저장 하였습니다.');

				//				form.reset();
				//				form.findField('EQUIP_SYS_CD').setValue(me.pNewCode);
				//				me.pNewCode = false;
				//				me.onView();
				//				me.onView_Tree();

				//검교정 예약 정보 저장
				me.onReg_Calibration();
			}
		});
	},

	onReg_Calibration: function () {
		var me = this;
		var form = me.getView().down('#form_01').getForm();

		form.submit({
			url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_01_IUD2',
			method: 'POST',
			async: false,
			params: {
				data: Ext.util.JSON.encode(form.getValues())
			},
			waitMsg: '검교정 예약 설정중...',
			success: function () {
				showToast('알림', '검교정 예약 정보를 저장 하였습니다.');

				form.reset();
				form.findField('EQUIP_SYS_CD').setValue(me.pNewCode);
				me.pNewCode = false;
				me.onView();
				me.onView_Tree();
			}
		});
	},

	onReg_NewCode: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm();

		if (!form.isDirty()) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		if (form.isValid()) {
			form.findField('EQUIP_SYS_CD').setValue('');
			me.onReg();
		}
	},

	onDelete: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue();

		if (!equip_sys_cd || equip_sys_cd.trim() == '') {
			Ext.Msg.alert('알림', '미등록 정보는 삭제 대상이 아닙니다.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '정말 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText: {
				yes: '예(Yes)',
				no: '아니요(No)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					form.findField('IUD').setValue('D');
					form.findField('FACTORY_CODE').setValue(gFactoryCode);
					form.findField('OPMAN_CODE').setValue(gUserId);

					form.submit({
						url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_01_IUD',
						method: 'POST',
						async: false,
						params: {
							data: Ext.util.JSON.encode(form.getValues())
						},
						waitMsg: '삭제중...',
						success: function () {
							showToast('알림', '자산 정보를 삭제 하였습니다.');

							form.reset();
							me.onView();
							me.onView_Tree();
						}
					});
				}
			}
		});
	},

	onAddRow_01: function () {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				INSPECT_SEQ: '',
				INSPECT_DATE: '',
				INSPECT_CHARGE: '',
				INSPECT_CHARGE_NAME: '',
				STATUS_FLAG: '',
				BIGO: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			};

		store.insert(0, new_record);
	},

	onDeleteRow_01: function () {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 실사이력 대상을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 실사이력을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '실사이력을 삭제 하였습니다.');
							me.onView_grid01();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '실사이력을 삭제하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_01: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_01'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (!rec.get('INSPECT_DATE')) {
				Ext.Msg.alert('알림', '실사일을 입력하세요.');
				return;
			}

			if (rec.get('INSPECT_CHARGE_NAME') == '') {
				Ext.Msg.alert('알림', '실사자를 등록하세요.');
				return;
			}

			if (!rec.get('STATUS_FLAG') || rec.get('STATUS_FLAG') == '') {
				Ext.Msg.alert('알림', '상태를 선택하세요.');
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '실사등록을 하였습니다.');
				me.onView_grid01();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '실사등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onReg_02: function () {
		var me = this,
			grid = me.getView().down('#grid_02'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_02'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('INSPECT_RESULT') == '') {
				Ext.Msg.alert('알림', '점검결과를 입력하세요.');
				//				onCellEditFocus2(i, 'INSPECT_RESULT', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '점검결과를 등록하였습니다.');
				me.onView_grid02();
				me.onView_grid03();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '점검결과 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onDelete_03: function () {
		var me = this,
			grid = me.getView().down('#grid_03'),
			store = grid.getStore(),
			i, rec, flag_cnt = 0;

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('DELETE_FLAG')) {
				flag_cnt += 1;

				rec.set('IUD', 'D');
				rec.set('OPMAN_CODE', gUserId);
			}
		}

		if (parseInt(flag_cnt) == 0) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 점검이력을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					store.sync({
						success: function () {
							showToast('알림', '점검이력을 삭제하였습니다.');
							me.onView_grid03();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '점검이력 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onAddRow_04: function () {
		var me = this,
			grid = me.getView().down('#grid_04'),
			store = me.getViewModel().getStore('gridStore_04'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				REPAIR_SEQ: '',
				REPAIR_DATE: '',
				REPAIR_DATE_END: '',
				REPAIR_CNT: '',
				REPAIR_AMT: 0,
				VIEW_SEQ: '',
				REQ_MAN_CODE: '',
				REQ_MAN_NAME: '',
				REQ_DEPT_CODE: '',
				REQ_DEPT_NAME: '',
				REPAIR_DEPT_CODE: '',
				REPAIR_DEPT_NAME: '',
				REPAIR_SPOT: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.add(new_record);
	},

	onDeleteRow04: function () {
		var me = this,
			grid = me.getView().down('#grid_04'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 수리내역이 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 수리내역을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 수리내역을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '수리내역을 삭제하였습니다.');
							me.onView_grid04();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '수리내역 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_04: function () {
		var me = this,
			grid = me.getView().down('#grid_04'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_04'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (!rec.get('REPAIR_DATE')) {
				Ext.Msg.alert('알림', '시작일을 입력하세요.');
				return;
			}

			if (!rec.get('REPAIR_DATE_END')) {
				Ext.Msg.alert('알림', '완료일을 입력하세요.');
				return;
			}

			if (rec.get('REPAIR_SPOT').trim() == '') {
				Ext.Msg.alert('알림', '수리처를 입력하세요.');
				return;
			}

			if (rec.get('REPAIR_CNT').trim() == '') {
				Ext.Msg.alert('알림', '수리내용을 입력하세요.');
				//				onCellEditFocus2(i, 'REPAIR_CNT', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '수리내역을 등록 하였습니다.');
				me.onView_grid04();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '수리내역 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onDeleteRow05: function () {
		var me = this,
			grid = me.getView().down('#grid_05'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 수리 관련 첨부파일을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 수리 관련 첨부파일을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '수리 관련 첨부파일을 삭제하였습니다.');
							me.onView_grid06();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '수리 관련 첨부파일 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onAddRow_06: function () {
		var me = this,
			grid = me.getView().down('#grid_06'),
			store = me.getViewModel().getStore('gridStore_06'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				REQ_DATE: '',
				MATERIAL_CODE: '',
				MATERIAL_NAME: '',
				MATERIAL_SPEC: '',
				UNIT: '',
				REQ_QTY: 0,
				REQ_UPRICE: 0,
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.add(new_record);
	},

	onDeleteRow06: function () {
		var me = this,
			grid = me.getView().down('#grid_06'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 소요자재이력이 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 소요자재이력을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 소요자재이력을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '소요자재이력을 삭제하였습니다.');
							me.onView_grid06();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '소요자재이력 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_06: function () {
		var me = this,
			grid = me.getView().down('#grid_06'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_06'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (!rec.get('REQ_DATE')) {
				Ext.Msg.alert('알림', '소요일을 입력하세요.');
				return;
			}

			if (rec.get('MATERIAL_NAME') == '') {
				Ext.Msg.alert('알림', '소요자재를 선택하세요.');
				onCellEditFocus2(i, 'MATERIAL_NAME', grid);
				return;
			}

			if (parseInt(rec.get('REQ_QTY')) == 0) {
				Ext.Msg.alert('알림', '수량을 입력하세요.');
				return;
			}

			if (parseInt(rec.get('REQ_UPRICE')) == 0) {
				Ext.Msg.alert('알림', '단가를 입력하세요.');
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '소요자재를 등록 하였습니다.');
				me.onView_grid06();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '소요자재 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onAddRow_07: function () {
		var me = this,
			grid = me.getView().down('#grid_07'),
			store = me.getViewModel().getStore('gridStore_07'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				MOVE_DATE: '',
				MOVE_FROM_SPOT: '',
				MOVE_TO_SPOT: '',
				MOVE_CNT: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.insert(0, new_record);
	},

	onDeleteRow07: function () {
		var me = this,
			grid = me.getView().down('#grid_07'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 이동/폐기 이력이 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 이동/폐기 이력을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 이동/폐기 이력을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '이동/폐기 이력을 삭제하였습니다.');
							me.onView_grid07();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '이동/폐기이력 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_07: function () {
		var me = this,
			grid = me.getView().down('#grid_07'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_07'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (!rec.get('MOVE_DATE')) {
				Ext.Msg.alert('알림', '이동일을 입력하세요.');
				return;
			}

			if (rec.get('MOVE_FROM_SPOT').trim() == '') {
				Ext.Msg.alert('알림', '이동전 장소를 입력하세요.');
				onCellEditFocus2(i, 'MOVE_FROM_SPOT', grid);
				return;
			}

			if (rec.get('MOVE_TO_SPOT').trim() == '') {
				Ext.Msg.alert('알림', '이동후 장소를 입력하세요.');
				onCellEditFocus2(i, 'MOVE_TO_SPOT', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '이동/폐기 내역을 등록 하였습니다.');
				me.onView_grid07();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '이동/폐기 내역 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onAddRow_08: function () {
		var me = this,
			grid = me.getView().down('#grid_08'),
			store = me.getViewModel().getStore('gridStore_08'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				COL_SEQ: '',
				PROOF_DAY: '',
				EXPIRED_DAY: '',
				CUSTOMER_NAME: '',
				PROOF_AMT: 0,
				BIGO: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.insert(0, new_record);
	},

	onDeleteRow08: function () {
		var me = this,
			grid = me.getView().down('#grid_08'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 검교정이력이 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 검교정이력을 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 검교정이력을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '검교정이력을 삭제하였습니다.');
							me.onView_grid08();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '검교정이력 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_08: function () {
		var me = this,
			grid = me.getView().down('#grid_08'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_08'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (!rec.get('PROOF_DAY')) {
				Ext.Msg.alert('알림', '교정일을 입력하세요.');
				return;
			}

			if (rec.get('CUSTOMER_NAME') == '') {
				Ext.Msg.alert('알림', '교정업체를 입력하세요.');
				//				onCellEditFocus2(i, 'CUSTOMER_NAME', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '검교정이력을 등록 하였습니다.');
				me.onView_grid08();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', '검교정이력 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onAddRow_10: function () {
		var me = this,
			grid = me.getView().down('#grid_10'),
			store = me.getViewModel().getStore('gridStore_10'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: gPlantCode,
				EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
				SEQ: '',
				//				PLC_MANUFATORY: '',
				//				PLC_VERSION: '',
				//				PLC_TYPE: '',
				//				PLC_IP: '',
				//				PLC_PORT: '',
				//				DEV_TOOL_VER: '',
				//				PG_VERSION: '',
				//				AUTO_START: '',
				//				SPEED: '',
				//				VOLT: '',
				//				CURRENT_CODE: '',
				//				CURRENT_LOAD: '',
				//				CURRENT_SIZE: 0,
				//				PEAK_LOAD: '',
				//				RUNNING_TIME: '',
				//				STOP_TIME: '',
				//				ALARM_CODE: '',
				//				PRODUCT_SIZE: 0,
				//				PRODUCT_COUNT: 0,

				PLC_CPU: '',
				PLC_FATORY: '',
				PLC_ETHERNET: '',
				PLC_GW: '',
				PLC_IP: '',
				HMI_MODEL: '',
				HMI_FACTORY: '',
				HMI_IP: '',
				PLC_GW: '',
				REMARK: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.add(new_record);
	},

	onDeleteRow10: function () {
		var me = this,
			grid = me.getView().down('#grid_10'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 PLC정보가 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 PLC정보를 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신  PLC정보를 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', 'PLC정보를 삭제하였습니다.');
							me.onView_grid04();
							me.onView_grid11();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', 'PLC정보를 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
		me.o
	},

	onReg_10: function () {
		var me = this,
			grid = me.getView().down('#grid_10'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_10'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			//			if (!rec.get('PLC_MANUFATORY')) {
			//				Ext.Msg.alert('알림', 'PLC 제조사를 입력하세요.');
			//				return;
			//			}
			//			
			//			if (!rec.get('PLC_VERSION')) {
			//				Ext.Msg.alert('알림', 'PLC 버전을 입력하세요.');
			//				return;
			//			}
			//			
			//			if (rec.get('PLC_TYPE').trim() == '') {
			//				Ext.Msg.alert('알림', 'PLC 타입을 입력하세요.');
			//				return;
			//			}


			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', 'PLC정보를 등록 하였습니다.');
				me.onView_grid10();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', 'PLC정보 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onAddRow_11: function () {
		var me = this,
			grid = me.getView().down('#grid_11'),
			store = me.getViewModel().getStore('gridStore_11'),
			form = me.getView().down('#form_01').getForm(),
			new_record = {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: gPlantCode,
				EQUIP_SYS_CD: me.rRecord.get('EQUIP_SYS_CD'),
				SEQ: me.rRecord.get('SEQ'),
				DATA_SEQ: 0,
				TITLE_CODE: '',
				DATA_ADDRESS: '',
				DATA_COUNT: 0,
				DATA_ADDRESS_POP: '',
				DATA_COUNT_POP: 0,
				DATA_TYPE: '',
				DATA_REMARK: '',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			}

		store.add(new_record);
	},

	onDeleteRow11: function () {
		var me = this,
			grid = me.getView().down('#grid_11'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 PLC정보가 없습니다.');
			return;
		}

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 PLC정보를 선택하세요.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신  PLC정보를 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('FACTORY_CODE', gFactoryCode);
					sm.set('PLANT_CODE', gPlantCode);
					sm.set('EQUIP_SYS_CD', sm.get('EQUIP_SYS_CD'));
					sm.set('SEQ', sm.get('SEQ'));
					sm.set('DATA_SEQ', sm.get('DATA_SEQ'));
					sm.set('IUD', 'D');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', 'PLC정보를 삭제하였습니다.');
							me.onView_grid11();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', 'PLC정보를 삭제를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onReg_11: function () {
		var me = this,
			grid = me.getView().down('#grid_11'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck('grid_11'),
			i, rec;

		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '데이터를  입력하세요.');
			return;
		}


		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('TITLE_NAME').trim() == '') {
				Ext.Msg.alert('알림', '데이터명을 입력하세요.');
				return;
			}

			if (rec.get('DATA_ADDRESS').trim() == '') {
				Ext.Msg.alert('알림', 'Adrress를 입력하세요.');
				return;
			}

			if (rec.get('DATA_ADDRESS_POP').trim() == '') {
				Ext.Msg.alert('알림', 'Address_POP 입력하세요.');
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', 'PLC정보를 등록 하였습니다.');
				me.onView_grid11();
			},
			failure: function (error) {
				Ext.Msg.alert('알림', 'PLC정보 등록을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},

	onRenderer_cboStore_DATA_TYPE: function (value, meta, rec) {
		var me = this;

		var store = me.getViewModel().getStore('storeCombo_DateType');
		var record = store.findRecord('CODE_ID', value);

		if (record) {
			value = record.get('CODE_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_addNewCode': { 	// 메인 다른 코드로 저장
				me.onReg_NewCode();
				break;
			}
			case 'btn_addRow01': { 		// 실사이력 탭 행 추가
				me.onAddRow_01();
				break;
			}
			case 'btn_deleteRow01': { 	// 실사이력 탭 행 삭제
				me.onDeleteRow_01();
				break;
			}
			case 'btn_onReg01': { 		// 실사이력 탭 저장
				me.onReg_01();
				break;
			}
			case 'btn_onSetInspect': {	// 점검이력 탭 점검항목설정
				me.onOpenWindow(btn);
				break;
			}
			case 'btn_onReg02': {		// 점검이력 탭 저장
				me.onReg_02();
				break;
			}
			case 'btn_onDelete03': {	// 점검이력 탭 삭제
				me.onDelete_03();
				break;
			}
			case 'btn_addRow04': {		// 수리이력 탭 행 추가
				me.onAddRow_04();
				break;
			}
			case 'btn_deleteRow04': {	// 수리이력 탭 행 삭제
				me.onDeleteRow04();
				break;
			}
			case 'btn_onReg04': {		// 수리이력 탭 저장
				me.onReg_04();
				break;
			}
			case 'btn_deleteRow05': {	// 수리이력 탭 첨부파일 삭제
				me.onDeleteRow05();
				break;
			}
			case 'btn_addRow06': {		// 소요자재이력 탭 행 추가
				me.onAddRow_06();
				break;
			}
			case 'btn_deleteRow06': {	// 소요자재이력 탭 행 삭제
				me.onDeleteRow06();
				break;
			}
			case 'btn_onReg06': {		// 소요자재이력 탭 저장
				me.onReg_06();
				break;
			}
			case 'btn_addRow07': {		// 이동/폐기이력 탭 행 추가
				me.onAddRow_07();
				break;
			}
			case 'btn_deleteRow07': {	// 이동/폐기이력 탭 행 삭제
				me.onDeleteRow07();
				break;
			}
			case 'btn_onReg07': {		// 이동/폐기이력 탭 저장
				me.onReg_07();
				break;
			}
			case 'btn_addRow08': {		// 검교정이력 탭 행 추가
				me.onAddRow_08();
				break;
			}
			case 'btn_deleteRow08': {	// 검교정이력 탭 행 삭제
				me.onDeleteRow08();
				break;
			}
			case 'btn_onReg08': {		// 검교정이력 탭 저장
				me.onReg_08();
				break;
			}
			case 'btn_deleteRow09': {	// 매뉴얼/취급설명서 탭 첨부파일 삭제
				me.onDeleteRow09();
				break;
			}
			case 'btn_addRow10': {		// PLC정보 탭 행 추가
				me.onAddRow_10();
				break;
			}
			case 'btn_deleteRow10': {	// PLC정보 탭 행 삭제
				me.onDeleteRow10();
				break;
			}
			case 'btn_onReg10': {		// PLC정보 탭 저장
				me.onReg_10();
				break;
			}
			case 'btn_addRow11': {		// PLC 탭 행 추가
				me.onAddRow_11();
				break;
			}
			case 'btn_deleteRow11': {	// PLC 탭 행 삭제
				me.onDeleteRow11();
				break;
			}
			case 'btn_onReg11': {		// PLC 탭 저장
				me.onReg_11();
				break;
			}
			case 'btn_addTitle': {
				me.onBtn_AddTitle(btn); // 항목
				break;
			}
		}
	},

	onModifiedCheck: function (gridId) {
		var me = this,
			grid = me.getView().down('#' + gridId),
			store = grid.getStore(),
			modifiedRecords = store.getModifiedRecords(),
			removedRecords = store.getRemovedRecords();

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}

		return true;
	},

	onChange: function (field, value) {
		var me = this,
			bool = false,
			newCard, sm,
			qty = 0, uprice = 0, result = 0,
			form = me.getView().down('#form_01').getForm();

		switch (field.name) {
			// combo
			case 'COMPANY_CODE':	// 관리사업장
			case 'PROD_DEPT':	// 관리사업장
			case 'STATUS_FLAG':		// 상태
				{
					field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
					break;
				}
			//			case 'PROOF_UNIT': {
			//				if (value == '0') {
			//					bool = true;
			//				}
			//				
			//				form.findField('PROOF_CYCLE').setDisabled(bool);
			//				form.findField('PROOF_SDATE').setDisabled(bool);
			//				form.findField('PROOF_EDATE').setDisabled(bool);
			//				
			//				break;
			//			}
			// textfield
			case 'EQUIP_SYS_CD': {			// 관리코드
				if (!value || value == '') {
					bool = true;
				}

				newCard = me.getView().down('#tabpanel_01').getActiveTab();

				me.getView().down('#filefield_WPR152').setDisabled(bool);		// 사진 그리드 이미지 선택
				me.getView().down('#btn_addNewCode').setDisabled(bool);			// 메인 다른 코드로 저장
				me.btnControll(newCard, bool);
				break;
			}
			case 'PUR_CUST_NAME': 			// 구매처
			case 'USE_DEPT_NAME': 			// 사용부서
			case 'MNG_DEPT_NAME':			// 관리부서
			case 'MANAGER1_NAME': 			// 관리담당자(정)
			case 'MANAGER2_NAME': 			// 관리담당자(부)
			case 'EQUIP_KIND_NAME':			// 대분류
			case 'EQUIP_KIND_NAME2':		// 중분류
			case 'AC_GBN_NAME':				// 회계자산구분
			case 'REQ_MAN_NAME':			// 의뢰자 (수리이력 탭)
			case 'REPAIR_DEPT_NAME': 		// 수리부서 (수리이력 탭)
				{
					field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
					break;
				}
			//			case 'REQ_QTY': { 		// 소요자재이력 탭 수량
			//				sm = field.up('grid').getSelectionModel().getSelection()[0];
			//				
			//				qty = (parseInt(value) > 0) ? value : 0;
			//				uprice = (parseInt(sm.get('REQ_UPRICE')) > 0) ? sm.get('REQ_UPRICE') : 0;
			//				result = qty * uprice;
			//				
			//				sm.set('REQ_PRICE', result);
			//				break;
			//			}
			//			case 'REQ_UPRICE':		// 소요자재이력 탭 단가
			//			{
			//				sm = field.up('grid').getSelectionModel().getSelection()[0];
			//				
			//				qty = (parseInt(sm.get('REQ_QTY')) > 0) ? sm.get('REQ_QTY') : 0;
			//				uprice = (parseInt(value) > 0) ? value : 0;
			//				result = qty * uprice;
			//				
			//				sm.set('REQ_PRICE', result);
			//				break;
			//			}
		}
	},

	onChange_grid06: function (field, value) {
		var me = this,
			sm, qty = 0, uprice = 0, result = 0;

		switch (field.name) {
			case 'REQ_QTY': { 		// 소요자재이력 탭 수량
				sm = field.up('grid').getSelectionModel().getSelection()[0];

				qty = (parseInt(value) > 0) ? value : 0;
				uprice = (parseInt(sm.get('REQ_UPRICE')) > 0) ? sm.get('REQ_UPRICE') : 0;
				result = qty * uprice;

				sm.set('REQ_PRICE', result);
				break;
			}
			case 'REQ_UPRICE':		// 소요자재이력 탭 단가
				{
					sm = field.up('grid').getSelectionModel().getSelection()[0];

					qty = (parseInt(sm.get('REQ_QTY')) > 0) ? sm.get('REQ_QTY') : 0;
					uprice = (parseInt(value) > 0) ? value : 0;
					result = qty * uprice;

					sm.set('REQ_PRICE', result);
					break;
				}
		}
	},

	onClearTrigger: function (field) {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			sm;
		console.log(field.name);
		switch (field.name) {
			// combo
			case 'COMPANY_CODE':
			case 'PROD_DEPT':
			case 'STATUS_FLAG':
				{
					field.setValue('');
					break;
				}
			// textfield
			case 'PUR_CUST_NAME': {
				field.setValue('');
				form.findField('PUR_CUST').setValue('');
				break;
			}
			case 'USE_DEPT_NAME': {
				field.setValue('');
				form.findField('USE_DEPT');
				break;
			}
			case 'MNG_DEPT_NAME': {
				field.setValue('');
				form.findField('MNG_DEPT');
				break;
			}
			case 'MANAGER1_NAME': {
				field.setValue('');
				form.findField('MANAGER1_CODE').setValue('');
				break;
			}
			case 'MANAGER2_NAME': {
				field.setValue('');
				form.findField('MANAGER2_CODE').setValue('');
				break;
			}
			case 'EQUIP_KIND_NAME': {
				field.setValue('');
				form.findField('EQUIP_KIND').setValue('');
				form.findField('EQUIP_KIND_NAME').setValue('');
				form.findField('EQUIP_KIND2').setValue('');
				form.findField('EQUIP_KIND_NAME2').setValue('');
				form.findField('EQUIP_KIND3').setValue('');
				form.findField('EQUIP_KIND_NAME3').setValue('');

				break;
			}
			case 'EQUIP_KIND_NAME2': {
				field.setValue('');
				form.findField('EQUIP_KIND2').setValue('');
				form.findField('EQUIP_KIND_NAME2').setValue('');
				form.findField('EQUIP_KIND3').setValue('');
				form.findField('EQUIP_KIND_NAME3').setValue('');
				break;
			}
			case 'EQUIP_KIND_NAME3': {
				field.setValue('');
				form.findField('EQUIP_KIND3').setValue('');
				form.findField('EQUIP_KIND_NAME3').setValue('');
				break;
			}
			case 'AC_GBN_NAME': {
				field.setValue('');
				form.findField('AC_GBN_CODE').setValue('');
				break;
			}
			case 'REQ_MAN_NAME': {
				field.setValue('');
				sm = field.up('grid').getSelectionModel().getSelection()[0];
				sm.set('REQ_MAN_CODE', '');
				break;
			}
			case 'REPAIR_DEPT_NAME': {
				field.setValue('');
				sm = field.up('grid').getSelectionModel().getSelection()[0];
				sm.set('REPAIR_DEPT_CODE', '');
				break;
			}
		}
	},

	onOpenWindow: function (field) {
		var me = this,
			win, equip_kind = '',
			form = me.getView().down('#form_01').getForm();

		switch (field.name) {
			case 'EQUIP_SYS_CD': {		// 관리코드
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'PUR_CUST_NAME': 	// 구매처
				{
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
						win.getController().pCtrl = me;
						win.getController().pLocation = field;
						win.getController().pSingleFlag = '1';
						win.getController().pParam1 = '';
						win.getController().pParam2 = '';
						win.down('#panel_BtnAll').setHidden(true);
						win.down('#grid_SelectCustomer').setHidden(true);
						win.getController().onView();
					}
					win.show();
					break;
				}
			case 'PROD_DEPT_NAME':		// 사용부서
			case 'USE_DEPT_NAME':		// 사용부서
			case 'MNG_DEPT_NAME':		// 관리부서
			case 'REPAIR_DEPT_NAME': 	// 수리부서 (수리이력 탭)
				{
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
						win.getController().onSetView(me, field, '');
					}
					win.show();
					break;
				}
			case 'MANAGER1_NAME': 			// 관리담당자(정)
			case 'MANAGER2_NAME': 			// 관리담당자(부)
			case 'INSPECT_CHARGE_NAME':		// 실사자 (실사이력 탭)
			case 'REQ_MAN_NAME': 			// 의뢰자 (수리이력 탭)
				{
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
						win.getController().onSetView(me, field, 'WPR152');
					}
					win.show();
					break;
				}
			case 'EQUIP_KIND_NAME': { 		// 대분류
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN03');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'EQUIP_KIND_NAME2': {		// 중분류
				equip_kind = form.findField('EQUIP_KIND').getValue();

				if (!equip_kind || equip_kind.trim() == '') {
					Ext.Msg.alert('알림', '먼저 대분류를 선택하세요.');
					return;
				}

				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN04');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = equip_kind;
					win.getController().pParam2 = form.findField('EQUIP_KIND_NAME').getValue();
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'EQUIP_KIND_NAME3': {		// 중분류
				equip_kind = form.findField('EQUIP_KIND').getValue();
				equip_kind2 = form.findField('EQUIP_KIND2').getValue();

				if (!equip_kind2 || equip_kind2.trim() == '') {
					Ext.Msg.alert('알림', '먼저 중분류를 선택하세요.');
					return;
				}

				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN08');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = equip_kind;
					win.getController().pParam3 = equip_kind2;
					win.getController().pParam2 = form.findField('EQUIP_KIND_NAME').getValue();
					win.getController().pParam4 = form.findField('EQUIP_KIND_NAME2').getValue();
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'AC_GBN_NAME': {			// 회계자산구분
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN02');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'btn_onSetInspect': {		// 점검항목설정 (점검이력 탭)
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN05');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = form.findField('EQUIP_SYS_CD').getValue();
					win.getController().pParam2 = form.findField('EQUIP_CD').getValue();
					win.getController().pParam3 = form.findField('EQUIP_NM').getValue();
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'MATERIAL_NAME': {
				if (!win) {
					win = Ext.create('iPlusERP.view.SA.WSA310.WSA311_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = 'A';
					win.getController().pParam2 = '';
					win.getController().pParam5 = '';
					win.getController().pParam6 = '';
					win.getController().pParam7 = '1';
					win.getController().pParam8 = '';
					win.getController().pSingleFlag = '1';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'SETUP_PLACE_NAME1':
			case 'SETUP_PLACE_NAME2':
			case 'SETUP_PLACE_NAME3': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN06');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},

	// 관리코드 도움화면
	onSet_PopValue: function (field, record) {
		var me = this,
			form = me.getView().down('#form_01').getForm();

		switch (field.name) {
			case 'EQUIP_SYS_CD': {	// 관리코드
				field.setValue(record.get('EQUIP_SYS_CD'));
				//				me.onView_Form();
				me.onView();
				break;
			}
			case 'EQUIP_KIND_NAME': {	// 대분류
				field.setValue(record.get('ITEM_KIND_NAME1'));
				form.findField('EQUIP_KIND').setValue(record.get('ITEM_KIND1'));
				break;
			}
			case 'EQUIP_KIND_NAME2': {	// 중분류
				field.setValue(record.get('ITEM_KIND_NAME2'));
				form.findField('EQUIP_KIND2').setValue(record.get('ITEM_KIND2'));
				break;
			}
			case 'EQUIP_KIND_NAME3': {	// 소분류
				field.setValue(record.get('ITEM_KIND_NAME3'));
				form.findField('EQUIP_KIND3').setValue(record.get('ITEM_KIND3'));
				break;
			}
			case 'AC_GBN_NAME': {	// 회계자산구분
				field.setValue(record.get('ACT_NAME'));
				form.findField('AC_GBN_CODE').setValue(record.get('ACT_CODE'));
				break;
			}
		}
	},

	// 구매처 도움화면
	onSet_CUSTOMER: function (location, record) {
		var me = this,
			form = me.getView().down('#form_01').getForm();

		form.findField('PUR_CUST').setValue(record.get('CUSTOMER_CODE'));
		form.findField('PUR_CUST_NAME').setValue(record.get('CUSTOMER_NAME'));
	},

	// 부서 도움화면
	onSetAddrDept: function (cGrid, cName, deptCode, deptName) {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			sm;

		switch (cGrid.name) {
			case 'PROD_DEPT_NAME': {		// 사용부서
				form.findField('PROD_DEPT_NAME').setValue(deptName);
				form.findField('PROD_DEPT').setValue(deptCode);
				break;
			}
			case 'USE_DEPT_NAME': {		// 사용부서
				form.findField('USE_DEPT_NAME').setValue(deptName);
				form.findField('USE_DEPT').setValue(deptCode);
				break;
			}
			case 'MNG_DEPT_NAME': { 	// 관리부서
				form.findField('MNG_DEPT_NAME').setValue(deptName);
				form.findField('MNG_DEPT').setValue(deptCode);
				break;
			}
			case 'REPAIR_DEPT_NAME': { 	// 수리부서 (수리이력 탭)
				sm = cGrid.up('grid').getSelectionModel().getSelection()[0];

				sm.set('REPAIR_DEPT_NAME', deptName);
				sm.set('REPAIR_DEPT_CODE', deptCode);
				break;
			}
		}
	},

	// 설치장소 도움화면
	onSet_SETUP_PLACE: function (location, record) {
		var me = this,
			form = me.getView().down('#form_01').getForm();

		if (record) {
			form.findField('SETUP_PLACE_NAME1').setValue(record.get('SETUP_PLACE_NAME1'));
			form.findField('SETUP_PLACE_NAME2').setValue(record.get('SETUP_PLACE_NAME2'));
			form.findField('SETUP_PLACE_NAME3').setValue(record.get('SETUP_PLACE_NAME3'));
			form.findField('SETUP_PLACE_KIND1').setValue(record.get('SETUP_PLACE_KIND1'));
			form.findField('SETUP_PLACE_KIND2').setValue(record.get('SETUP_PLACE_KIND2'));
			form.findField('SETUP_PLACE_KIND3').setValue(record.get('SETUP_PLACE_KIND3'));
		}
	},

	// 임직원 도움화면
	onSetAddrMan: function (field, cName, empCode, empName, deptCode, deptName) {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			grid, sm;

		switch (field.name) {
			case 'MANAGER1_NAME': { // 관리담당자(정)
				form.findField('MANAGER1_CODE').setValue(empCode);
				form.findField('MANAGER1_NAME').setValue(empName);
				break;
			}
			case 'MANAGER2_NAME': { // 관리담당자(부)
				form.findField('MANAGER2_CODE').setValue(empCode);
				form.findField('MANAGER2_NAME').setValue(empName);
				break;
			}
			case 'INSPECT_CHARGE_NAME': { // 실사자 (실사이력 탭)
				grid = me.getView().down('#grid_01');
				sm = grid.getSelectionModel().getSelection()[0];

				sm.set('INSPECT_CHARGE', empCode);
				sm.set('INSPECT_CHARGE_NAME', empName);
				break;
			}
			case 'REQ_MAN_NAME': {
				//				grid = me.getView().down('#grid_04');
				sm = field.up('grid').getSelectionModel().getSelection()[0];

				sm.set('REQ_MAN_CODE', empCode);
				sm.set('REQ_MAN_NAME', empName);
				sm.set('REQ_DEPT_CODE', deptCode);
				sm.set('REQ_DEPT_NAME', deptName);
			}
		}
	},

	// 점검이력 탭 점검항목설정 도움화면
	onSet_InspectList: function (resultStore) {
		var me = this,
			inspect_date = me.getView().down('#grid02_INSPECT_DATE').getValue(),
			grid = me.getView().down('#grid_02'),
			store = grid.getStore(),
			i, rec, new_record;

		for (i = 0; i < resultStore.getCount(); i++) {
			rec = resultStore.getAt(i);

			if (rec.get('SELECT_FLAG')) {
				store.add({
					EQUIP_SYS_CD: rec.get('EQUIP_SYS_CD'),
					INSPECT_SEQ: i + 1,
					INSPECT_DATE: inspect_date,
					COL_SEQ: rec.get('COL_SEQ'),
					VIEW_SEQ: rec.get('VIEW_SEQ'),
					INSPECT_SCOPE: rec.get('INSPECT_SCOPE'),
					INSPECT_NAME: rec.get('INSPECT_NAME'),
					INSPECT_RESULT: '',
					INSPECT_COMMENT: '',
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				});
			}
		}

		me.getView().down('#btn_onReg02').setDisabled(false);
	},

	// 소요자재이력 탭 소요자재명 도움화면
	onSet_Material_Single: function (location, record) {
		var me = this,
			sm = location.up('grid').getSelectionModel().getSelection()[0];

		if (record) {
			sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
			sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
			sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
			sm.set('UNIT', record.get('UNIT_NAME'));
		}
	},

	// 실사이력 탭 실사등록 그리드 내 상태
	onRenderer_Combo01: function (value, meta, record) {
		var me = this,
			store = this.getViewModel().getStore('storeCombo_Status'),
			rec;

		if (value) {
			rec = store.findRecord('CODE_ID2', value);

			if (rec) {
				return rec.get('CODE_NAME_FULL');
			}
		}
	},

	onRenderer_Image: function (value, meta, rec) {
		var me = this,
			imgCode = value;

		console.log(imageUrl);
		console.log(imgCode);
		console.log(new Date().getTime());

		return '<img class="" src="' + imageUrl + 'equipImage/' + imgCode + '?' + new Date().getTime() + '"  width="130" height="130" style="cursor:pointer;" onError=this.src="resources/images/default_item_image1.png" />';
	},

	uploadAfterrender: function (fileObj) {
		fileObj.fileInputEl.set({ multiple: 'multiple' });
	},

	uploadChange: function (field, e, value) {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			equip_sys_cd = form.findField('EQUIP_SYS_CD').getValue(),
			grid = me.getView().down('#grid_Image'),
			store = grid.getStore(),
			storeCount = store.getCount(),
			upload = field.fileInputEl.dom,
			files = upload.files,
			i, fileType = '';

		if (!equip_sys_cd || equip_sys_cd.trim() == '') {
			Ext.Msg.alert('알림', '자산 정보 등록 후 이미지 등록이 가능합니다.');
			return;
		}

		this.duringFileSelect = true;

		if (files) {
			for (i = 0; i < files.length; i++) {
				fileType = getFileType(files[i].name).toLowerCase();

				if (fileType != 'jpg' && fileType != 'jpeg' && fileType != 'png' && fileType != 'gif' && fileType != 'bmp') {
					Ext.Msg.alert('알림', '이미지 파일만 등록할 수 있습니다. <br>ex)jpg, jpeg, png, gif, bmp');
					field.fileInputEl.dom.value = '';
					field.inputEl.dom.value = '';
					return;
				}
			}

			for (i = 0; i < files.length; i++) {
				me.resizeAndUpload(files[i], equip_sys_cd, (parseInt(storeCount) + parseInt(i + 1)));
			}

			Ext.defer(function () {
				showToast('알림', '이미지를 저장 하였습니다.');
				field.fileInputEl.dom.value = '';
				field.inputEl.dom.value = '';
				//				me.onView_Image();
			}, 1000);
		}

		field.fileInputEl = field.button.fileInputEl;

		delete this.duringFileSelect;
	},

	resizeAndUpload: function (file, equip_sys_cd, col_seq) {
		var me = this,
			reader = new FileReader(),
			res, tempImg, max_size, width, height, canvas, ctx, dataURL, obj, record;

		reader.onloadend = function (e) {
			res = e.target.result.split(",");

			tempImg = new Image();
			tempImg.src = reader.result;

			tempImg.onload = function () {
				max_size = 1280;
				width = tempImg.width;
				height = tempImg.height;

				if (width > height) {
					if (width > max_size) {
						height *= max_size / width;
						width = max_size;
					}
				} else {
					if (height > max_size) {
						width *= max_size / height;
						height = max_size;
					}
				}

				canvas = document.createElement('canvas');
				canvas.width = width;
				canvas.height = height;

				ctx = canvas.getContext("2d");
				ctx.drawImage(this, 0, 0, width, height);
				dataURL = canvas.toDataURL("image/jpeg");

				record = {
					EQUIP_SYS_CD: equip_sys_cd,
					COL_SEQ: col_seq,
					EQUIP_IMAGE: dataURL.split(',')[1],
					IUD: 'IU',
					OPMAN_CODE: gUserId
				};

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_10_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(record)
					},
					success: function (response) {
						me.onView_Image();
					},
					failure: function () {
						Ext.Msg.alert('알림', '이미지를 등록하는데 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						field.fileInputEl.dom.value = '';
						field.inputEl.dom.value = '';
						return;
					}
				});
			}
		};

		reader.onerror = function (e) {
			alert('지원하지 않는 브라우져입니다.');
			field.fileInputEl.dom.value = '';
			field.inputEl.dom.value = '';
			return;
		};
		reader.readAsDataURL(file);
	},

	onDelete_Image: function (grid, rowIndex, colIndex) {
		grid.getSelectionModel().select(rowIndex);

		var me = this,
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];

		Ext.MessageBox.show({
			title: '알림',
			msg: '선택하신 이미지를 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('OPMAN_CODE', gUserId);
					sm.set('IUD', 'D');
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '삭제 하였습니다.');
							me.onView_Image();
						},
						failure: function () {
							Ext.Msg.alert('알림', '이미지를 삭제하는데 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	// 수리이력 첨부파일 시작
	onAddFile01: function () {
		var me = this,
			sm = me.getView().down('#grid_04').getSelectionModel().getSelection()[0],
			uploadField = '';

		if (!sm) {
			Ext.Msg.alert('알림', '수리내역을 선택하세요.');
			return;
		}

		uploadField = Ext.getCmp('filefield_01');
		uploadField.fileInputEl.dom.click();
	},

	uploadChange02: function (field, value) {
		var me = this,
			upload = field.fileInputEl.dom,
			files = upload.files;

		me.pFileName = files[0].name;
		me.pFileSize = files[0].size;
		me.pFileType = getFileType(files[0].name);

		me.onLfn_FILE_01_IUD();
		me.ftpSubmit_01();
	},

	onLfn_FILE_01_IUD: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			sm = me.getView().down('#grid_04').getSelectionModel().getSelection()[0],
			obj, new_docu_code, cust_params;

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
			method: 'GET',
			async: false,
			params: {
				DOCU_CODE: '',
			},
			success: function (response) {
				obj = JSON.parse(response.responseText);
				new_docu_code = obj[0].DOCU_CODE;

				cust_params = {
					EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
					REPAIR_SEQ: (sm) ? sm.get('REPAIR_SEQ') : '',
					DOCU_CODE: new_docu_code,
					DOCU_NAME: me.pFileName,
					FILE_SIZE: me.pFileSize,
					FILE_TYPE: me.pFileType,
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				};

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(cust_params)
					},
					success: function (response) {
						me.pFileDocuCode = new_docu_code;
					},
					failure: function () {
						Ext.Msg.alert('알림', '수리 관련 첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				});
			}
		});
	},

	ftpSubmit_01: function () {
		var me = this,
			main_form = me.getView().down('#form_01').getForm(),
			form = me.getView().down('#form_Docu01').getForm(),
			sm = me.getView().down('#grid_04').getSelectionModel().getSelection()[0],
			cust_params;

		form.submit({
			url: Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + me.pFileDocuCode + '&GUBUN_CODE=01',
			waitMsg: '파일 업로드중...',
			success: function (fp, res) {
				showToast('알림', '수리 관련 첨부파일을 업로드 하였습니다.');
				me.onView_grid05();

				me.pFileName = false;
				me.pFileSize = false;
				me.pFileType = false;
				me.pFileDocuCode = false;
			},
			failure: function (response, request) {
				Ext.Msg.alert('알림', '수리 관련 첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');

				cust_params = {
					EQUIP_SYS_CD: main_form.findField('EQUIP_SYS_CD').getValue(),
					REPAIR_SEQ: (sm) ? sm.get('REPAIR_SEQ') : '',
					DOCU_CODE: me.pFileDocuCode,
					OPMAN_CODE: gUserId,
					IUD: 'D'
				};

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(cust_params)
					},
					success: function (response) {
						me.pFileDocuCode = false;
					},
					failure: function () {
						Ext.Msg.alert('알림', '수리 관련 첨부파일을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				})
			}
		});
	},
	// 수리이력 첨부파일 끝

	// 매뉴얼/취급설명서 첨부파일 시작
	onAddFile02: function () {
		var me = this,
			uploadField = '';

		uploadField = Ext.getCmp('filefield_02');
		uploadField.fileInputEl.dom.click();
	},

	uploadChange03: function (field, value) {
		var me = this,
			upload = field.fileInputEl.dom,
			files = upload.files;

		me.pFileName = files[0].name;
		me.pFileSize = files[0].size;
		me.pFileType = getFileType(files[0].name);

		me.onLfn_FILE_02_IUD();
		me.ftpSubmit_02();
	},

	onLfn_FILE_02_IUD: function () {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			obj, new_docu_code, cust_params;

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
			method: 'GET',
			async: false,
			params: {
				DOCU_CODE: '',
			},
			success: function (response) {
				obj = JSON.parse(response.responseText);
				new_docu_code = obj[0].DOCU_CODE;

				cust_params = {
					EQUIP_SYS_CD: form.findField('EQUIP_SYS_CD').getValue(),
					DOCU_CODE: new_docu_code,
					DOCU_NAME: me.pFileName,
					FILE_SIZE: me.pFileSize,
					FILE_TYPE: me.pFileType,
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				};

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(cust_params)
					},
					success: function (response) {
						me.pFileDocuCode = new_docu_code;
					},
					failure: function () {
						Ext.Msg.alert('알림', '매뉴얼/취급설명서 첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				});
			}
		});
	},

	ftpSubmit_02: function () {
		var me = this,
			main_form = me.getView().down('#form_01').getForm(),
			form = me.getView().down('#form_Docu02').getForm(),
			cust_params;

		form.submit({
			url: Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + me.pFileDocuCode + '&GUBUN_CODE=01',
			waitMsg: '파일 업로드중...',
			success: function (fp, res) {
				showToast('알림', '매뉴얼/취급설명서 첨부파일을 업로드 하였습니다.');
				me.onView_grid09();

				me.pFileName = false;
				me.pFileSize = false;
				me.pFileType = false;
				me.pFileDocuCode = false;
			},
			failure: function (response, request) {
				Ext.Msg.alert('알림', '매뉴얼/취급설명서 첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');

				cust_params = {
					EQUIP_SYS_CD: main_form.findField('EQUIP_SYS_CD').getValue(),
					DOCU_CODE: me.pFileDocuCode,
					OPMAN_CODE: gUserId,
					IUD: 'D'
				};

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(cust_params)
					},
					success: function (response) {
						me.pFileDocuCode = false;
					},
					failure: function () {
						Ext.Msg.alert('알림', '매뉴얼/취급설명서 첨부파일을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				})
			}
		});
	},
	// 매뉴얼/취급설명서 첨부파일 끝

	onDownloadFile: function (cell, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this,
			docu_code, docu_name, docu_ext, url;

		if (cellIndex == 1) {
			docu_code = record.data['DOCU_CODE'];
			docu_name = record.data['DOCU_NAME'];
			docu_ext = record.data['FILE_EXT'];

			url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + docu_code
				+ '&FileName=' + encodeURIComponent(docu_name)
				+ '&FileExt=' + docu_ext
				+ '&GubunCode=01';
			window.open(url, '_self');
		}
	},
	onPrint: function () {
		var me = this;

		me.onSelectPrint();

	},
	onSelectPrint: function () {
		var me = this;

		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN07');
			win.getController().pCtrl = me;
			win.getController().pLocation = '';
			win.getController().pParam1 = '';
			win.getController().pParam2 = '';
		}
		win.show();
	},
	onPrintDo: function (printFlag) {
		var me = this;
		var url = '';
		var formOrigin = me.getView().down('#form_01').getForm(),
			values = formOrigin.getFieldValues();

		var form = document.getElementById('printForm_WPR152_01');

		form.EQUIP_SYS_CD.value = values.EQUIP_SYS_CD;
		form.OPMAN_CODE.value = gUserId;

		console.log(form.EQUIP_SYS_CD);
		console.log(formOrigin.EQUIP_SYS_CD);

		switch (printFlag) {
			case '1': {
				url = reportUrl + 'PR/WPR150/WPR152_01_REPORT.jsp?';
				break;
			}
			case '2': {
				url = reportUrl + 'PR/WPR150/WPR152_02_REPORT.jsp?';
				break;
			}

		}

		if (url == '') {
			return;
		}

		var w = window.open("", "viewer");

		form.action = url;
		form.target = "viewer";
		form.method = "post";
		form.submit();
	},
});