/*******************************************************************************
 * 프로그램명 : 인사급여>근태관리>근무조별근태설정 파 일 명 : WHR312_CT.js 작 성 자 : 유은조 작 성 일 :
 * 2018.10.23 수정이력 1. 2018.10.23 - 수정자 : 유은조 - 수정내역 :
 * 
 * 설 명 : 근무조별 근태등록하는 controller
 ******************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR312_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR312_CT',

	vSelect: null,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control({
			'WHR312_VW': {
				boxready: 'onBoxReady'
			},
			'WHR312_VW fieldset textfield': {
				specialkey: this.onKeyPress
			},
			'WHR312_VW button': {
				click: this.onBtnClick
			},
			'WHR312_VW combo': {
				change: this.onchange
			},
		});
	},

	onBoxReady: function () {
		var me = this;

		//회사명
		me.getView().down('#cboFactory').setValue(gFactoryCode);
	},

	/*
	 * =========================================================================
	 * 주요 이벤트
	 * -------------------------------------------------------------------------
	 * 1) onInit()
	 * 
	 * 2) onchange()
	 * 
	 * 3) onReg(obj)
	 * 
	 * 4) onReg2(obj)
	 * 
	 * 5) onReg3(obj)
	 * 
	 * 6) onView(obj)
	 * 
	 * 7) onView2
	 * 
	 * 8) onView3
	 * 
	 * 9) onOpenWindow(obj)
	 * 
	 * 10) onSetValue(obj)
	 * 
	 * 11) onBtnClick(obj)
	 * 
	 * 12) onBtnAdd02(obj)
	 * 
	 * 13) onBtnDelete(obj)
	 * 
	 * 14) onSetCombo_WorkForce(obj)
	 * 
	 * 15) onSetCombo_HDDbn(obj)
	 * 
	 * 5) onrenderer_HHMM(obj)
	 * =========================================================================
	 */

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onInit: function () {
		var me = this;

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
	 * 이벤트명 : onChange()
	 * 내용설명 : 콤보체인지 기능함수
	 *-------------------------------------------------------------------------*/
	onchange: function (combo, newValue, oldValue, eOpts) {
		var me = this;

		if (combo.itemId == 'cboWG' || combo.itemId == 'cboHDGbn') {
			me.onView();
		} else if (combo.itemId == 'cboFactory') {

			me.getView().down('#cboWG').setValue(null);
			//			me.getView().down('#cboHDGbn').setValue(null);
			me.onSetCombo_WorkForce(); // 근무조combo세팅
			me.onView();
		}

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onKeyPress()
	 * 내용설명 : 근무조별 근태설정 데이타 저장
	 *-------------------------------------------------------------------------*/
	onKeyPress: function (textfield, event, options) {

		var me = this;

		if (event.getKey() == event.BACKSPACE || event.getKey() == event.DELETE) {

			switch (textfield.itemId) {
				case 'tf_WG_Late': {
					me.getView().down('#tf_WG_Late').setValue('');
					me.getView().down('#tf_WG_Late_Code').setValue('');
					break;
				}
				case 'tf_WG_Late_Time': {
					me.getView().down('#tf_WG_Late_Time').setValue('');
					break;
				}
				case 'tf_WG_Early': {
					me.getView().down('#tf_WG_Early').setValue('');
					me.getView().down('#tf_WG_Early_Code').setValue('');
					break;
				}
				case 'tf_WG_Early_Time': {
					me.getView().down('#tf_WG_Early_Time').setValue('');

					break;
				}
				case 'tf_Out': {
					me.getView().down('#tf_Out').setValue('');
					me.getView().down('#tf_Out_Code').setValue('');
					break;
				}
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 근무조별 근태설정 데이타 저장
	 *-------------------------------------------------------------------------*/
	onReg: function () {
		var me = this;

		var grid_01 = me.getView().down('#grid_01');
		var store01 = grid_01.getStore();
		var grid_02 = me.getView().down('#grid_02');
		var store02 = grid_02.getStore();

		var grid01Changed = store01.getModifiedRecords().length > 0 || store01.getRemovedRecords().length > 0;
		var grid02Changed = store02.getModifiedRecords().length > 0 || store02.getRemovedRecords().length > 0;
		var topChanged = me.isFormChanged();

		if (!grid01Changed && !grid02Changed && !topChanged) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		// grid01 안 바뀐 경우
		if (!grid01Changed) {
			if (grid02Changed) {
				me.onReg2();
				return;
			}
			if (topChanged) {
				me.onReg3();
				return;
			}
		}

		if (grid01Changed) {
			for (var i = 0; i < store01.getCount(); i++) {
				var rec = store01.getAt(i);

				if (rec.get('DS_NAME').trim() == '') {
					showToast("알림", "근태항목은 필수입력 항목입니다.");
					return;
				}
				if (rec.get('WG_TO').trim() == '') {
					showToast("알림", "시작시간은 필수입력 항목입니다.");
					return;
				}
				if (rec.get('WG_FROM').trim() == '') {
					showToast("알림", "종료시간은 필수입력 항목입니다.");
					return;
				}
				if (rec.dirty) {
					rec.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
					rec.set('OPMAN_CODE', gUserId);
					rec.set('IRU', 'IU');

				}
			}
		}

		store01.sync({
			success: function () {

				// 1. grid01만 변경
				if (!grid02Changed && !topChanged) {
					showToast('알림', '저장 하였습니다.');
					me.onView();
					return;
				}

				// 1-1. grid02 + form 변경
				if (grid02Changed) {
					me.onReg2();
					return;
				}

				// 1-2. form만 변경
				if (topChanged) {
					me.onReg3();
					return;
				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg2()
	 * 내용설명 : 휴식시간 데이타 저장
	 *-------------------------------------------------------------------------*/
	onReg2: function () {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		var topChanged = me.isFormChanged();

		var modified = store.getModifiedRecords();
		var removed = store.getRemovedRecords();

		if (modified.length > 0 || removed.length > 0) {
			for (var i = 0; i < store.getCount(); i++) {
				var rec = store.getAt(i);

				if (rec.get('WG_TO').trim() == '') {
					showToast("알림", "휴식시작시간은 필수입력 항목입니다.");
					return;
				}
				if (rec.get('WG_FROM').trim() == '') {
					showToast("알림", "휴식종료시간은 필수입력 항목입니다.");
					return;
				}
				if (rec.dirty) {

					rec.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
					rec.set('OPMAN_CODE', gUserId);
					rec.set('IRU', 'IU');

				}
			}
		}

		store.sync({
			success: function () {
				if (topChanged) {
					me.onReg3();   // 3) form도 바뀌었으면
				} else {
					showToast('알림', '저장 하였습니다.'); // 3-1) form 안 바뀌었으면
					me.onView();
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg3()
	 * 내용설명 : 지각처리방법,조퇴/외출 처리방법 저장
	 *-------------------------------------------------------------------------*/
	onReg3: function () {
		var me = this;

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_03_IUD',
			params: {
				FACTORY_CODE: me.getView().down('#cboFactory').getValue(),
				WG_CODE: me.getView().down('#cboWG').getValue(),                          //근무조
				WG_HDGBN: me.getView().down('#cboHDGbn').getValue(),                      //휴무일구분
				WG_LATE_GBN: me.getView().down('#rg_Late_Group').getValue().WG_LATE_GBN,  //지각처리방법
				WG_LATE_CODE: me.getView().down('#tf_WG_Late_Code').getValue(),           //지각코드
				WG_LATE_TIME: me.getView().down('#tf_WG_Late_Time').getValue(),           //지각시간
				WG_EARLY_CODE: me.getView().down('#tf_WG_Early_Code').getValue(),         //조퇴코드
				WG_EARLY_TIME: me.getView().down('#tf_WG_Early_Time').getValue(),         //조퇴시간
				WG_OUT_CODE: me.getView().down('#tf_Out_Code').getValue(),                //외출코드
				OPMAN_CODE: gUserId,
				IRU: 'IU'
			},
			success: function () {
				showToast('알림', '저장 하였습니다.');
				me.originFormValues = me.getCurrentFormValues();
				me.onView();
			},
			failure: function () {
				showToast('시스템', '데이터를 등록하는 중에 문제가 발생했습니다.');
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onNew()
	 * 내용설명 : 신규버튼 실행함수
	 *-------------------------------------------------------------------------*/
	onNew: function (btn) {
		var me = this;

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDelete(obj)
	 * 내용설명 : 데이타 삭제 실행함수
	 *-------------------------------------------------------------------------*/
	onDelete: function (btn) {
		var me = this;

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 근무조별 근태설정 조회
	 *-------------------------------------------------------------------------*/
	onView: function () {

		var me = this;

		var grid = me.getView().lookup('grid_01');
		grid.store.sorters.clear();
		var store = this.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboFactory').getValue(),
				WG_CODE: me.getView().down('#cboWG').getValue(),
				WG_HDGBN: me.getView().down('#cboHDGbn').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					me.onView2();

					if (records.length != 0) {

						if (records[0].get('WG_LATE_GBN') == '1') {

							me.getView().down('#rf_Late1').setValue(true);	//근태항목에서 지각처리
							me.getView().down('#rf_Late2').setValue(false);	//지각근태항목에서 처리

						} else {
							me.getView().down('#rf_Late1').setValue(false);	//근태항목에서 지각처리
							me.getView().down('#rf_Late2').setValue(true);	//지각근태항목에서 처리						
						}

						me.getView().down('#tf_WG_Late_Time').setValue(records[0].get('WG_LATE_TIME'));
						me.getView().down('#tf_WG_Late_Code').setValue(records[0].get('WG_LATE_CODE'));
						me.getView().down('#tf_WG_Late').setValue(records[0].get('WG_LATE_NAME'));

						me.getView().down('#tf_WG_Early_Time').setValue(records[0].get('WG_EARLY_TIME'));
						me.getView().down('#tf_WG_Early_Code').setValue(records[0].get('WG_EARLY_CODE'));
						me.getView().down('#tf_WG_Early').setValue(records[0].get('WG_EARLY_NAME'));

						me.getView().down('#tf_Out_Code').setValue(records[0].get('WG_OUT_CODE'));
						me.getView().down('#tf_Out').setValue(records[0].get('WG_OUT_NAME'));
					} else {

						me.getView().down('#rf_Late1').setValue(true);	//근태항목에서 지각처리
						me.getView().down('#rf_Late2').setValue(false);	//지각근태항목에서 처리


						me.getView().down('#tf_WG_Late_Time').setValue('');
						me.getView().down('#tf_WG_Late_Code').setValue('');
						me.getView().down('#tf_WG_Late').setValue('');

						me.getView().down('#tf_WG_Early_Time').setValue('');
						me.getView().down('#tf_WG_Early_Code').setValue('');
						me.getView().down('#tf_WG_Early').setValue('');

						me.getView().down('#tf_Out_Code').setValue('');
						me.getView().down('#tf_Out').setValue('');
					}
					me.originFormValues = {
						WG_LATE_CODE: me.getView().down('#tf_WG_Late_Code').getValue(),           //지각 근태항목
						WG_LATE_TIME: me.getView().down('#tf_WG_Late_Time').getValue(),           //지각 처리시간
						WG_LATE_GBN: me.getView().down('#rg_Late_Group').getValue().WG_LATE_GBN,  //지각 처리방법						       
						WG_EARLY_CODE: me.getView().down('#tf_WG_Early_Code').getValue(),         //조퇴 근태항목
						WG_EARLY_TIME: me.getView().down('#tf_WG_Early_Time').getValue(),         //조퇴 처리시간
						WG_OUT_CODE: me.getView().down('#tf_Out_Code').getValue()                 //외출 근태항목
					};

				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView2(obj)
	 * 내용설명 : 휴식시간설정조회
	 *-------------------------------------------------------------------------*/
	onView2: function () {

		var me = this;

		var store = this.getViewModel().getStore('store_02');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboFactory').getValue(),// gFactoryCode,
				WG_CODE: me.getView().down('#cboWG').getValue()
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView3(obj)
	 * 내용설명 : 지각처리방법/조퇴외출처리방법 조회
	 *-------------------------------------------------------------------------*/
	onView3: function () {

		var me = this;

		var store = this.getViewModel().getStore('store_03');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboFactory').getValue(),
				WG_CODE: me.getView().down('#cboWG').getValue(),
				WG_HDGBN: me.getView().down('#cboHDGbn').getValue()
			},
			callback: function (records, op, success) {
				if (success) {


					me.getView().down('#cboWG_LATE_Name').setValue(records.get('DS_NAME'));
					me.getView().down('#cboWG_Late_Time').setValue(rec.get('DS_CODE'));
				}
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow(obj)
	 * 내용설명 : 항목값 표시 호출 함수
	 *-------------------------------------------------------------------------*/
	onOpenWindow: function (c) {
		var me = this;

		if (c.xtype == 'textfield') {
			var win;

			if (c.dataIndex == 'DS_NAME') {

				if (!win) {
					win = Ext.create({ xtype: 'WHR302_WIN01' });
					win.getController().pCtrl = me;
					win.getController().pLocation = c.up('grid');
					win.getController().pParam1 = me.getView().down('#cboFactory').getValue();
					win.getController().pParam2 = '';
					win.getController().onView();

					win.show();
				}
			}
			else {
				if (!win) {
					win = Ext.create({
						xtype: 'WHR302_WIN01'
					});
					win.getController().pCtrl = me;
					//win.getController().pLocation = c.down('#cboWG_Late');
					win.getController().pLocation = c
					win.getController().pParam1 = me.getView().down('#cboFactory').getValue();
					win.getController().pParam2 = '';
					win.getController().onView();

					win.show();
				}
			}
		}
	},

	onClearField: function (field) {
		var me = this;
		if (field.itemId == 'tf_WG_Late') {
			me.getView().down('#tf_WG_Late').setValue('');
			me.getView().down('#tf_WG_Late_Code').setValue('');
		} else if (field.itemId == 'tf_WG_Early') {
			me.getView().down('#tf_WG_Early').setValue('');
			me.getView().down('#tf_WG_Early_Code').setValue('');
		} else if (field.itemId == 'tf_Out') {
			me.getView().down('#tf_Out').setValue('');
			me.getView().down('#tf_Out_Code').setValue('');
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetValue(obj)
	 * 내용설명 : 항목값 세팅 호출 함수
	 *-------------------------------------------------------------------------*/
	onSetValue: function (ct, rec, location) {
		var me = this;

		// 1. 그리드에서 호출된 경우
		if (location.xtype === 'grid') {
			var sm = location.getSelectionModel().getSelection()[0];
			if (sm) {
				sm.set('DS_CODE', rec.get('DS_CODE'));
				sm.set('DS_NAME', rec.get('DS_NAME'));
			}
		}

		// 2. 텍스트필드에서 호출된 경우
		else if (location.xtype === 'textfield') {
			// 코드필드 자동 매칭: tf_WG_Late → tf_WG_Late_Code
			var codeField = me.getView().down('#' + location.itemId + '_Code');

			if (codeField) {
				codeField.setValue(rec.get('DS_CODE'));
			}
			location.setValue(rec.get('DS_NAME'));
		}
	}
	,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick(obj)
	 * 내용설명 : 행삭제, 행추가 버튼기능 호출함수
	 *-------------------------------------------------------------------------*/
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'BtnAdd01': {
				me.onBtnAdd01(btn);
				break;
			}
			case 'BtnDelete01': {
				me.onBtnDelete01(btn);
				break;
			}
			case 'BtnAdd02': {
				me.onBtnAdd02(btn);
				break;
			}
			case 'BtnDelete02': {
				me.onBtnDelete02(btn);
				break;
			}

		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnAdd01(obj)
	 * 내용설명 : onBtnAdd01 호출
	 *-------------------------------------------------------------------------*/
	onBtnAdd01: function (btn) {
		var me = this;

		var grid_01 = this.getView().down('#grid_01');
		var store_01 = grid_01.getStore();

		var record = {
			FACTORY_CODE: me.getView().down('#cboFactory').getValue(),
			WG_CODE: me.getView().down('#cboWG').getValue(),     //근무조
			WG_HDGBN: me.getView().down('#cboHDGbn').getValue(), //휴무일구분
			DS_CODE: '',
			WG_FROM: '',
			WG_TO: '',
			WG_SEQ: 0,
			WG_LATE_GBN: '',
			WG_LATE_CODE: '',
			WG_LATE_TIME: '',
			WG_EARLY_CODE: '',
			WG_EARLY_TIME: '',
			WG_OUT_CODE: '',
			OPMAN_CODE: gUserId,
			IRU: 'IU'
		}

		store_01.add(record);
		onCellEditFocus2(store_01.getCount() - 1, 'DS_NAME', grid_01);

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnAdd02(obj)
	 * 내용설명 : onBtnAdd01 호출
	 *-------------------------------------------------------------------------*/
	onBtnAdd02: function (btn) {
		var me = this;
		var me = this;

		var grid_02 = this.getView().down('#grid_02');
		var store_02 = grid_02.getStore();

		var record = {
			FACTORY_CODE: me.getView().down('#cboFactory').getValue(),
			WG_CODE: me.getView().down('#cboWG').getValue(),
			WG_SEQ: 0,
			WG_FROM: '',
			WG_TO: '',
			OPMAN_CODE: gUserId,
			IRU: 'IU'
		}

		store_02.add(record);
		onCellEditFocus2(store_02.getCount() - 1, 'WG_FROM', grid_02);
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnDelete01(obj)
	 * 내용설명 : onBtnDelete 호출
	 *-------------------------------------------------------------------------*/
	onBtnDelete01: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();

		if (sm) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '정말로 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {

						sm.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
						sm.set('OPMAN_CODE', gUserId);
						sm.set('IRU', 'D');
						store.remove(sm);

						store.sync({
							success: function () {
								showToast('알림', '삭제 하였습니다.');
							},
							callback: function () {
								store.reload();
							}
						});
					}
				}
			});
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnDelete02(obj)
	 * 내용설명 : onBtnDelete 호출
	 *-------------------------------------------------------------------------*/
	onBtnDelete02: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();

		if (sm) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '정말로 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {

						sm.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
						sm.set('OPMAN_CODE', gUserId);
						sm.set('IRU', 'D');
						store.remove(sm);

						store.sync({
							success: function () {
								showToast('알림', '삭제 하였습니다.');
							},
							callback: function () {
								store.reload();
							}
						});
					}
				}
			});
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_WorkForce(obj)
	 * 내용설명 : 근무조 세팅함수
	 *-------------------------------------------------------------------------*/
	onSetCombo_WorkForce: function () {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_WorkForce');
		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboFactory').getValue()
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length != 0) {
						me.getView().down('#cboWG').setValue(records[0].get('WG_CODE'));
					}
				}
			}
		});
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

	getCurrentFormValues: function () {
		var me = this;
		return {
			WG_LATE_CODE: me.getView().down('#tf_WG_Late_Code').getValue(),          //지각 근태항목
			WG_LATE_TIME: me.getView().down('#tf_WG_Late_Time').getValue(),          //지각 처리시간
			WG_LATE_GBN: me.getView().down('#rg_Late_Group').getValue().WG_LATE_GBN, //지각 처리방법
			WG_EARLY_CODE: me.getView().down('#tf_WG_Early_Code').getValue(),        //조퇴 근태항목
			WG_EARLY_TIME: me.getView().down('#tf_WG_Early_Time').getValue(),        //조퇴 처리시간
			WG_OUT_CODE: me.getView().down('#tf_Out_Code').getValue()                //외출 근태항목
		};
	},

	isFormChanged: function () {
		var me = this;
		var cur = me.getCurrentFormValues();
		var org = me.originFormValues || {};

		for (var key in cur) {
			if ((cur[key] || '') !== (org[key] || '')) {
				return true; // 하나라도 다르면 변경됨
			}
		}
		return false;
	},


});