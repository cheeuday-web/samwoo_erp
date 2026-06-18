/***************************************************************************
* 프로그램명 : 인사급여>근태관리>결근자현황\\\\\\\\\\\\\\\\------------------------------
 * 파  일  명 : WHR310_CT.js
 * 작  성  자 : 박전기
 * 작  성  일 : 2019.03.06
 * 수정이력 
 *    1. 2019.03.06
 *       - 수정자   : 박전기
 *       - 수정내역 : 

 * 설      명 : 결근자현황
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR310_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR310_CT',

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{
				'WHR310_VW fieldset textfield': {
					specialkey: this.onKeyPress
				},

			}

		);
		this.onInit();

	},

	/*=========================================================================
	 * 주요 이벤트 
	 *-------------------------------------------------------------------------
	 *	1) onInit()
	 *		
	 *	2) onAfterrender()
	 *
	 *	6) onView(obj)
	 *		
	 *	7) onOpenWindow(obj)
	 *
	 *	8) onSetValue(obj)		
	 *=========================================================================*/

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onInit: function () {
		var me = this;

		me.getView().down('#WHR310_VW_cboFactory').setValue(gFactoryCode);
		me.onWHR310_Lv();
	},

	onResize: function (panel, width, height, oldWidth, oldHeight, eOpts) {
		var me = this;
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onAfterrender()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onAfterrender: function () {
		var me = this;

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onExcel()
	 * 내용설명 : 엑셀변환.
	 *-------------------------------------------------------------------------*/
	onExcel: function () {
		var me = this;

		var grid = me.getView().down('#WHR310_VW_grid_01');
		var store = grid.getStore();
		var sDuymd = Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd');

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: sDuymd.substring(0, 4) + '년' + sDuymd.substring(4, 6) + '월' + sDuymd.substring(6, 8) + '일 ' + '결근자현황',
				fileName: sDuymd.substring(0, 4) + '년' + sDuymd.substring(4, 6) + '월' + sDuymd.substring(6, 8) + '일 ' + '결근자현황.xlsx',
				includeSummary: true
			});
		}
		else {
			showToast('알림', '조회된 내용이 없습니다.');
			return;
		}
	},
	onNew: function () {
		var me = this;
		var store_02 = me.getViewModel().getStore('store_02');

		store_02.removeAll(); // 수신자 초기화
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		if (me.getView().down('#WHR310_VW_cboFactory').getValue() == null) {
			showToast('알림', '회사명을 선택하세요.');
			return;
		}

		var grid = me.getView().down('#WHR310_VW_grid_01');
		grid.store.sorters.clear();
		var store = me.getViewModel().getStore('store_01');

		var VIEW_FLAG = me.getView().down('#cbg_01').getValue();

		if (VIEW_FLAG.chk_01 == undefined) {
			VIEW_FLAG.chk_01 = '';
		}

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR310_VW_cboFactory').getValue(),
				DUYMD: Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd'),
				VIEW_FLAG: VIEW_FLAG,
				DEPT_CODE: me.getView().down('#WHR310_VW_Dept_Code').getValue(),
				TOTAL_SEARCH: me.getView().down('#WHR310_VW_TotalSch').getValue()
			},
			callback: function (records, operation, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
		});
	},

	// 인쇄물 출력	
	// onPrint: function (btn) {
	// 	var me = this;

	// 	var grid = me.getView().down('#WHR310_VW_grid_01')
	// 	var store = grid.getStore();

	// 	if (store.getCount() > 0) {
	// 		var VIEW_FLAG = me.getView().down('#cbg_01').getValue();

	// 		if (VIEW_FLAG.chk_01 == undefined) {
	// 			VIEW_FLAG.chk_01 = '';
	// 		}

	// 		var date = new Date();
	// 		var year = date.getFullYear();
	// 		var month = date.getMonth() + 1
	// 		var day = date.getDate();
	// 		if (month < 10) {
	// 			month = "0" + month;
	// 		}
	// 		if (day < 10) {
	// 			day = "0" + day;
	// 		}
	// 		var today = year + "" + month + "" + day;

	// 		var url = reportUrl + 'HR/WHR300/WHR310_REPORT.jsp?';
	// 		var w = window.open("", 'viewer');
	// 		var form = document.getElementById('printForm_WHR310');

	// 		form.action = url;
	// 		form.target = "viewer";
	// 		form.method = "post";
	// 		form.FACTORY_CODE.value = me.getView().down('#WHR310_VW_cboFactory').getValue();
	// 		form.PRINT_DATE.value = today;
	// 		form.PRINT_USER.value = gBaseName;
	// 		form.PRINT_DEPT.value = (me.getView().down('#WHR310_VW_Dept').getValue()) ? me.getView().down('#WHR310_VW_Dept').getValue() : '';
	// 		form.DU_YMD.value = Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd');
	// 		form.VIEW_FLAG.value = VIEW_FLAG.chk_01;
	// 		form.DEPARTMENT_CODE.value = (me.getView().down('#WHR310_VW_Dept_Code').getValue()) ? me.getView().down('#WHR310_VW_Dept_Code').getValue() : '';
	// 		form.TOTAL_SEARCH = me.getView().down('#WHR310_VW_TotalSch').getValue();

	// 		form.submit();
	// 	}
	// 	else {
	// 		showToast('알림', '조회된 내용이 없습니다.');
	// 		return;
	// 	}
	// },
	onRenderer_01: function (value, meta, rec) {
		var me = this;
		var newvalue;
		var value_data;

		value_data = rec.get('WG_ATTEND_GBN');
		if (value_data == '002') {
			newvalue = "<span style='color:blue;' >" + value + "</span>";
		}
		else if (value_data == '003' || value_data == '004' || value_data == '005') {
			newvalue = "<span style='color:red;' >" + value + "</span>";
		}
		else if (value_data == '006' || value_data == '020' || value_data == '021') {
			newvalue = "<span style='color:green;' >" + value + "</span>";
		}
		else if (value_data == '017' || value_data == '018' || value_data == '019') {
			newvalue = "<span style='color:orange;' >" + value + "</span>";
		}
		else {
			newvalue = "<span style='color:black;' >" + value + "</span>";
		}

		if (value == null || value == 'null') {
			value = '';
			newvalue = value;
		}
		return newvalue;
	},
	onKeyPress: function (textfield, event, options) {

		var me = this;

		if (event.getKey() == event.BACKSPACE || event.getKey() == event.DELETE) {

			switch (textfield.itemId) {
				case 'WHR310_VW_Dept': {
					me.getView().down('#WHR310_VW_Dept').setValue('');
					me.getView().down('#WHR310_VW_Dept_Code').setValue('');
					break;
				}
			}
		}
		if (event.getKey() == event.ENTER && textfield.config.xtype == 'textfield'
			&& (textfield.itemId == 'WHR310_VW_TotalSch')
		) {
			this.onView();
		}
	},
	onRowRemove: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);

		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();

		var grid_01 = me.getView().down('#WHR310_VW_grid_02');
		var sm_01 = grid_01.getSelectionModel().getSelection()[0];

		if (sm) {
			store.remove(sm);
		}
	},

	onWHR310_Lv: function () {
		var me = this;

		var items = [];

		var store = me.getViewModel().getStore('onWHR310_Lv');

		store.load({
			callback: function (records, operation, success) {
				if (success) {
					store.each(function (record, index) {
						items.push({
							boxLabel: record.get('VIEW_NAME').trim(),
							name: 'chk_01',
							margin: '0 0 -9 0',
							inputValue: record.get('VIEW_SEQ').trim(),
							checked: true
						});
					});

					me.getView().down('#WHR310_VW_panel_01').add({
						xtype: 'checkboxgroup',
						itemId: 'cbg_01',
						columns: 1,
						padding: '0 0 0 10',
						vertical: true,
						items: items
					});
				}

			}
		});
	},

	onOpenWindow: function (field) {
		var me = this;

		if (field.itemId == 'WHR310_VW_Dept') {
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

		me.getView().down('#WHR310_VW_Dept').setValue(record.get('DEPARTMENT_NAME'));
		me.getView().down('#WHR310_VW_Dept_Code').setValue(record.get('DEPT_CD'));

	},

	onRenderer_ValueIcon: function (value, metaData, record, rowIndex, colIndex, store, view) {
		if (value == '0') {
			value = '';
		}
		else if (value == '1') {
			value = '<i class="fa fa-check-circle" aria-hidden="true" style="font-size:20px;color:#2AD342;"></i> ';
		}

		return value;
	},

	onRelationEmpAdd: function () {
		var me = this;

		var store_03 = me.getViewModel().getStore('store_03');
		if (store_03.getCount() == 100) {
			Ext.Msg.alert('알림', '수신자는 총100명 이내로 제한합니다. 더이상 추가할 수 없습니다.');
			return;
		}

		var TWF_DATE = '';
		if (TWF_DATE.trim() != '') {
			Ext.MessageBox.show({
				title: '알림',
				msg: '수신자를 추가하면 별도의 결재신청없이 추가된 수신자에게 <br>바로 결재신청됩니다. <br>계속해서 진행하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						var win;
						if (!win) {
							win = Ext.create('iPlusERP.view.W0012.FrmBP109_02_Window');
							win.fireEvent('onSetView', me);
						}
						win.show();
					}
				}
			});
		} else {
			var win;
			if (!win) {
				win = Ext.create('iPlusERP.view.W0012.FrmBP109_02_Window');
				win.fireEvent('onSetView', me);
			}
			win.show();
		}
	},

	//임직원추가 버튼
	onAfterEmpAdd: function (c) {
		var me = this;

		var store_03 = me.getViewModel().getStore('store_03');
		if (store_03.getCount() == 100) {
			Ext.Msg.alert('알림', '수신자는 총100명 이내로 제한합니다. 더이상 추가할 수 없습니다.');
			return;
		}

		var TWF_DATE = '';
		if (TWF_DATE.trim() != '') {
			Ext.MessageBox.show({
				title: '알림',
				msg: '수신자를 추가하면 별도의 결재신청없이 추가된 수신자에게 <br>바로 결재신청됩니다. <br>계속해서 진행하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						var win;
						if (!win) {
							win = Ext.create('iPlusERP.view.common.window.AddUsers');
							win.getController().pCtrl = me;
							win.getController().pLocation = {
								getStore: function () {
									return me.getViewModel().getStore('store_03');
								}
							};
							win.getController().pSingleFlag = false; // 단일여부
							win.getController().pOverapFlag = false; // 중복여부
							win.getController().onView();
						}
						win.show();
					}
				}
			});
		} else {
			var win;
			if (!win) {
				win = Ext.create('iPlusERP.view.common.window.AddUsers');
				win.getController().pCtrl = me;
				win.getController().pLocation = {
					getStore: function () {
						return me.getViewModel().getStore('store_03');
					}
				};
				win.getController().pSingleFlag = false; // 단일여부
				win.getController().pOverapFlag = false; // 중복여부
				win.getController().onView();
			}
			win.show();
		}
	},

	//임직원 추가 콜백
	onSetMultiUser: function (grid, pStore) {
		var me = this;
		const store = grid.getStore();

		let items = [];
		let isThere = false;
		pStore.each(function (record) {
			const findRecord = store.findRecord(
				'EMPLOYEE_NO',
				record.get('EMPLOYEE_NO').trim(),
				0,
				false,
				false,
				true
			);

			if (!findRecord) {
				const cpRecord = record.copy(null);
				if (gUserId != cpRecord.get('EMPLOYEE_NO')) {


					items.push(cpRecord);
				} else {
					isThere = true;
				}
			}
		});

		store.add(items);

		if (isThere) {
			showToast(
				replaceLocale(TITLE_INFO),
				replaceLocale('자신 또는 중복인 경우 자동으로 제외됩니다.')
			);
		}
	},

	//통보버튼
	onApprovalApp: function () {
		var me = this;

		var store_01 = me.getViewModel().getStore('store_01');

		//    	if (store_01.getCount() < 1) {
		//    		Ext.Msg.alert('알림', '조회된 내용이 없습니다.');
		//    		return;
		//    	}

		var store_03 = me.getViewModel().getStore('store_03');

		if (store_03.getCount() < 1) {
			Ext.Msg.alert('알림', '통보 수신자가 없습니다.');
			return;
		}
		var store = Ext.getStore('common.store_MAX');
		if (!store) {
			store = Ext.create('iPlusERP.store.common.store_MAX');
		}

		store.load({
			url: Ext.manifest.api_url + '/com/common/jvStoreMax_04',
			callback: function (records, operation, success) {
				var EA_EXE_ID = store.getAt(0).get('EA_EXE_ID');
				me.onCreateTxtCnt(EA_EXE_ID, 'I5');
			}
		});
	},

	onCreateTxtCnt: function (EA_EXE_ID, IUD) {
		var me = this;

		var store_02 = me.getViewModel().getStore('store_02');

		var VIEW_FLAG = me.getView().down('#cbg_01').getValue();
		if (VIEW_FLAG.chk_01 == undefined) {
			VIEW_FLAG.chk_01 = '';
		}
		var date = new Date();
		var year = date.getFullYear();
		var month = date.getMonth() + 1
		var day = date.getDate();
		if (month < 10) {
			month = "0" + month;
		}
		if (day < 10) {
			day = "0" + day;
		}
		var today = year + "" + month + "" + day;
		var TXT_CNT = '';

		store_02.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR310_VW_cboFactory').getValue(),
				PRINT_DATE: today,
				PRINT_USER: gBaseName,
				PRINT_DEPT: (me.getView().down('#WHR310_VW_Dept').getValue()) ? me.getView().down('#WHR310_VW_Dept').getValue() : '',
				DU_YMD: Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd'),
				VIEW_FLAG: VIEW_FLAG,
				DEPT_CODE: (me.getView().down('#WHR310_VW_Dept_Code').getValue()) ? me.getView().down('#WHR310_VW_Dept_Code').getValue() : '',
				TOTAL_SEARCH: me.getView().down('#WHR310_VW_TotalSch').getValue()
			},
			callback: function (records, operation, success) {
				if (success) {
					var TXT_CNT = store_02.getAt(0).get('KT_CNT');
					me.onLfn_TEA131_Main(EA_EXE_ID, 'I5', TXT_CNT);
				}
			}
		});
	},
	onLfn_TEA131_Main: function (EA_EXE_ID, IUD, TXT_CNT) {
		var me = this;

		var myObj = {
			EA_EXE_ID: EA_EXE_ID, // 메인키
			EABUS_NO: '008', // 업무연락 코드
			CATA_GBN_CODE: '',
			REG_DATE: Ext.util.Format.date(new Date(), 'Ymd'),
			EMP_CODE: gUserId,
			DEPT_CODE: gDeptCode,
			LEVEL_NAME: gLevelName,
			STATUS_GBN: '1',
			STATUS_GBN_NAME: '결재중',
			END_FLAG: '0',
			EA_TITLE: '일일근태보고',
			DELETE_FLAG: '0',
			TWF_DATE: '',
			TWF_TIME: '',
			AFTER_TWF_DATE: '',
			AFTER_TWF_TIME: '',
			CUSTOMER_CODE: '',
			ITEM_CODE: '',
			TXT_CNT: TXT_CNT,
			AFTER_CNT: '',
			PLANT_CODE: gPlantCode,
			OPMAN_CODE: gUserId,
			OPTIME: '',
			REPORT_DATE: '',
			SETTLE_PLAN_DATE: '',
			GBN_CODE: '',
			WEIGHT_FLAG: '',
			MAIN_KEY: '',
			FIRST_PARENT_EABUS_NO: '008',
			FIRST_PARENT_EA_EXE_ID: '',
			PARENT_EABUS_NO: '',
			PARENT_EA_EXE_ID: '',
			PARENT_SEQNO: 0,
			EA_LOCKED_FLAG: '1',
			IUD: IUD
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
			method: 'POST',
			async: false,
			params: {
				TEA131VO: Ext.util.JSON.encode(myObj)
			},
			success: function (response) {
				me.onTEA132_Detail(EA_EXE_ID);
			},
			failure: function () {
				Ext.Msg.alert('알림', '업무연락 통보중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},

	onTEA132_Detail: function (EA_EXE_ID) {
		var me = this;

		var i, j;
		var tLastCnfrmSeq;
		var store_03 = me.getViewModel().getStore('store_03');

		j = 1;
		var myObj = {
			EA_EXE_ID: EA_EXE_ID,
			EABUS_NO: '008',
			GBN_CODE: 1,
			EXE_SEQ: j,
			ORDER_SEQ: 0,
			EMPLOYEE_NO: gUserId,
			DEPT_CODE: gDeptCode,
			LEVEL_NAME: gLevelName,
			APP_FLAG: '',
			ARBDEC_FLAG: '',
			REPDEC_FLAG: '',
			MULDEC_FLAG: '2', //결재:1, 협조:2
			LAST_OWNER_FLAG: '0',
			LAST_CNFRMER_FLAG: '0',
			STAGE_NAME: '업무연락',
			ROLE_NAME: '작성자',
			OPTION_NAME: '작성',
			ARRIVAL_TIME: Ext.util.Format.date(new Date(), 'YmdHi'),
			EXE_TIME: Ext.util.Format.date(new Date(), 'YmdHi'),
			OPEN_TIME: Ext.util.Format.date(new Date(), 'YmdHi'),
			REFERENCER_VIEW_FLAG: '',
			CONN_OFFICIAL_FLAG: '',
			OPMAN_CODE: gUserId,
			OPTIME: Ext.util.Format.date(new Date(), 'YmdHi')
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_AfterWF_TEA132_IUD',
			method: 'POST',
			async: false,
			params: {
				data: Ext.util.JSON.encode(myObj)
			},
			success: function (response) {
				j = j + 1;

				var arrayItems = [];

				for (var i = 0; i < store_03.getCount(); i++) {
					var rec = store_03.getAt(i);
					var myObj = {
						EA_EXE_ID: EA_EXE_ID,
						EABUS_NO: '008',
						GBN_CODE: 1,
						EXE_SEQ: j,
						ORDER_SEQ: 0,
						EMPLOYEE_NO: rec.get('EMPLOYEE_NO'),
						DEPT_CODE: rec.get('DEPARTMENT_CODE'),
						LEVEL_NAME: rec.get('LEVEL_NAME'),
						APP_FLAG: '',
						ARBDEC_FLAG: '',
						REPDEC_FLAG: '',
						MULDEC_FLAG: '2', //결재:1, 협조:2
						LAST_OWNER_FLAG: '0',
						LAST_CNFRMER_FLAG: '0',
						STAGE_NAME: '연락확인',
						ROLE_NAME: '수신자',
						OPTION_NAME: '',
						ARRIVAL_TIME: Ext.util.Format.date(new Date(), 'YmdHi'),
						EXE_TIME: '',
						OPEN_TIME: '',
						REFERENCER_VIEW_FLAG: '',
						CONN_OFFICIAL_FLAG: '',
						OPMAN_CODE: gUserId,
						OPTIME: Ext.util.Format.date(new Date(), 'YmdHi')
					}
					arrayItems.push(myObj);

					j = j + 1;
				}

				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/common/jvStoreFunction_AfterWF_TEA132_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(arrayItems)
					},
					success: function (response) {
						showToast('알림', '일일근태보고를 통보하였습니다.');
						//						me.onGetMsgHtml();	//메신저알림(근태 통보 그룹방)
					},
					failure: function () {
						Ext.Msg.alert('알림', '업무연락 수신자에게 통보중 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
					}
				});
			},
			failure: function () {
				Ext.Msg.alert('알림', '업무연락 작성자 저장중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},
	onSetAddUser: function (view) {
		var me = this;

		me.onSetGubun_002(view);
	},
	onSetGubun_002: function (view) {
		var me = this;

		var addrManName = ''
			, addrManCode = ''
			, cnt = 0
			, isThare;

		var grid = this.getView().lookup('addrManGrid');

		var records = [];
		var store = view.getView().lookup('grid_02').getStore();
		store.each(function (record) {
			var count = store.getCount();

			cnt++;

			var store_02 = grid.getStore();
			var total = store_02.getCount();

			isThare = false;

			for (var j = 0; j < total; j++) {
				var rec = store_02.getAt(j);

				if (record.get('EMPLOYEE_NO').trim() == rec.get('EMPLOYEE_NO').trim()) {
					isThare = true;
					break;
				}
			}

			//			if (record.get('EMPLOYEE_NO').trim() == gUserId) {
			//				isThare = true;
			//			}

			if (!isThare) {
				total = store_02.getCount();

				record.set('EXE_TIME', '');
				record.set('OPEN_TIME', '');
				record.commit();

				records.push(record);
			}

			if (cnt == count) {
				store_02.add(records);
				view.getView().close();
			}
		});
	},
	onRelationApply: function (treepanel, view) {
		var me = this;

		me.onRelationAppy_01(treepanel, view);
	},

	onRelationAppy_01: function (treepanel, view) {
		var me = this;

		var isThare = false;

		var grid = me.getView().lookup('addrManGrid');
		var store = grid.getStore();
		var cnt = store.getCount();

		var records = treepanel.getView().getChecked();

		Ext.Array.each(records, function (rec) {

			isThare = false;

			for (var i = 0; i < store.getCount(); i++) {
				var rec2 = store.getAt(i);

				if (rec.get('id').trim().split('/')[1] == rec2.get('EMPLOYEE_NO').trim()) {
					isThare = true;
				}
			}

			if (!isThare) {
				if (rec.get('depth') == 2) {
					var object = {
						EMPLOYEE_NO: rec.get('id').trim().split('/')[1],
						DEPARTMENT_CODE: rec.get('DEPARTMENT_CODE'),
						DEPARTMENT_NAME: rec.get('DEPARTMENT_NAME'),
						LEVEL_NAME: rec.get('JIKWI_NAME').trim(),
						BASE_NAME: rec.get('RELATION_NAME').trim(),
						EXE_TIME: '',
						OPEN_TIME: ''
					}

					store.add(object);
				}
			}
		});

		view.getView().up('FrmBP109_02_Window').close();
	},
	onGetMsgHtml: function () {
		var me = this;

		var store_04 = me.getViewModel().getStore('store_04');

		var VIEW_FLAG = me.getView().down('#cbg_01').getValue();
		if (VIEW_FLAG.chk_01 == undefined) {
			VIEW_FLAG.chk_01 = '';
		}
		var date = new Date();
		var year = date.getFullYear();
		var month = date.getMonth() + 1
		var day = date.getDate();
		if (month < 10) {
			month = "0" + month;
		}
		if (day < 10) {
			day = "0" + day;
		}
		var today = year + "" + month + "" + day;
		var HTML_CNT = '';

		store_04.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR310_VW_cboFactory').getValue(),
				PRINT_DATE: today,
				PRINT_USER: gBaseName,
				PRINT_DEPT: (me.getView().down('#WHR310_VW_Dept').getValue()) ? me.getView().down('#WHR310_VW_Dept').getValue() : '',
				DU_YMD: Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd'),
				VIEW_FLAG: VIEW_FLAG,
				DEPT_CODE: (me.getView().down('#WHR310_VW_Dept_Code').getValue()) ? me.getView().down('#WHR310_VW_Dept_Code').getValue() : '',
				TOTAL_SEARCH: me.getView().down('#WHR310_VW_TotalSch').getValue()
			},
			callback: function (records, operation, success) {
				if (success) {
					var HTML_CNT = store_04.getAt(0).get('KT_CNT');
					var store = me.getViewModel().getStore('store_03');

					me.onSetMSGSend(HTML_CNT);
				}
			}
		});
	},
	onSetMSGSend: function (HTML_CNT) {
		var me = this;

		var store_03 = me.getViewModel().getStore('store_03');

		var sDuymd = Ext.util.Format.date(me.getView().down('#WHR310_VW_DUYMD').getValue(), 'Ymd');
		sDuymd = sDuymd.substring(0, 4) + '년' + sDuymd.substring(4, 6) + '월' + sDuymd.substring(6, 8) + '일';
		var sContent = sDuymd + ' 근태내역이 통보 되었습니다.';

		/* 모바일 메신저 통보 onMSGSend 함수
		  pStore: 통보 수신자 목록 스토어
		pRoomId: MSG802에 설정된 통보그룹 룸아이디
		pContent: 통보내용
		pAtth: 통보내용에 추가로 html 자세히 보기를 제공하는 경우 html-Source 미해당시 빈값
		pSendType: 통보내용이 일반 문자인 경우='group_normal', 통보내용+html자세히보기인 경우 = 'group_html'
		pRoomName: 모바일 메신저 통보 그룹방의 이름
		return: '0'=통보실패, '1'=통보성공
		*/
		var SendFlag = onMSGSend(store_03, 'E002000001', sContent, HTML_CNT, 'group_normal', '근태통보');
	},
});