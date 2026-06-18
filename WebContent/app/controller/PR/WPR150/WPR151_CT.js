/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록
 * 파  일  명 : WPR151_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 설비등록 내역 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.PR.WPR150.WPR151_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WPR151_CT',

	rSelect: 0,
	searchIndex: 0,
	searchStr: '',
	init: function () {
		this.control(
			{
				'WPR151_VW textfield': {
					keypress: this.onKeyPress,
					change: this.onChange
				},
				'WPR151_VW combo': {
					change: this.onChange,
				},
				'WPR151_VW #grid_01': {
					itemdblclick: this.onGriddbClick,
				},
				'WPR151_VW button': {
					click: this.onBtn_Click,
				},
			}
		);
	},

	onBtn_Click: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_OptionApply': {
				me.onView_OptionField(btn); // 선택사항 적용
				break;
			}
			case 'btn_OptionReset': {
				me.onReset_OptionField(btn); // 선택사항 초기화
				break;
			}
			case 'btn_Search': {
				// 검색어-검색
				me.onView_SearchField(btn);
				break;
			}
			case 'btn_SearchReset': {
				// 검색어-초기화
				me.onReset_SearchField(btn);
				break;
			}
			case 'btn_Apply01': // 교정일 적용하기
			case 'btn_Apply02': {
				// 교정만료일 적용하기
				me.onBtn_Menu_Click(btn);
				break;
			}
			case 'onMove_WPR152': {
				me.onMove_TPR151(me.getView().down('#grid_01').getSelectionModel().getSelection()[0]);
				break;
			}
		}
	},

	//검색어 - 검색
	onView_SearchField: function (btn) {
		var me = this,
			menu = btn.up('toolbar').ownerCt,
			search1 = me.getView().down('#serchEquipCd').getValue(),
			search2 = me.getView().down('#serchEquipNm').getValue(),
			search3 = me.getView().down('#serchProdNo').getValue(),
			search4 = me.getView().down('#serchEquipSpec').getValue(),
			search5 = me.getView().down('#serchCustomerName').getValue(),
			search6 = me.getView().down('#serchBigo').getValue();

		if (search1 || search2 || search3 || search4 || search5 || search6) {
			btn.up('button').setText('검색어 설정됨');
		} else {
			btn.up('button').setText('검색어');
		}

		menu.hide();
		me.onView();
	},

	//검색어 - 초기화
	onReset_SearchField: function (btn) {
		var me = this;

		btn.up('button').setText('검색어');

		me.getView().down('#serchEquipCd').setValue('');
		me.getView().down('#serchEquipNm').setValue('');
		me.getView().down('#serchProdNo').setValue('');
		me.getView().down('#serchEquipSpec').setValue('');
		me.getView().down('#serchCustomerName').setValue('');
		me.getView().down('#serchBigo').setValue('');
	},

	onBtn_Menu_Click: function (menu) {
		var me = this,
			btn = menu.up('button');

		switch (btn.itemId) {
			case 'btn_SearchDate01': {
				me.onSet_BtnText(btn, '교정일', menu);
				break;
			}
			case 'btn_SearchDate02': {
				me.onSet_BtnText(btn, '교정만료일', menu);
				break;
			}
		}
	},

	onSet_BtnText: function (btn, defaultText, menu) {
		var me = this,
			settingDate = getServerDateSync(),
			toDate = getServerDateSync(),
			fromDate = getServerDateSync(),
			gubun = menu.gubun;

		if (gubun == '00') {
			settingText = defaultText;
			fromDate.setMonth(fromDate.getMonth() - 1);

			if (btn.itemId == 'btn_SearchDate02') {
				toDate = null;
				fromDate = null;
			}
			me.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.setValue(toDate);
			me.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.setValue(fromDate);
		} else {
			if (gubun == '01') {
				fromDate.setDate(fromDate.getDate() - 1);
			} else if (gubun == '02') {
				fromDate.setDate(fromDate.getDate() - 7);
			} else if (gubun == '03') {
				fromDate.setMonth(fromDate.getMonth() - 1);
			} else if (gubun == '04') {
				fromDate.setFullYear(fromDate.getFullYear() - 1);
			} else if (gubun == '05') {
				toDate = me
					.getView()
					.down('#' + btn.dfLink + '_ToDate')
					.getValue();
				fromDate = me
					.getView()
					.down('#' + btn.dfLink + '_FromDate')
					.getValue();
				menu.ownerCt.hide();
			}

			me.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.setValue(toDate);
			me.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.setValue(fromDate);

			toDate = me
				.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.getValue();
			fromDate = me
				.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.getValue();

			settingText =
				defaultText +
				' ' +
				Ext.util.Format.date(fromDate, 'Y/m/d') +
				'~' +
				Ext.util.Format.date(toDate, 'Y/m/d');
		}

		// if (defaultText == '교정만료일') {
		// 	me.getView().down('#df_Search02_FromDate').setValue(null);
		// 	me.getView().down('#df_Search02_ToDate').setValue(null);
		// 	me.getView().down('#btn_SearchDate02').setText('교정만료일');
		// } else if (defaultText == '교정일') {
		// 	me.getView().down('#df_Search01_FromDate').setValue(null);
		// 	me.getView().down('#df_Search01_ToDate').setValue(null);
		// 	me.getView().down('#btn_SearchDate01').setText('교정일');
		// }

		btn.setText(settingText);
		me.onView();
	},

	//선택사항-적용
	onView_OptionField: function (btn) {
		var me = this;

		const menu = btn.up('toolbar').ownerCt;
		let isThere = false;
		Ext.each(menu.items.items, function (field) {
			if (
				field.xtype == 'textfield' ||
				field.xtype == 'combo' ||
				field.xtype == 'tagfield'
			) {
				if (field.getValue() && field.getValue().length > 0) {
					isThere = true;
				}
			}
		});

		btn
			.up('button')
			.setText(
				isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
			);

		menu.hide();
		me.onView();
	},

	//선택사항-초기화
	onReset_OptionField: function (btn) {
		var me = this;

		const menu = btn.up('toolbar').ownerCt;
		Ext.each(menu.items.items, function (field) {
			if (
				field.xtype == 'textfield' ||
				field.xtype == 'combo' ||
				field.xtype == 'tagfield'
			) {
				field.setValue('');
			}
		});

		btn.up('button').setText(replaceLocale('선택사항'));
	},

	onGriddbClick: function (ee, record, item, index, e, eOpts) {
		var me = this;
		me.onMove_TPR151(record);
	},

	onMove_TPR151: function (record) {
		if (!record) {
			Ext.Msg.alert('알림', '자산정보를 선택하세요.');
			return;
		}
		var tabPanel = Ext.getCmp('ContentPanel');
		try {
			onCreateTapMove('WPR152_VW_01', replaceLocale('자산등록'), 'C0233', 'C0272');
			tabPanel.getActiveTab().getController().pRecord = record;
			tabPanel.getActiveTab().getController().onView2(record.get('EQUIP_SYS_CD'));
		} catch (e) {
			Ext.Msg.alert('알림', '자산등록 화면이동을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			console.log(e)
		}
	},

	onView: function (record) {
		var me = this;
		var mngDept = me.getView().down('#tf_MngDept').tagValue; //관리부서
		var useFlag = me.getView().down('#cboUseFlag').getValue(); //사용여부
		var useDept = me.getView().down('#tf_UseDept').tagValue; //운용부서
		var managerCode = me.getView().down('#tf_Manager').tagValue; //관리담당자
		var plantCode = me.getView().down('#cboPlant').getValue().toString() //사업장

		var equipNM = me.getView().down('#tf_Search').getValue();  //통합검색

		var itemKind1 = ''//me.getView().down('#searchField').getValue();
		var itemKind2 = ''//me.getView().down('#searchField').getValue();
		var itemKind3 = ''//me.getView().down('#searchField').getValue();

		var searchEquipKind01 = me.getView().down('#equipKind1').getValue(); //선택사항-대분류
		var searchEquipKind02 = me.getView().down('#equipKind2').getValue(); //선택사항-중분류

		var searchEquipCd = me.getView().down('#serchEquipCd').getValue(); //검색어-관리번호
		var searchEquipNm = me.getView().down('#serchEquipNm').getValue(); //검색어-품명
		var searchProdNo = me.getView().down('#serchProdNo').getValue(); //검색어-제조번호
		var serchEquipSpec = me.getView().down('#serchEquipSpec').getValue(); //검색어-모델
		var searchCustomerName = me.getView().down('#serchCustomerName').getValue(); //검색어-교정업체
		var searchBigo = me.getView().down('#serchBigo').getValue(); //검색어-비고

		var searchFromDate1 = me.getView().down('#df_Search01_FromDate').getValue()
			? Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd',) : ''; //검색어-교정일 From
		var searchToDate1 = me.getView().down('#df_Search01_ToDate').getValue()
			? Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd',) : ''; //검색어-교정일 To
		var searchFromDate2 = me.getView().down('#df_Search02_FromDate').getValue()
			? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd',) : ''; //검색어-교정만료일 From
		var searchToDate2 = me.getView().down('#df_Search02_ToDate').getValue()
			? Ext.util.Format.date(me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd',) : ''; //검색어-교정만료일 To
		var store = this.getViewModel().getStore('gridStore_01');
		var equip_cd = "";

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				MNG_DEPT: mngDept,
				USE_DEPT: useDept,
				EQUIP_CD: equip_cd,
				PLANT_CODE: plantCode,
				MANAGER_CODE: managerCode,
				EQUIP_NM: equipNM,
				EQUIP_KIND: itemKind1,
				EQUIP_KIND2: itemKind2,
				EQUIP_KIND3: itemKind3,
				SEARCH_EQUIP_CD: searchEquipCd,
				SEARCH_EQUIP_NM: searchEquipNm,
				SEARCH_PROD_NO: searchProdNo,
				SEARCH_EQUIP_SPEC: serchEquipSpec,
				SEARCH_CUSTOMER_NAME: searchCustomerName,
				SEARCH_BIGO: searchBigo,
				SEARCH_FROM_DATE1: searchFromDate1,
				SEARCH_TO_DATE1: searchToDate1,
				SEARCH_FROM_DATE2: searchFromDate2,
				SEARCH_TO_DATE2: searchToDate2,
				SEARCH_EQUIP_KIND01: searchEquipKind01,
				SEARCH_EQUIP_KIND02: searchEquipKind02,
				USE_FLAG: useFlag,
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
				}
			}
		});
	},

	onKeyPress: function (textfield, event, options) {
		var me = this;

		switch (textfield.itemId) {
			case 'tf_Search': {
				if (event.getKey() == event.ENTER) {
					me.onView();
				}
				break;
			}
		}
	},

	onChange: function (field, value) {
		var me = this;

		switch (field.itemId) {
			case 'tf_MngDept':
			case 'tf_UseDept':
			case 'tf_Manager':
			case 'searchEquipKind01':
			case 'searchEquipKind02': {
				if (value.length > 0) {
					field.getTrigger('search').hide();
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('search').show();
					field.getTrigger('clear').hide();

					me.onRemove_FieldValue(field);
				}
				break;
			}
		}
	},

	onClearTrigger: function (field) {
		var me = this;

		me.onRemove_FieldValue(field);
	},

	onRemove_FieldValue: function (field) {
		var me = this;

		switch (field.itemId) {
			case 'tf_MngDept':
			case 'tf_UseDept':
			case 'tf_Manager':
			case 'searchEquipKind01':
			case 'searchEquipKind02': {
				field.setValue('');
				field.tagValue = '';
				me.onView();
				break;
			}
		}
	},

	onOpenWindow: function (field) {
		var me = this;
		var win;

		switch (field.itemId) {
			case 'tf_MngDept': { // 검색필드 내 관리부서
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.AddDept');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pSingleFlag = true;
					// win.getController().onSetView(me, field, '');
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'tf_UseDept': { // 검색필드 내 운용부서
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.AddDept');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pSingleFlag = true;
					// win.getController().onSetView(me, field, '');
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'tf_Manager': { // 검색필드 내 관리담당자
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.AddUsers');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pSingleFlag = true;
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'searchEquipKind01': {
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
			case 'searchEquipKind02': {
				equip_kind = me.getView().down('#equipKind1').getValue();

				if (!equip_kind || equip_kind.trim() == '') {
					Ext.Msg.alert('알림', '먼저 대분류를 선택하세요.');
					return;
				}

				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR152_WIN04');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = equip_kind;
					win.getController().pParam2 = me.getView().down('#searchEquipKind01').getValue();
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},

	onSet_PopValue: function (field, record, type) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];

		switch (type) {
			case 'EQ_Kind2': {
				sm.set('EQUIP_KIND2', record.get('CODE_ID2'));
				sm.set('EQUIP_KIND_NAME2', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'EQ_Kind': {
				sm.set('EQUIP_KIND', record.get('CODE_ID2'));
				sm.set('EQUIP_KIND_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'WORKCENTER': {
				sm.set('WORKCENTER_CODE', record.get('CODE_ID2'));
				sm.set('WORKCENTER_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'Status': {
				sm.set('STATUS_FLAG', record.get('CODE_ID2'));
				sm.set('STATUS_FLAG_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
		}

		switch (field.itemId) {
			case 'searchEquipKind01': {	// 대분류
				me.getView().down('#searchEquipKind01').setValue(record.get('ITEM_KIND_NAME1'));
				me.getView().down('#equipKind1').setValue(record.get('ITEM_KIND1'));

				// 대분류 바꾸면 중분류는 초기화
				me.getView().down('#searchEquipKind02').setValue('');
				me.getView().down('#equipKind2').setValue('');
				break;
			}
			case 'searchEquipKind02': {	// 중분류
				me.getView().down('#searchEquipKind02').setValue(record.get('ITEM_KIND_NAME2'));
				me.getView().down('#equipKind2').setValue(record.get('ITEM_KIND2'));
				break;
			}
		}
	},

	onExcel: function () {
		var me = this;
		var excelArray = [];
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}
		grid.excelTitle = '등록 설비 목록';
		excelArray.push(grid);
		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = '';
			win.getController().pParam1 = excelArray;
			win.getController().pParam2 = '';
			win.getController().onSetExcel();
		}
		win.show();
	},

	onSetSingleDept: function (field, record) {
		var me = this;

		if (field.itemId == 'tf_UseDept') { //사용부서
			me.getView().down('#tf_UseDept').setValue(record.get('DEPARTMENT_NAME'));
			me.getView().down('#tf_UseDept').tagValue = record.get('DEPT_CD');
		} else if (field.itemId == 'tf_MngDept') { //관리부서
			me.getView().down('#tf_MngDept').setValue(record.get('DEPARTMENT_NAME'));
			me.getView().down('#tf_MngDept').tagValue = record.get('DEPT_CD');

		}
	},

	onSetSingleUser: function (field, record) {
		var me = this;
		if (field.itemId == 'tf_Manager') { //실사이력-실사자
			me.getView().down('#tf_Manager').setValue(record.get('BASE_NAME'));
			me.getView().down('#tf_Manager').tagValue = record.get('EMPLOYEE_NO');
		}
	},
});