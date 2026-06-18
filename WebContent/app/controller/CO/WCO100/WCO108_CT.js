/***************************************************************************
 * 프로그램명 : 기준정보>공통관리>사업장등록
 * 파  일  명 : WCO107_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.11
 * 수정이력 
 *    1. 2019.01.11
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO100.WCO108_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WCO108_CT',

	rRecord: false,
	rSelect: 0,
	cus_code: '',

	init: function () {
		this.control(
			{
				'WCO108_VW': {
					boxready: 'onBoxReady',
					beforeclose: this.onBeforeClose
				},
				'WCO108_VW textfield': {
					keypress: 'onKeyPress'
				},
				'WCO108_VW grid': {
					select: this.onSelect,
				},
				'WCO108_VW combo': {
					select: this.onComboChange,
					focusenter: this.onFocusEnter
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		this.onSetBus1Combo(); // 사업장구분1
		//this.onSetBus2Combo(); // 사업장구분2
		this.onSet_RegiFactory(); // 신고사업장

		this.onSet_BeginValue();	// form 초기값 설정

		me.onView();
	},

	onSet_BeginValue: function () {
		var me = this;

		var form = me.getView().down('#form_Detail');

		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function (field) {
			field.beginValue = field.originalValue;
			field.dirtyCls = 'fieldDirtyCls01';	// 필드값 수정시 필드 라운드 분홍색 표시
		});
	},

	onKeyPress: function (textfield, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onSetBus1Combo: function () {
		var me = this;

		var cboBus1ComboStore = me.getViewModel().getStore('cboStore_BUSINESS_KIND1');
		cboBus1ComboStore.load({
			callback: function (records, operation, success) {
				if (success) {

				}
			}
		});
	},

	onSetBus2Combo: function (tKIND_CODE1) {
		var me = this;

		var cboBus2ComboStore = me.getViewModel().getStore('cboStore_BUSINESS_KIND2');
		cboBus2ComboStore.load({
			params: {
				KIND_CODE1: tKIND_CODE1
			},
			callback: function (records, operation, success) {
				if (success) {
				}
			}
		});
	},

	onSet_RegiFactory: function () {
		var me = this;

		var store = me.getViewModel().getStore('cboStore_CUSTOMER');
		store.load({
			callback: function (records, operation, success) {
				if (success) {

				}
			}
		})
	},

	onView: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');

		store.load({
			callback: function (records, op, success) {
				if (success) {

					grid.getSelectionModel().select(me.rSelect);


				}
			}
		});
	},

	onSelect: function (rowmodel, record, index, eOpts) {
		var me = this;

		me.rRecord = record;

		switch (rowmodel.view.grid.itemId) {
			case 'grid_01': {
				me.rSelect = index;
				me.onSetBus2Combo(record.get('BUSINESS_KIND1'), '1'); // 사업장구분2

				Ext.defer(function () {
					me.onSet_Detail();
				}, 500)
				break;
			}
		}
	},

	onSet_Detail: function (rec) {
		var me = this;

		var form = me.getView().down('#form_Detail').getForm();
		form.reset();
		form.loadRecord(me.rRecord);

	},

	onComboChange: function (combo, record) {
		var me = this;

		switch (combo.itemId) {
			case 'cboBUSINESS_KIND1': { // 대분류
				me.getView().down('#cboBUSINESS_KIND2').setValue([]);
				me.onSetBus2Combo(combo.getValue());
				break;
			}
		}
	},

	onFocusEnter: function (field) {
		var me = this;

		switch (field.itemId) {
			case 'REGIST_FACTORY_CODE': { // 신고사업장
				me.onSet_RegiFactory(); // 신고사업장
				break;
			}
		}
	},

	onNew: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		grid.getSelectionModel().deselect(me.rSelect); // 그리드 셀렉취소

		me.rSelect = 0;
		var form = me.getView().down('#form_Detail');

		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function (field) {
			field.originalValue = field.beginValue;
		});
		form.reset(); //세부정보 폼 초기화
	},

	onReg: function () {

		var me = this;

		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];

		var form = me.getView().down('#form_Detail').getForm(),
			values = form.getFieldValues();

		if (form.isValid()) { // form 유효성 검사
			form.submit({
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO108_01_IUD',
				params: {
					OPMAN_CODE: gUserId,
					IRU: 'IU'
				},
				waitMsg: '사업장정보 저장중...',
				success: function (fp, res) {

					showToast('알림', '저장 하였습니다.');
					me.onView();

				},
				failure: function (response, request) {
					Ext.Msg.alert('시스템', '세부정보를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				}
			});
		}
	},

	IsCheck_Del: function () {
		var me = this;



		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		var sm = grid.getSelectionModel().getSelection()[0];

		var smCUSTOMER_CODE = sm.get('CUSTOMER_CODE');

		if (sm.get('DELETE_FLAG') == '1') {
			Ext.Msg.alert('알림', '이미 삭제된 사업장입니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);

			var formREGIST_FACTORY_CODE = rec.get('REGIST_FACTORY_CODE');

			if (smCUSTOMER_CODE == formREGIST_FACTORY_CODE) {
				Ext.Msg.alert('알림', '등록된 신고사업장이므로 삭제할 수 없습니다.');
				return;
			}
		}

		return true;
	},

	onDelete: function () {
		var me = this;

		var form = me.getView().down('#form_Detail').getForm(),
			values = form.getFieldValues();


		if (form.isValid()) {	// 유효성검사
			if (!me.IsCheck_Del()) {
				return;
			}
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
						form.submit({
							url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO108_01_IUD',
							params: {
								OPMAN_CODE: gUserId,
								IRU: 'D'
							},
							waitMsg: '사업장등록 삭제중...',
							success: function (fp, res) {

								Ext.Msg.alert('알림', '삭제 하였습니다.');

								me.onView();
								//form.reset();


							},
							failure: function (response, request) {
								Ext.Msg.alert('시스템', '사업장등록을 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							}
						});
					}
				}
			});
		}
	},

	onOpenWindow: function (field) { // 거래처명 윈도우 팝업창 오픈
		var me = this;

		switch (field.itemId) {
			case 'tf_CUSTOMER_NAME': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;	// field(=textfield전체)를 위치를 win창에 보내기
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'tf_POST_CODE': {
				me.onOpenWindow_ZIP();
				break;
			}
			case 'TAX_OFFICE_NAME': {
				me.onOpen_WCO302_WIN02(field);
				break;
			}
		}
	},

	onOpen_WCO302_WIN02: function (field) {
		var me = this;

		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = field;
			win.getController().pSingleFlag = '1';
			win.getController().pParam1 = field.fieldGubun;
			win.getController().pParam2 = '';
			win.down('grid').setTitle(field.fieldLabel.replace('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>', '') + ' 선택 <span style="font-size:12px;">(공통코드:' + field.fieldGubun + ')');
		}
		win.show();
		//win.down('#tf_Search').setValue(field.getValue());
		win.getController().onView();
	},

	onSet_GubunText: function (field, pRecord) {
		var me = this;

		field.setValue(pRecord.get('CODE_NAME'));
	},

	onOpenWindow_ZIP: function () {
		var me = this;


		new daum.Postcode({
			oncomplete: function (data) {
				// 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.

				// 도로명 주소의 노출 규칙에 따라 주소를 조합한다.
				// 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
				var fullRoadAddr = data.roadAddress; // 도로명 주소 변수
				var extraRoadAddr = ''; // 도로명 조합형 주소 변수

				// 법정동명이 있을 경우 추가한다. (법정리는 제외)
				// 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
				if (data.bname !== '' && /[동|로|가]$/g.test(data.bname)) {
					extraRoadAddr += data.bname;
				}
				// 건물명이 있고, 공동주택일 경우 추가한다.
				if (data.buildingName !== '' && data.apartment === 'Y') {
					extraRoadAddr += (extraRoadAddr !== '' ? ', ' + data.buildingName : data.buildingName);
				}
				// 도로명, 지번 조합형 주소가 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
				if (extraRoadAddr !== '') {
					extraRoadAddr = ' (' + extraRoadAddr + ')';
				}
				// 도로명, 지번 주소의 유무에 따라 해당 조합형 주소를 추가한다.
				if (fullRoadAddr !== '') {
					fullRoadAddr += extraRoadAddr;
				}

				var form = me.getView().down('#form_Detail').getForm();

				form.findField('POST_CODE').setValue(data.zonecode);
				form.findField('ADDRESS').setValue(fullRoadAddr);

			}
		}).open();

	},

	onExcel: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '사업장등록 목록',
				fileName: '사업장등록 목록.xlsx',
				includeSummary: true
			});
		}
	},

	onBeforeClose: function () {
		var me = this;

		var isThare = false;

		var form = me.getView().down('#form_Detail');

		if (form.isDirty()) {
			isThare = true;
		}

		if (isThare) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						me.onReg();
					} else if (btn == 'no') {
						console.log("**btn == 'no'**");
						form.getForm().reset();
						console.log("**form.getForm().reset()**");
						me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);	// 상위 탭패널을 찾아서 닫아줌
						console.log("**TabPanel Close**");
					}
				}
			});
			return false;
		}
	}
});