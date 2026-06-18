/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : WSA501_WIN01_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.14
 * 수정이력 
 *    1. 2019.03.14
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행의 매출전표처리를 위한 window controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA500.WSA501_WIN01_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WSA501_WIN01_CT',

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 뿌려줄 곳
	pSingleFlag: false, // 싱글선택유무
	pParam1: false, // 파라미터1
	pParam2: false, // 파라미터2
	pTaxbill_No: '', // 부모창에서 던져줄 세금계산서번호
	pSales_CD: '',	// 부모창에서 던져줄 매출처코드
	pSales_NM: '', // 부모창에서 던져줄 매출처명
	pSales_Sup: '',	// 부모창에서 던져줄 공급가액
	pSales_Vat: '',	// 부모창에서 던져줄 부가세액

	gAct_Code1: '',
	gAct_Code2: '',
	rSlipNo: '',

	pAccDate: '',
	pJicDate: '',
	pBussinessNo: '',
	pSales_Dept: '',

	init: function () {
		this.control(
			{
				// 'WSA501_WIN01': {
				// 	beforeclose: this.onBeforeClose
				// },
				'WSA501_WIN01 button': {
					click: 'onBtnClick'
				},
				'WSA501_WIN01 grid': {
					beforeedit: this.onBeforeEdit,
					edit: this.onRenderer_Edit
				}
			}
		);

		this.onSet_storeCombo_JeungbingGBN(); // 증빙구분
		this.onSet_storeCombo_sales_DEPT(); //  매출부서
		this.onSet_storeCombo_ACT_CHA(); //  차변
		this.onSet_storeCombo_ACT_DAE(); //  대변

	},
	onSet_GUBUN_CODE: function (location, record) {
		var me = this;

		switch (location.dataIndex) {
			case 'PROJECT_NAME': { //프로젝트명
				var rec = location.up('grid').getSelectionModel().getSelection()[0];
				rec.set('PROJECT_NAME', record.get('CODE_NAME_FULL'));
				rec.set('PROJECT_NO', record.get('CODE_ID2'));
				break;
			}
		}
	},
	onSet_GUBUN: function (field, record) {
		var me = this;

		var sm = field.up('grid').getSelectionModel().getSelection()[0];

		sm.set('ACT_CODE', record.get('ACT_CODE').trim());
		sm.set('ACT_NAME', record.get('ACT_NAME').trim());

		//		me.onSubKeyView(sm.get('FULL_SLIP_NO'),sm.get('SLIP_SEQNO'),sm.get('ACT_DC_FLAG'),record.get('ACT_CODE'));				
		//		onCellEditFocusAlert(me.rDetailSelect, 'CUSTOMER_NAME', field.up('grid').ownerGrid);

	},
	onRenderer_DC_FLAG: function (value, meta, rec) { //전표유형
		var me = this;

		var store = this.getViewModel().getStore('cboStore_DcFlag');
		var record = store.findRecord('ACT_DC_FLAG', value);
		if (record) {
			value = record.get('ACT_DC_FLAG_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},
	onSet_storeCombo_JeungbingGBN: function () {
		var me = this;

		var store = me.getViewModel().getStore('storeCombo_JeungbingGBN');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onSet_storeCombo_sales_DEPT: function () {
		var me = this;

		var store = me.getViewModel().getStore('storeCombo_sales_DEPT');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onSet_storeCombo_ACT_CHA: function () {
		var me = this;

		var store = me.getViewModel().getStore('cboStore_ACT_CHA');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					// me.gAct_Code1 = (records[1].data.ACT_CODE);
				}
			}
		});
	},

	onSet_storeCombo_ACT_DAE: function () {
		var me = this;

		var store = me.getViewModel().getStore('cboStore_ACT_DAE');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					// me.gAct_Code2 = (records[0].data.ACT_CODE);
					// me.onView();
				}
			}
		});
	},
	onSetValue: function () {
		var me = this;

		me.getView().down('#sales_DEPT').setValue(me.pSales_Dept);
		me.onView();

	},
	onView: function () {
		var me = this;

		var store = me.getViewModel().getStore('store_01');
		store.load({
			params: {
				TACCODE: 'B0510', // 고정
				TACNO: me.pTaxbill_No, // 세금계산서번호
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {

						var store_01 = me.getViewModel().getStore('store_02');

						store_01.load({

							params: {
								ACT_KIND: '22',
								SUP_AMT: me.pSales_Sup,
								VAT_AMT: me.pSales_Vat,
								CUSTOMER_CODE: me.pSales_CD,
								CUSTOMER_NAME: me.pSales_NM,
								TAXBILL_NO: me.pTaxbill_No,
								FACTORY_CODE: gFactoryCode,
								GUBUN: '0'
							},
							callback: function (records, operation, success) {
								if (success) {
									if (records.length == 0) {
										return;
									}
									for (var i = 0; i < store_01.getCount(); i++) {

										store_01.getAt(i).dirty = true;
									}

									// storeFunction.each(function(record, index) {

									// 	var rec = {
									// 		TP_DRCR: record.get('ACT_DC_FLAG'),
									// 		ACT_CHA: record.get('ACT_CHA'),
									// 		AMOUNT_CHA: record.get('AMOUNT_CHA'),
									// 		ACT_DAE: record.get('ACT_DAE'),
									// 		AMOUNT_DAE: record.get('AMOUNT_DAE'),
									// 		DT_ACCT: '',
									// 		DT_START:'',
									// 		DT_END: '',
									// 		CD_PARTNER: me.pSales_CD,
									// 		NM_PARTNER: me.pSales_NM,
									// 		NO_PARTNER: '',
									// 		CD_WDEPT: '',
									// 		CD_DEPT: '',
									// 		AMT_TOTAL: 0,
									// 		AM_TAXSTD: 0,
									// 		AM_ADDTAX: 0,
									// 		NO_CHECK: '',
									// 		NO_CHECK1: '',
									// 		CD_EXCH: '',
									// 		RT_EXCH: 0,
									// 		AM_EX: 0,
									// 		NO_TO: '',
									// 		DT_SHIPPING: ''
									// 	};

									// 	store.add(rec);
									// 	store.getAt(store.getCount()-1).dirty = true;
									// });

									// if (records[0].data.ELECT_TAX_FLAG == true) {
									// 	me.getView().down('#ELECT_TAX').setValue('1');
									// } else {
									// 	me.getView().down('#ELECT_TAX').setValue('0');
									// }
								}
							}
						});

					} else {
						me.getView().down('#from_Slip').reset(); // 폼 초기화

						var form = me.getView().down('#from_Slip');
						form.getForm().loadRecord(records[0]);

						var store_01 = me.getViewModel().getStore('store_02');

						store_01.load({
							params: {
								FACTORY_CODE: gFactoryCode,
								TAXBILL_NO: records[0].get('SLIP_NO'),
								GUBUN: '1'
							},
							callback: function (records, operation, success) {
								if (success) {
									if (records.length == 0) {
										return;
									}

									for (var i = 0; i < store_01.getCount() - 1; i++) {
										store_01.getAt(i).dirty = true;
									}
								}
							}
						});
					}
					//					me.getView().down('#from_Slip').reset(); // 폼 초기화
					//					
					//					var form = me.getView().down('#from_Slip');
					//					form.getForm().loadRecord(records[0]);
					//					
					//					if (records[0].data.DZACCNO_FLAG == "1") {
					//						me.getView().down('#BtnNew').setDisabled(true);
					//						me.getView().down('#BtnDelete').setDisabled(true);
					//						me.getView().down('#SlipDo').setDisabled(true);
					//					} else if (records[0].data.DZACCNO_FLAG == "0") {
					//						me.getView().down('#BtnNew').setDisabled(false);
					//						me.getView().down('#BtnDelete').setDisabled(false);
					//						me.getView().down('#SlipDo').setDisabled(false);
					//					}
					//					
					//					if (records[0].data.ELECT_TAX_FLAG == true) {
					//						me.getView().down('#ELECT_TAX').setValue('1');
					//					} else {
					//						me.getView().down('#ELECT_TAX').setValue('0');
					//					}
				}
			}
		});

	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'BtnNew': {
				me.onBtnNew(btn);
				break;
			}
			case 'BtnDelete': {
				me.onBtnDelete(btn);
				break;
			}
			case 'btnSlipDo': {
				me.onSlipDo(btn);
				break;
			}
			case 'btnSlipCancel': {
				me.onSlipCancel(btn);
				break;
			}
		}
	},

	onRenderer_cboStore_ACT_CHA: function (value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_ACT_CHA');
		if (value) {
			var record = store.findRecord('ACT_CODE', value);
			if (record) {
				return record.get('ACT_NAME');
			}
		}
	},

	onRenderer_cboStore_ACT_DAE: function (value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_ACT_DAE');
		if (value) {
			var record = store.findRecord('ACT_CODE', value);
			if (record) {
				return record.get('ACT_NAME');
			}
		}
	},

	onBtnNew: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();

		var record = {
			TP_DRCR: '2',
			ACT_CHA: me.gAct_Code1,
			AMOUNT_CHA: 0,
			ACT_DAE: '000',
			AMOUNT_DAE: 0,
			DT_ACCT: '',
			DT_START: '',
			DT_END: '',
			CD_PARTNER: me.pSales_CD,
			NM_PARTNER: me.pSales_NM,
			NO_PARTNER: '',
			CD_WDEPT: '',
			CD_DEPT: '',
			AMT_TOTAL: 0,
			AM_TAXSTD: 0,
			AM_ADDTAX: 0,
			NO_CHECK: '',
			NO_CHECK1: '',
			CD_EXCH: '',
			RT_EXCH: 0,
			AM_EX: 0,
			NO_TO: '',
			DT_SHIPPING: '',
			OPMAN_CODE: gUserId,
			IRU: 'IU'
		};

		store.add(record);
		onCellEditFocusAlert(store.getCount() - 1, 'ACT_CHA', grid);
	},

	onBtnDelete: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}

		sm.set('FACTORY_CODE', gFactoryCode);
		sm.set('OPMAN_CODE', gUserId);
		//sm.set('IRU', 'D');
		store.remove(sm);
	},
	onGetSlipNo: function (form) {
		var me = this;

		var store = me.getViewModel().getStore('store_SlipNo');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				SLIP_DATE: me.pAccDate
			},
			callback: function (records, op, success) {
				if (success) {
					me.rSlipNo = records[0].get('SLIP_NO');

					form.findField('SLIP_NO').setValue(me.rSlipNo);
					me.onReg_Slip(form);
				}
			}
		});
	},
	onSlipDo: function (btn) {
		var me = this;

		var form = me.getView().down('#from_Slip').getForm();

		if (!me.getView().down('#SLIP_NO').getValue()) {
			me.onGetSlipNo(form); // 전표번호 생성
		} else {
			//			me.onReg_Slip(form);
		}
	},

	onReg_Slip: function (form) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		values = form.getFieldValues();

		if (form.isValid()) {
			if (!me.onIsValid()) {
				return;
			}
		}

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.get('DEPT_CODE') == '') {
				showToast('알림', '부서정보가 없습니다.');
				return;
			}

			record.set('CD_COMPANY', gFactoryCode);
			record.set('ROW_ID', values.SLIP_NO);
			record.set('TACNO', me.pTaxbill_No);
			record.set('TACCODE', 'B0510');
			record.set('ROW_NO', i + 1);
			record.set('CD_WDEPT', record.get('DEPT_CODE'));
			record.set('ID_WRITE', gUserId);
			record.set('CD_DOCU', '22');
			record.set('DT_ACCT', me.pAccDate);
			record.set('TP_DRCR', record.get('ACT_DC_FLAG'));
			record.set('CD_ACCT', record.get('ACT_CODE'));
			record.set('AMT', Number(record.get('DR_AMT')) + Number(record.get('CR_AMT')));
			record.set('AMT_TOTAL', me.pSales_Sup);
			record.set('CD_PARTNER', me.pSales_CD);
			record.set('NM_PARTNER', me.pSales_NM);
			record.set('NO_PARTNER', me.pBussinessNo);
			record.set('DT_START', me.pAccDate);
			record.set('DT_END', me.pJicDate);
			record.set('AM_TAXSTD', me.pSales_Sup);
			record.set('AM_ADDTAX', me.pSales_Vat);
			record.set('TP_TAX', (me.getView().down('#jeungbing_GBN').getValue()) ? me.getView().down('#jeungbing_GBN').getValue() : '');
			record.set('NM_NOTE', (me.getView().down('#DZREMARK').getValue()) ? me.getView().down('#DZREMARK').getValue() : '');
			record.set('CD_DEPT', (me.getView().down('#sales_DEPT').getValue()) ? me.getView().down('#sales_DEPT').getValue() : '');
			record.set('CD_CC', record.get('DEPT_CODE'));
			record.set('NO_CHECK', '');
			record.set('NO_CHECK1', '');
			record.set('CD_EXCH', '');
			record.set('RT_EXCH', '0');
			record.set('AM_EX', '0');
			record.set('NO_TO', '');
			record.set('DT_SHIPPING', '');
			record.set('TP_GUBUN', '3');
			record.set('IRU', 'IU');
			record.set('OPMAN_CODE', gUserId);
		}

		store.sync({
			success: function () {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			}
		});

	},

	onSlipCancel: function (btn) {	// 전표취소
		var me = this;

		var store = me.getViewModel().getStore('store_01');
		var record = store.getAt(0);

		if (!me.getView().down('#DZACCNO_FLAG').getValue()) {
			showToast('일림', '전표처리가 되어 있지 않습니다.<br>삭제할 수 없습니다.');
			return;
		}

		if (me.getView().down('#CONFIRM_COUNT').getValue()) {
			showToast('일림', '전표 승인해제후 취소하시기 바랍니다.');
			return;
		}

		record.set('TACNO', me.pTaxbill_No);
		record.set('TAC_CODE', 'B0510');
		record.set('OPMAN_CODE', gUserId);

		Ext.MessageBox.show({
			title: '알림',
			msg: '정말로 취소하시겠습니까?',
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
							showToast('알림', '취소처리 하였습니다.');
						},
						callback: function () {
							store.reload();

							me.getView().down('#from_Slip').reset(); // 세부정보 폼 초기화
							me.getView().down('#sales_DEPT').setValue(me.pSales_Dept);
							me.getView().down('#BtnNew').setDisabled(false);
							me.getView().down('#BtnDelete').setDisabled(false);
							me.getView().down('#btnSlipDo').setDisabled(false);
						}
					});
				}
			}
		});
	},


	onIsValid: function () {	// 유효성 검사
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		if (store.getCount() == '0') {
			Ext.Msg.alert('알림', '계정과목을 추가하세요.');
			return false;
		}

		var CHA = 0;
		var DAE = 0;
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);
			//			if (!record.get('AMOUNT_CHA') && !record.get('AMOUNT_DAE')) {
			//				Ext.Msg.alert('알림', '금액을 입력하세요.');
			//				return false;
			//			}
			//			
			//			CHA += Number(record.get('AMOUNT_CHA'));
			//			DAE += Number(record.get('AMOUNT_DAE'));
			if (!record.get('DR_AMT') && !record.get('CR_AMT')) {

				return false;
			}

			CHA += Number(record.get('DR_AMT'));
			DAE += Number(record.get('CR_AMT'));
		}

		if (CHA != DAE) {
			Ext.Msg.alert('알림', '차변과 대변의 합이 같지 않습니다.');
			return false;
		}

		return true;
	},

	onBeforeEdit: function (editor, context, eOpts) {	// 차변 대변 edit 전 비활성화
		var me = this;

		var record = context.record;

		if (context.field == 'AMOUNT_DAE') {
			if (record.get('ACT_DAE') == '000') {
				Ext.Msg.alert('알림', '대변의 계정과목을 선택하세요.');
				return false;
			}

		} else if (context.field == 'AMOUNT_CHA') {
			if (record.get('ACT_CHA') == '000') {
				Ext.Msg.alert('알림', '차변의 계정과목을 선택하세요.');
				return false;
			}
		}

	},

	onRenderer_Edit: function (editor, context, eOpts) {	// 차변 대변 edit 후 비활성화
		var me = this;

		var record = context.record;

		if (context.field == 'ACT_CHA') {
			if (context.value != '000') {
				record.set('TP_DRCR', '2');
				record.set('ACT_DAE', '000');
				record.set('AMOUNT_CHA', (record.get('AMOUNT_CHA') == 0) ? record.get('AMOUNT_DAE') : record.get('AMOUNT_CHA'));
				record.set('AMOUNT_DAE', 0);
			}

		} else if (context.field == 'ACT_DAE') {
			if (context.value != '000') {
				record.set('TP_DRCR', '3');
				record.set('ACT_CHA', '000');
				record.set('AMOUNT_DAE', (record.get('AMOUNT_DAE') == 0) ? record.get('AMOUNT_CHA') : record.get('AMOUNT_DAE'));
				record.set('AMOUNT_CHA', 0);
			}

		}
	},



	//	onBeforeClose: function() {
	//		var me = this;
	//		
	//		var isModified = me.onModifiedCheck();
	//		
	//		var orgInspec = me.gOrgInspectionMethod;
	//		var orgDocuFormNo = me.gOrgDocuFormNo;
	//		
	//		var inspec = me.getView().down('#InspectMethod').getValue();
	//		var docuFormNo = me.getView().down('#DocuNO').getValue();
	//		
	//		if (orgInspec.trim() != inspec.trim()) {
	//			isModified = true;
	//		}
	//		
	//		if (orgDocuFormNo.trim() != docuFormNo.trim()) {
	//			isModified = true;
	//		}
	//		
	//		if(isModified) {
	//			Ext.MessageBox.show({
	//				title: '알림',
	//				msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
	//				buttons: Ext.Msg.YESNO,
	//				icon: Ext.MessageBox.INFO,
	//				buttonText: {
	//					yes: '예',
	//					no: '아니요',
	//					cancel: '취소'
	//				},
	//				fn: function(btn) {
	//					if (btn == 'yes') {
	//						me.onIsValid();
	//					} else if (btn == 'no') {
	//						me.onCommitChanges();
	//						me.onClose();
	//					}
	//				}
	//			});
	//			return false;
	//		}
	//	},

});